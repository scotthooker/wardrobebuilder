import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';

interface PaletteItem {
  id: string;
  type: string;
  name: string;
  icon: string;
  color: string;
  minHeight: number;
}

const COMPONENT_LIBRARY: PaletteItem[] = [
  {
    id: 'shelf',
    type: 'shelf',
    name: 'Shelf',
    icon: '📚',
    color: 'bg-blue-100 border-blue-300',
    minHeight: 300,
  },
  {
    id: 'rail',
    type: 'rail',
    name: 'Hanging Rail',
    icon: '👔',
    color: 'bg-green-100 border-green-300',
    minHeight: 800,
  },
  {
    id: 'double_rail',
    type: 'double_rail',
    name: 'Double Rail',
    icon: '👔👔',
    color: 'bg-green-100 border-green-300',
    minHeight: 1600,
  },
  {
    id: 'drawer',
    type: 'drawer',
    name: 'Drawers',
    icon: '🗄️',
    color: 'bg-purple-100 border-purple-300',
    minHeight: 150,
  },
];

interface DraggableCardProps {
  item: PaletteItem;
}

function DraggableCard({ item }: DraggableCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `palette-${item.id}`,
    data: {
      type: item.type,
      minHeight: item.minHeight,
      source: 'palette',
    },
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? 'grabbing' : 'grab',
      }
    : { cursor: 'grab' };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`draggable-card ${item.color} border-2 rounded-lg p-4 transition-all hover:shadow-md select-none`}
    >
      <div className="flex flex-col items-center gap-2">
        <span className="text-4xl">{item.icon}</span>
        <span className="text-sm font-semibold text-text-primary">{item.name}</span>
        <span className="text-xs text-text-secondary">Min: {item.minHeight}mm</span>
        <span className="text-xs text-text-tertiary">Drag to canvas →</span>
      </div>
    </div>
  );
}

export function ComponentPalette() {
  return (
    <Card variant="elevated" className="h-full">
      <CardHeader className="border-b border-gray-200">
        <CardTitle className="text-lg">Component Library</CardTitle>
        <p className="text-xs text-text-secondary mt-1">Drag components to build your wardrobe</p>
      </CardHeader>

      <CardContent className="p-4">
        <div className="grid grid-cols-1 gap-4">
          {COMPONENT_LIBRARY.map((item) => (
            <DraggableCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-6 p-3 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs text-text-secondary">
            <strong className="text-text-primary">Tip:</strong> Components snap to a 50mm grid for
            precise alignment
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
