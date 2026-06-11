import React from 'react';

export interface RailComponentProps {
  x: number;              // X position in pixels
  y: number;              // Y position in pixels
  width: number;          // Rail width in pixels
  height: number;         // Section height in pixels
  type: 'single' | 'double'; // Rail type
  showLabel?: boolean;    // Show rail label
}

/**
 * Renders a hanging rail component in the blueprint
 * Shows single rail at top or double rails (top + bottom)
 */
export function RailComponent({
  x,
  y,
  width,
  height,
  type,
  showLabel = false,
}: RailComponentProps) {
  const railDiameter = 8; // Visual diameter for rail
  const railTopOffset = 40; // Distance from top for upper rail
  const railBottomOffset = 40; // Distance from bottom for lower rail

  // Single rail: positioned near top
  const singleRailY = y + railTopOffset;

  // Double rails: one near top, one near bottom
  const upperRailY = y + railTopOffset;
  const lowerRailY = y + height - railBottomOffset;

  return (
    <g className="rail-component">
      {type === 'single' ? (
        <>
          {/* Single rail */}
          <line
            x1={x}
            y1={singleRailY}
            x2={x + width}
            y2={singleRailY}
            stroke="#8B7355"
            strokeWidth={railDiameter}
            strokeLinecap="round"
          />

          {/* Rail end caps (circular) */}
          <circle
            cx={x}
            cy={singleRailY}
            r={railDiameter / 2}
            fill="#6B5A47"
            stroke="#4A4035"
            strokeWidth="1"
          />
          <circle
            cx={x + width}
            cy={singleRailY}
            r={railDiameter / 2}
            fill="#6B5A47"
            stroke="#4A4035"
            strokeWidth="1"
          />

          {/* Optional label */}
          {showLabel && (
            <text
              x={x + width / 2}
              y={singleRailY - 15}
              textAnchor="middle"
              fontSize="8"
              fill="#374151"
              className="font-mono"
            >
              Rail
            </text>
          )}
        </>
      ) : (
        <>
          {/* Upper rail */}
          <line
            x1={x}
            y1={upperRailY}
            x2={x + width}
            y2={upperRailY}
            stroke="#8B7355"
            strokeWidth={railDiameter}
            strokeLinecap="round"
          />
          <circle
            cx={x}
            cy={upperRailY}
            r={railDiameter / 2}
            fill="#6B5A47"
            stroke="#4A4035"
            strokeWidth="1"
          />
          <circle
            cx={x + width}
            cy={upperRailY}
            r={railDiameter / 2}
            fill="#6B5A47"
            stroke="#4A4035"
            strokeWidth="1"
          />

          {/* Lower rail */}
          <line
            x1={x}
            y1={lowerRailY}
            x2={x + width}
            y2={lowerRailY}
            stroke="#8B7355"
            strokeWidth={railDiameter}
            strokeLinecap="round"
          />
          <circle
            cx={x}
            cy={lowerRailY}
            r={railDiameter / 2}
            fill="#6B5A47"
            stroke="#4A4035"
            strokeWidth="1"
          />
          <circle
            cx={x + width}
            cy={lowerRailY}
            r={railDiameter / 2}
            fill="#6B5A47"
            stroke="#4A4035"
            strokeWidth="1"
          />

          {/* Optional labels */}
          {showLabel && (
            <>
              <text
                x={x + width / 2}
                y={upperRailY - 15}
                textAnchor="middle"
                fontSize="8"
                fill="#374151"
                className="font-mono"
              >
                Upper Rail
              </text>
              <text
                x={x + width / 2}
                y={lowerRailY + 20}
                textAnchor="middle"
                fontSize="8"
                fill="#374151"
                className="font-mono"
              >
                Lower Rail
              </text>
            </>
          )}
        </>
      )}

      {/* Hanging indicator (optional dashed line showing hanging space) */}
      <line
        x1={x + width / 2}
        y1={type === 'single' ? singleRailY : upperRailY}
        x2={x + width / 2}
        y2={type === 'single' ? y + height - 20 : lowerRailY}
        stroke="#9CA3AF"
        strokeWidth="1"
        strokeDasharray="4 2"
        opacity="0.3"
      />
    </g>
  );
}
