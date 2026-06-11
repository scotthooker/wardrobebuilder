import React, { useState, useCallback } from 'react';
import { useDroppable, useDraggable } from '@dnd-kit/core';
import { useDragDropContext, DraggableComponent } from './DragDropContext';

interface PlacedComponentProps {
  component: DraggableComponent;
  onRemove: (id: string) => void;
  onResize: (id: string, newHeight: number) => void;
}

function PlacedComponent({ component, onRemove, onResize }: PlacedComponentProps) {
  const scale = 0.5; // 1mm = 0.5px for display
  const [isResizing, setIsResizing] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startHeight, setStartHeight] = useState(0);

  // Make component draggable
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: component.id,
    data: {
      type: component.type,
      source: 'canvas',
    },
    disabled: isResizing, // Disable dragging while resizing
  });

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsResizing(true);
    setStartY(e.clientY);
    setStartHeight(component.bounds.height);
  }, [component.bounds.height]);

  const handleResizeMove = useCallback((e: MouseEvent) => {
    if (!isResizing) return;

    const deltaY = e.clientY - startY;
    const deltaHeight = deltaY / scale;
    const newHeight = Math.max(
      component.constraints.minHeight,
      Math.round((startHeight + deltaHeight) / 50) * 50 // Snap to 50mm grid
    );

    onResize(component.id, newHeight);
  }, [isResizing, startY, startHeight, scale, component.id, component.constraints.minHeight, onResize]);

  const handleResizeEnd = useCallback(() => {
    setIsResizing(false);
  }, []);

  React.useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleResizeMove);
      document.addEventListener('mouseup', handleResizeEnd);
      return () => {
        document.removeEventListener('mousemove', handleResizeMove);
        document.removeEventListener('mouseup', handleResizeEnd);
      };
    }
  }, [isResizing, handleResizeMove, handleResizeEnd]);

  // Calculate position with drag transform
  const x = component.bounds.x + (transform?.x || 0) / scale;
  const y = component.bounds.y + (transform?.y || 0) / scale;

  const style = {
    position: 'absolute' as const,
    left: `${x * scale}px`,
    top: `${y * scale}px`,
    width: `${component.bounds.width * scale}px`,
    height: `${component.bounds.height * scale}px`,
    opacity: isDragging ? 0.5 : 1,
    cursor: isResizing ? 'ns-resize' : 'move',
  };

  const colorMap: Record<string, string> = {
    shelf: 'bg-blue-200 border-blue-400',
    rail: 'bg-green-200 border-green-400',
    double_rail: 'bg-green-200 border-green-400',
    drawer: 'bg-purple-200 border-purple-400',
  };

  const iconMap: Record<string, string> = {
    shelf: '📚',
    rail: '👔',
    double_rail: '👔👔',
    drawer: '🗄️',
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`${colorMap[component.type]} border-2 rounded flex items-center justify-center group relative pointer-events-auto ${
        isResizing ? 'ring-2 ring-blue-500' : ''
      } ${isDragging ? 'ring-2 ring-green-500 z-50' : ''}`}
    >
      <div className="text-center">
        <div className="text-2xl">{iconMap[component.type]}</div>
        <div className="text-xs font-mono text-text-primary">{component.bounds.height}mm</div>
      </div>

      {/* Remove button */}
      <button
        onClick={() => onRemove(component.id)}
        className="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 text-xs font-bold pointer-events-auto"
        title="Remove component"
      >
        ×
      </button>

      {/* Resize handle */}
      <div
        onMouseDown={handleResizeStart}
        className="absolute bottom-0 left-0 right-0 h-2 cursor-ns-resize opacity-0 group-hover:opacity-100 transition-opacity hover:bg-blue-500 pointer-events-auto"
        title="Drag to resize height"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-1 bg-gray-600 rounded-full" />
      </div>
    </div>
  );
}

interface CanvasGridProps {
  canvasRef: React.RefObject<HTMLDivElement>;
}

export function CanvasGrid({ canvasRef }: CanvasGridProps) {
  const { carcassWidth, carcassHeight, components, removeComponent, resizeComponent, errors, warnings, validateComponents } =
    useDragDropContext();
  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-dropzone',
  });

  // Handle resize with validation
  const handleResize = useCallback((id: string, newHeight: number) => {
    resizeComponent(id, newHeight);
    setTimeout(() => validateComponents(), 0);
  }, [resizeComponent, validateComponents]);

  // Combine both refs
  const setRefs = React.useCallback(
    (node: HTMLDivElement | null) => {
      setNodeRef(node);
      if (canvasRef) {
        (canvasRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [setNodeRef, canvasRef]
  );

  const scale = 0.5; // 1mm = 0.5px
  const canvasWidth = carcassWidth * scale;
  const canvasHeight = carcassHeight * scale;
  const gridSize = 50 * scale; // 50mm grid = 25px

  // Generate grid lines
  const verticalLines = [];
  const horizontalLines = [];

  for (let x = 0; x <= canvasWidth; x += gridSize) {
    const isMajor = x % (100 * scale) === 0;
    verticalLines.push(
      <line
        key={`v-${x}`}
        x1={x}
        y1={0}
        x2={x}
        y2={canvasHeight}
        stroke={isMajor ? '#9CA3AF' : '#E5E7EB'}
        strokeWidth={isMajor ? 1 : 0.5}
        opacity={isMajor ? 0.3 : 0.15}
      />
    );
  }

  for (let y = 0; y <= canvasHeight; y += gridSize) {
    const isMajor = y % (100 * scale) === 0;
    horizontalLines.push(
      <line
        key={`h-${y}`}
        x1={0}
        y1={y}
        x2={canvasWidth}
        y2={y}
        stroke={isMajor ? '#9CA3AF' : '#E5E7EB'}
        strokeWidth={isMajor ? 1 : 0.5}
        opacity={isMajor ? 0.3 : 0.15}
      />
    );
  }

  const hasErrors = errors.length > 0;
  const hasWarnings = warnings.length > 0;

  return (
    <div className="flex flex-col h-full">
      {/* Validation status bar */}
      <div className="p-2 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-text-primary">
            Canvas: {carcassWidth}mm × {carcassHeight}mm
          </span>
          <span className="text-xs text-text-secondary">
            {components.length} component{components.length !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasErrors && (
            <span className="text-xs text-red-600 font-semibold">⚠️ {errors.length} errors</span>
          )}
          {hasWarnings && (
            <span className="text-xs text-orange-600 font-semibold">
              ⚠️ {warnings.length} warnings
            </span>
          )}
          {!hasErrors && !hasWarnings && components.length > 0 && (
            <span className="text-xs text-green-600 font-semibold">✅ Valid</span>
          )}
        </div>
      </div>

      {/* Canvas - scrollable container */}
      <div className="flex-1 relative overflow-auto bg-white">
        {/* Droppable area */}
        <div
          ref={setRefs}
          className={`relative ${isOver ? 'bg-green-50' : 'bg-white'}`}
          style={{
            width: canvasWidth,
            height: canvasHeight,
            minWidth: canvasWidth,
            minHeight: canvasHeight,
          }}
        >
          {/* Grid SVG */}
          <svg
            width={canvasWidth}
            height={canvasHeight}
            className="absolute top-0 left-0 pointer-events-none"
          >
            {verticalLines}
            {horizontalLines}

            {/* Border */}
            <rect
              x={0}
              y={0}
              width={canvasWidth}
              height={canvasHeight}
              fill="none"
              stroke="#374151"
              strokeWidth={2}
            />
          </svg>

          {/* Placed components */}
          <div className="relative pointer-events-none" style={{ width: canvasWidth, height: canvasHeight }}>
            {components.map((component) => (
              <PlacedComponent
                key={component.id}
                component={component}
                onRemove={removeComponent}
                onResize={handleResize}
              />
            ))}
          </div>

          {/* Empty state */}
          {components.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-center text-text-tertiary">
                <div className="text-6xl mb-4">📦</div>
                <p className="text-lg font-semibold">Drop components here</p>
                <p className="text-sm mt-2">Drag items from the component library</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
