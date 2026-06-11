import React, { useState, useRef } from 'react';
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core';
import { DragDropProvider, useDragDropContext, DraggableComponent } from './DragDropContext';
import { ComponentPalette } from './ComponentPalette';
import { CanvasGrid } from './CanvasGrid';
import { CutListPanel } from './CutListPanel';
import { MaterialsSummaryPanel } from './MaterialsSummaryPanel';
import { AssemblyPanel } from './AssemblyPanel';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ButtonGroup } from '@/components/ui/ButtonGroup';

let componentIdCounter = 0;

type RightPanelView = 'none' | 'cutlist' | 'materials' | 'assembly';

function DragDropBuilderInner() {
  const { addComponent, updateComponent, snapToGrid, carcassWidth, carcassHeight, validateComponents, components } = useDragDropContext();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<string | null>(null);
  const [rightPanelView, setRightPanelView] = useState<RightPanelView>('none');
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
    const componentData = event.active.data.current;
    if (componentData) {
      setActiveType(componentData.type);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over, delta } = event;

    setActiveId(null);
    setActiveType(null);

    // Get component data
    const componentData = active.data.current;
    if (!componentData) return;

    // Handle moving existing components on canvas
    if (componentData.source === 'canvas') {
      const scale = 0.5;
      const deltaX = delta.x / scale;
      const deltaY = delta.y / scale;

      // Find the component
      const movingComponent = components.find(c => c.id === active.id);
      if (movingComponent) {
        const newX = snapToGrid(movingComponent.bounds.x + deltaX);
        const newY = snapToGrid(Math.max(0, movingComponent.bounds.y + deltaY));

        updateComponent(active.id as string, {
          bounds: {
            ...movingComponent.bounds,
            x: newX,
            y: newY,
          },
        });

        setTimeout(() => validateComponents(), 0);
      }
      return;
    }

    // Only handle drops on the canvas for new components
    if (!over || over.id !== 'canvas-dropzone') {
      return;
    }

    // Handle adding new components from palette
    if (componentData.source !== 'palette') {
      return;
    }

    // Get the canvas element and calculate position
    const canvasElement = canvasRef.current;
    if (!canvasElement) {
      return;
    }

    const canvasRect = canvasElement.getBoundingClientRect();
    const activeRect = event.active.rect.current.translated;

    if (!activeRect) {
      return;
    }

    // Calculate position relative to canvas (in pixels)
    const scale = 0.5; // Display scale (1mm = 0.5px)
    const dropX = (activeRect.left - canvasRect.left) / scale;
    const dropY = (activeRect.top - canvasRect.top) / scale;

    const snappedX = snapToGrid(dropX);
    const snappedY = snapToGrid(dropY);

    // Default component properties based on type
    const defaultHeights: Record<string, number> = {
      shelf: 600,
      rail: 1200,
      double_rail: 1800,
      drawer: 600,
    };

    const minHeights: Record<string, number> = {
      shelf: 300,
      rail: 800,
      double_rail: 1600,
      drawer: 150,
    };

    const newComponent: DraggableComponent = {
      id: `component-${componentIdCounter++}`,
      type: componentData.type,
      bounds: {
        x: 0,
        y: Math.max(0, snappedY),
        width: carcassWidth,
        height: defaultHeights[componentData.type] || 600,
      },
      properties: {
        shelfCount: componentData.type === 'shelf' ? 3 : undefined,
        drawers: componentData.type === 'drawer' ? 3 : undefined,
      },
      constraints: {
        minHeight: minHeights[componentData.type] || 300,
        snapPoints: [50],
      },
    };

    addComponent(newComponent);

    // Validate after adding
    setTimeout(() => validateComponents(), 0);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-text-primary">Visual Designer</h2>
        <ButtonGroup
          options={[
            { value: 'none', label: 'Canvas Only' },
            { value: 'cutlist', label: 'Cut List' },
            { value: 'materials', label: 'Materials & Costs' },
            { value: 'assembly', label: 'Assembly Guide' },
          ]}
          value={rightPanelView}
          onChange={(value) => setRightPanelView(value as RightPanelView)}
          size="sm"
        />
      </div>

      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 h-full overflow-hidden">
          {/* Component Palette - 1/4 or 1/6 depending on right panel */}
          <div className={rightPanelView !== 'none' ? 'lg:col-span-2' : 'lg:col-span-3'}>
            <ComponentPalette />
          </div>

          {/* Canvas - flex space */}
          <div className={rightPanelView !== 'none' ? 'lg:col-span-5' : 'lg:col-span-9'}>
            <Card variant="elevated" className="h-full">
              <CanvasGrid canvasRef={canvasRef} />
            </Card>
          </div>

          {/* Right Panel - show/hide based on view */}
          {rightPanelView === 'cutlist' && (
            <div className="lg:col-span-5">
              <CutListPanel />
            </div>
          )}

          {rightPanelView === 'materials' && (
            <div className="lg:col-span-5">
              <MaterialsSummaryPanel />
            </div>
          )}

          {rightPanelView === 'assembly' && (
            <div className="lg:col-span-5">
              <AssemblyPanel />
            </div>
          )}
        </div>

        {/* Drag overlay (shows dragging component) */}
        <DragOverlay>
          {activeId && activeType ? (
            <div className="bg-blue-200 border-2 border-blue-400 rounded p-4 opacity-80">
              <div className="text-2xl">
                {activeType === 'shelf' && '📚'}
                {activeType === 'rail' && '👔'}
                {activeType === 'double_rail' && '👔👔'}
                {activeType === 'drawer' && '🗄️'}
              </div>
              <div className="text-xs mt-1">Drop on canvas</div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

export function DragDropBuilder() {
  return (
    <DragDropProvider carcassWidth={800} carcassHeight={2400} carcassDepth={600}>
      <DragDropBuilderInner />
    </DragDropProvider>
  );
}
