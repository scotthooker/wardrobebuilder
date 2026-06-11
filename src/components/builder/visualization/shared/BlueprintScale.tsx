import React from 'react';
import { Ruler } from 'lucide-react';

export interface BlueprintScaleProps {
  displayScale: string;    // e.g., "1:5"
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  showRuler?: boolean;     // Show ruler graphic
  rulerLength?: number;    // Ruler length in pixels
  rulerValue?: number;     // Ruler value in mm
}

/**
 * Blueprint scale indicator showing the current drawing scale
 * Displays both ratio (1:X) and optional ruler graphic
 */
export function BlueprintScale({
  displayScale,
  position = 'bottom-right',
  showRuler = true,
  rulerLength = 100,
  rulerValue = 500,
}: BlueprintScaleProps) {
  // Position class mapping
  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  return (
    <div
      className={`absolute ${positionClasses[position]} bg-white/90 backdrop-blur-sm border border-gray-300 rounded-lg px-3 py-2 shadow-sm`}
    >
      <div className="flex items-center gap-2">
        <Ruler className="w-4 h-4 text-gray-600" />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-text-primary">
            Scale: {displayScale}
          </span>
          {showRuler && (
            <div className="flex items-center gap-2 mt-1">
              {/* Ruler graphic */}
              <svg width={rulerLength} height="12" className="border border-gray-400">
                {/* Ruler background */}
                <rect
                  x="0"
                  y="0"
                  width={rulerLength}
                  height="12"
                  fill="white"
                />

                {/* Tick marks */}
                {Array.from({ length: 11 }).map((_, i) => {
                  const x = (i * rulerLength) / 10;
                  const tickHeight = i % 5 === 0 ? 8 : i % 2 === 0 ? 5 : 3;
                  return (
                    <line
                      key={i}
                      x1={x}
                      y1={12}
                      x2={x}
                      y2={12 - tickHeight}
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-gray-600"
                    />
                  );
                })}
              </svg>

              {/* Ruler value label */}
              <span className="text-xs text-text-secondary font-mono">
                {rulerValue}mm
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
