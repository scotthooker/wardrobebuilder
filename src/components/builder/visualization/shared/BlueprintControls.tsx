import React from 'react';
import { ZoomIn, ZoomOut, Maximize2, Grid3x3, Eye, EyeOff, Download } from 'lucide-react';
import { Button } from '../../../ui/Button';

export interface BlueprintControlsProps {
  zoom: number;                    // Current zoom level (0.5 - 2.0)
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  showMeasurements: boolean;
  onToggleMeasurements: () => void;
  onExport?: () => void;           // Optional export handler
  disabled?: boolean;
}

/**
 * Blueprint control panel with zoom, grid, and measurement toggles
 */
export function BlueprintControls({
  zoom,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  showGrid,
  onToggleGrid,
  showMeasurements,
  onToggleMeasurements,
  onExport,
  disabled = false,
}: BlueprintControlsProps) {
  const zoomPercentage = Math.round(zoom * 100);

  return (
    <div className="flex items-center justify-between gap-2 p-2 bg-gray-50 border-b border-gray-200">
      {/* Zoom controls */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onZoomOut}
          disabled={disabled || zoom <= 0.5}
          title="Zoom out"
        >
          <ZoomOut className="w-4 h-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onZoomReset}
          disabled={disabled}
          title="Reset zoom"
          className="min-w-[60px]"
        >
          <span className="text-xs font-mono">{zoomPercentage}%</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onZoomIn}
          disabled={disabled || zoom >= 2.0}
          title="Zoom in"
        >
          <ZoomIn className="w-4 h-4" />
        </Button>

        <div className="h-4 w-px bg-gray-300 mx-1" />

        <Button
          variant="ghost"
          size="sm"
          onClick={onZoomReset}
          disabled={disabled}
          title="Fit to view"
        >
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Display toggles */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleGrid}
          disabled={disabled}
          title={showGrid ? 'Hide grid' : 'Show grid'}
          className={showGrid ? 'bg-primary-100' : ''}
        >
          <Grid3x3 className="w-4 h-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={onToggleMeasurements}
          disabled={disabled}
          title={showMeasurements ? 'Hide measurements' : 'Show measurements'}
          className={showMeasurements ? 'bg-primary-100' : ''}
        >
          {showMeasurements ? (
            <Eye className="w-4 h-4" />
          ) : (
            <EyeOff className="w-4 h-4" />
          )}
        </Button>

        {onExport && (
          <>
            <div className="h-4 w-px bg-gray-300 mx-1" />
            <Button
              variant="ghost"
              size="sm"
              onClick={onExport}
              disabled={disabled}
              title="Export blueprint"
            >
              <Download className="w-4 h-4" />
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
