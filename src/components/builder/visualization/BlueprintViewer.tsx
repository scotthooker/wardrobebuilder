import React, { useState } from 'react';
import { BlueprintControls } from './shared/BlueprintControls';
import { BlueprintScale } from './shared/BlueprintScale';
import { WardrobeBlueprintView } from './wardrobe/WardrobeBlueprintView';

export interface BlueprintViewerProps {
  configuration: any; // FurnitureConfiguration
  containerWidth?: number;
  containerHeight?: number;
}

/**
 * Main blueprint viewer component
 * Routes to appropriate furniture-type-specific blueprint view
 * Manages zoom, grid visibility, and measurement visibility
 */
export function BlueprintViewer({
  configuration,
  containerWidth = 600,
  containerHeight = 800,
}: BlueprintViewerProps) {
  const [zoom, setZoom] = useState(1.0);
  const [showGrid, setShowGrid] = useState(true);
  const [showMeasurements, setShowMeasurements] = useState(true);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 2.0));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleZoomReset = () => {
    setZoom(1.0);
  };

  const handleToggleGrid = () => {
    setShowGrid((prev) => !prev);
  };

  const handleToggleMeasurements = () => {
    setShowMeasurements((prev) => !prev);
  };

  const handleExport = () => {
    // TODO: Implement export functionality in Phase 5
    console.log('Export blueprint - feature coming soon');
  };

  // Determine furniture type
  const furnitureType = configuration?.furnitureType || 'wardrobe';

  // Calculate scale for BlueprintScale indicator
  const width = configuration?.width || 2400;
  const height = configuration?.height || 2400;
  const maxDimension = Math.max(width, height);
  const availableSpace = Math.min(containerWidth, containerHeight) * zoom - 80; // Subtract padding
  const scale = availableSpace / maxDimension;
  const scaleRatio = Math.round(1 / scale);
  const displayScale = `1:${scaleRatio}`;

  return (
    <div className="flex flex-col h-full bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Controls */}
      <BlueprintControls
        zoom={zoom}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onZoomReset={handleZoomReset}
        showGrid={showGrid}
        onToggleGrid={handleToggleGrid}
        showMeasurements={showMeasurements}
        onToggleMeasurements={handleToggleMeasurements}
        onExport={handleExport}
        disabled={!configuration?.width || !configuration?.height}
      />

      {/* Blueprint content area */}
      <div className="flex-1 relative overflow-auto bg-gray-50 p-4">
        {furnitureType === 'wardrobe' ? (
          <WardrobeBlueprintView
            configuration={configuration}
            showGrid={showGrid}
            showMeasurements={showMeasurements}
            zoom={zoom}
            containerWidth={containerWidth}
            containerHeight={containerHeight}
          />
        ) : furnitureType === 'desk' ? (
          // Placeholder for DeskBlueprintView (Phase 3)
          <div className="flex items-center justify-center h-full text-text-secondary">
            <div className="text-center">
              <p className="text-sm">Desk blueprint visualization</p>
              <p className="text-xs mt-1">Coming in Phase 3</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-text-secondary">
            <div className="text-center">
              <p className="text-sm">Select furniture type</p>
              <p className="text-xs mt-1">to see blueprint preview</p>
            </div>
          </div>
        )}

        {/* Scale indicator overlay */}
        {configuration?.width && configuration?.height && showMeasurements && (
          <BlueprintScale
            displayScale={displayScale}
            position="bottom-right"
            showRuler={true}
            rulerLength={100}
            rulerValue={500}
          />
        )}
      </div>

      {/* Status footer */}
      <div className="border-t border-gray-200 px-4 py-2 bg-gray-50">
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <span>
            {furnitureType === 'wardrobe'
              ? 'Wardrobe Front Elevation'
              : furnitureType === 'desk'
                ? 'Desk Top View'
                : 'Blueprint View'}
          </span>
          {configuration?.width && configuration?.height && (
            <span className="font-mono">
              {configuration.width}mm × {configuration.height}mm
              {configuration.depth && ` × ${configuration.depth}mm`}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
