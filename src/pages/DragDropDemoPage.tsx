import React from 'react';
import { DragDropBuilder } from '../components/builder/dragdrop/DragDropBuilder';

export function DragDropDemoPage() {
  return (
    <div className="h-screen flex flex-col">
      {/* Demo header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-text-primary">
            Drag & Drop Builder Demo
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Drag components from the left palette onto the canvas to build your wardrobe
          </p>
        </div>
      </div>

      {/* Drag-drop builder with cut list */}
      <div className="flex-1 max-w-7xl mx-auto w-full p-6">
        <DragDropBuilder />
      </div>
    </div>
  );
}
