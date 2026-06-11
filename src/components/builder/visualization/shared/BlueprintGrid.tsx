import React from 'react';
import { calculateGridLines } from '../utils/useBlueprintScale';

export interface BlueprintGridProps {
  width: number;           // Blueprint width in mm
  height: number;          // Blueprint height in mm
  scale: number;           // Pixels per mm
  majorGridSize?: number;  // Major grid spacing in mm (default: 100mm)
  minorGridSize?: number;  // Minor grid spacing in mm (default: 10mm)
  showMinorGrid?: boolean; // Show minor grid lines
  offset?: { x: number; y: number }; // Offset for grid positioning
}

/**
 * Blueprint grid component showing major (100mm) and minor (10mm) grid lines
 * Provides visual reference for measurements and scale
 */
export function BlueprintGrid({
  width,
  height,
  scale,
  majorGridSize = 100,
  minorGridSize = 10,
  showMinorGrid = true,
  offset = { x: 0, y: 0 },
}: BlueprintGridProps) {
  // Calculate grid line positions
  const majorLinesX = calculateGridLines(width, majorGridSize, scale);
  const majorLinesY = calculateGridLines(height, majorGridSize, scale);
  const minorLinesX = showMinorGrid ? calculateGridLines(width, minorGridSize, scale) : [];
  const minorLinesY = showMinorGrid ? calculateGridLines(height, minorGridSize, scale) : [];

  const svgWidth = width * scale;
  const svgHeight = height * scale;

  return (
    <g className="blueprint-grid">
      {/* Minor grid lines (10mm) - Light gray, thin */}
      {showMinorGrid && (
        <g className="minor-grid" opacity="0.15">
          {/* Vertical minor lines */}
          {minorLinesX.map((x, i) => (
            <line
              key={`minor-v-${i}`}
              x1={x + offset.x}
              y1={offset.y}
              x2={x + offset.x}
              y2={svgHeight + offset.y}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-gray-400"
            />
          ))}

          {/* Horizontal minor lines */}
          {minorLinesY.map((y, i) => (
            <line
              key={`minor-h-${i}`}
              x1={offset.x}
              y1={y + offset.y}
              x2={svgWidth + offset.x}
              y2={y + offset.y}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-gray-400"
            />
          ))}
        </g>
      )}

      {/* Major grid lines (100mm) - Darker, thicker */}
      <g className="major-grid" opacity="0.3">
        {/* Vertical major lines */}
        {majorLinesX.map((x, i) => (
          <line
            key={`major-v-${i}`}
            x1={x + offset.x}
            y1={offset.y}
            x2={x + offset.x}
            y2={svgHeight + offset.y}
            stroke="currentColor"
            strokeWidth="1"
            className="text-gray-600"
          />
        ))}

        {/* Horizontal major lines */}
        {majorLinesY.map((y, i) => (
          <line
            key={`major-h-${i}`}
            x1={offset.x}
            y1={y + offset.y}
            x2={svgWidth + offset.x}
            y2={y + offset.y}
            stroke="currentColor"
            strokeWidth="1"
            className="text-gray-600"
          />
        ))}
      </g>

      {/* Grid labels for major lines */}
      <g className="grid-labels" opacity="0.4">
        {/* Top edge labels (width measurements) */}
        {majorLinesX.slice(1).map((x, i) => {
          const mmValue = (i + 1) * majorGridSize;
          return (
            <text
              key={`label-x-${i}`}
              x={x + offset.x}
              y={offset.y - 5}
              textAnchor="middle"
              fontSize="10"
              fill="currentColor"
              className="text-gray-500 font-mono"
            >
              {mmValue}
            </text>
          );
        })}

        {/* Left edge labels (height measurements) */}
        {majorLinesY.slice(1).map((y, i) => {
          const mmValue = (i + 1) * majorGridSize;
          return (
            <text
              key={`label-y-${i}`}
              x={offset.x - 5}
              y={y + offset.y}
              textAnchor="end"
              dominantBaseline="middle"
              fontSize="10"
              fill="currentColor"
              className="text-gray-500 font-mono"
            >
              {mmValue}
            </text>
          );
        })}
      </g>
    </g>
  );
}
