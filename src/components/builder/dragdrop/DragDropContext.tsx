import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// Component types
export type ComponentType = 'shelf' | 'rail' | 'double_rail' | 'drawer' | 'divider' | 'empty';

// Draggable component interface
export interface DraggableComponent {
  id: string;
  type: ComponentType;
  bounds: {
    x: number;        // mm from left
    y: number;        // mm from top
    width: number;    // mm
    height: number;   // mm
  };
  properties: {
    shelfCount?: number;
    drawers?: number;
    isExternal?: boolean;
    material?: string;
    [key: string]: any;
  };
  constraints: {
    minHeight: number;
    maxHeight?: number;
    snapPoints: number[];  // Allowed snap positions (mm increments)
  };
}

// Validation result
export interface ValidationError {
  type: 'overlap' | 'out-of-bounds' | 'height-overflow' | 'spacing-violation';
  severity: 'error' | 'warning';
  component1Id: string;
  component2Id?: string;
  message: string;
  fix?: string;
}

// Context state interface
interface DragDropContextState {
  // Canvas properties
  carcassWidth: number;
  carcassHeight: number;
  carcassDepth: number;
  gridSize: number;
  snapTolerance: number;

  // Placed components
  components: DraggableComponent[];

  // Active drag state
  activeDragId: string | null;

  // Validation
  errors: ValidationError[];
  warnings: ValidationError[];

  // Actions
  addComponent: (component: DraggableComponent) => void;
  updateComponent: (id: string, updates: Partial<DraggableComponent>) => void;
  removeComponent: (id: string) => void;
  resizeComponent: (id: string, newHeight: number) => void;
  setActiveDrag: (id: string | null) => void;
  validateComponents: () => void;
  clearValidation: () => void;

  // Utility functions
  snapToGrid: (position: number) => number;
  checkCollision: (component: DraggableComponent) => boolean;
  getTotalHeight: () => number;
}

// Create context
const DragDropContext = createContext<DragDropContextState | undefined>(undefined);

// Provider props
interface DragDropProviderProps {
  children: ReactNode;
  carcassWidth: number;
  carcassHeight: number;
  carcassDepth: number;
  initialComponents?: DraggableComponent[];
}

// Provider component
export function DragDropProvider({
  children,
  carcassWidth,
  carcassHeight,
  carcassDepth,
  initialComponents = [],
}: DragDropProviderProps) {
  const [components, setComponents] = useState<DraggableComponent[]>(initialComponents);
  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [warnings, setWarnings] = useState<ValidationError[]>([]);

  const gridSize = 50;          // 50mm grid
  const snapTolerance = 10;     // ±10mm snap tolerance

  // Snap value to nearest grid line
  const snapToGrid = useCallback((position: number): number => {
    const nearestGridLine = Math.round(position / gridSize) * gridSize;
    if (Math.abs(position - nearestGridLine) <= snapTolerance) {
      return nearestGridLine;
    }
    return position;
  }, [gridSize, snapTolerance]);

  // Check if two components collide
  const doComponentsCollide = useCallback((comp1: DraggableComponent, comp2: DraggableComponent): boolean => {
    return !(
      comp1.bounds.x + comp1.bounds.width <= comp2.bounds.x ||
      comp1.bounds.x >= comp2.bounds.x + comp2.bounds.width ||
      comp1.bounds.y + comp1.bounds.height <= comp2.bounds.y ||
      comp1.bounds.y >= comp2.bounds.y + comp2.bounds.height
    );
  }, []);

  // Check if component collides with any existing component
  const checkCollision = useCallback((component: DraggableComponent): boolean => {
    return components.some(c => c.id !== component.id && doComponentsCollide(component, c));
  }, [components, doComponentsCollide]);

  // Add a new component
  const addComponent = useCallback((component: DraggableComponent) => {
    setComponents(prev => [...prev, component]);
  }, []);

  // Update an existing component
  const updateComponent = useCallback((id: string, updates: Partial<DraggableComponent>) => {
    setComponents(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  // Remove a component
  const removeComponent = useCallback((id: string) => {
    setComponents(prev => prev.filter(c => c.id !== id));
  }, []);

  // Resize a component
  const resizeComponent = useCallback((id: string, newHeight: number) => {
    setComponents(prev => prev.map(c =>
      c.id === id
        ? { ...c, bounds: { ...c.bounds, height: newHeight } }
        : c
    ));
  }, []);

  // Set active drag
  const setActiveDrag = useCallback((id: string | null) => {
    setActiveDragId(id);
  }, []);

  // Get total height of all components
  const getTotalHeight = useCallback((): number => {
    if (components.length === 0) return 0;

    const maxY = Math.max(...components.map(c => c.bounds.y + c.bounds.height));
    return maxY;
  }, [components]);

  // Validate all components
  const validateComponents = useCallback(() => {
    const newErrors: ValidationError[] = [];
    const newWarnings: ValidationError[] = [];

    components.forEach((component, index) => {
      // Check out of bounds
      if (component.bounds.y + component.bounds.height > carcassHeight) {
        newErrors.push({
          type: 'out-of-bounds',
          severity: 'error',
          component1Id: component.id,
          message: `Component exceeds carcass height by ${component.bounds.y + component.bounds.height - carcassHeight}mm`,
          fix: `Reduce component height or increase carcass height`
        });
      }

      if (component.bounds.x + component.bounds.width > carcassWidth) {
        newErrors.push({
          type: 'out-of-bounds',
          severity: 'error',
          component1Id: component.id,
          message: `Component exceeds carcass width`,
          fix: `Adjust component width`
        });
      }

      // Check minimum height
      if (component.bounds.height < component.constraints.minHeight) {
        newErrors.push({
          type: 'height-overflow',
          severity: 'error',
          component1Id: component.id,
          message: `Component height ${component.bounds.height}mm is below minimum ${component.constraints.minHeight}mm`,
          fix: `Increase component height to at least ${component.constraints.minHeight}mm`
        });
      }

      // Check collisions with other components
      components.forEach((otherComponent, otherIndex) => {
        if (index !== otherIndex && doComponentsCollide(component, otherComponent)) {
          newErrors.push({
            type: 'overlap',
            severity: 'error',
            component1Id: component.id,
            component2Id: otherComponent.id,
            message: `Component overlaps with another component`,
            fix: `Adjust component position to eliminate overlap`
          });
        }
      });

      // Check spacing warnings (shelves only)
      if (component.type === 'shelf') {
        const adjacentShelves = components.filter(c =>
          c.type === 'shelf' &&
          c.id !== component.id &&
          Math.abs((c.bounds.y + c.bounds.height) - component.bounds.y) < 200
        );

        if (adjacentShelves.length > 0) {
          newWarnings.push({
            type: 'spacing-violation',
            severity: 'warning',
            component1Id: component.id,
            component2Id: adjacentShelves[0].id,
            message: 'Shelf spacing less than recommended 200mm',
            fix: 'Consider increasing spacing between shelves'
          });
        }
      }
    });

    // Check total height overflow
    const totalHeight = getTotalHeight();
    if (totalHeight > carcassHeight) {
      newErrors.push({
        type: 'height-overflow',
        severity: 'error',
        component1Id: 'total',
        message: `Total components height ${totalHeight}mm exceeds carcass ${carcassHeight}mm`,
        fix: `Remove components or reduce heights`
      });
    }

    setErrors(newErrors);
    setWarnings(newWarnings);
  }, [components, carcassHeight, carcassWidth, getTotalHeight, doComponentsCollide]);

  // Clear validation
  const clearValidation = useCallback(() => {
    setErrors([]);
    setWarnings([]);
  }, []);

  const value: DragDropContextState = {
    carcassWidth,
    carcassHeight,
    carcassDepth,
    gridSize,
    snapTolerance,
    components,
    activeDragId,
    errors,
    warnings,
    addComponent,
    updateComponent,
    removeComponent,
    resizeComponent,
    setActiveDrag,
    validateComponents,
    clearValidation,
    snapToGrid,
    checkCollision,
    getTotalHeight,
  };

  return (
    <DragDropContext.Provider value={value}>
      {children}
    </DragDropContext.Provider>
  );
}

// Hook to use context
export function useDragDropContext() {
  const context = useContext(DragDropContext);
  if (!context) {
    throw new Error('useDragDropContext must be used within DragDropProvider');
  }
  return context;
}
