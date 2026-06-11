import React from 'react';

export interface ShelfComponentProps {
  x: number;              // X position in pixels
  y: number;              // Y position in pixels
  width: number;          // Shelf width in pixels
  thickness: number;      // Material thickness in pixels
  materialColor?: string; // Material color (hex or CSS color)
  showLabel?: boolean;    // Show shelf label
  labelText?: string;     // Custom label text
}

/**
 * Renders a single shelf component in the blueprint
 */
export function ShelfComponent({
  x,
  y,
  width,
  thickness,
  materialColor = '#D4A574', // Default to warm oak color
  showLabel = false,
  labelText = 'Shelf',
}: ShelfComponentProps) {
  return (
    <g className="shelf-component">
      {/* Shelf rectangle */}
      <rect
        x={x}
        y={y}
        width={width}
        height={thickness}
        fill={materialColor}
        stroke="#6B7280"
        strokeWidth="1"
      />

      {/* Optional label */}
      {showLabel && (
        <text
          x={x + width / 2}
          y={y + thickness / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="8"
          fill="#374151"
          className="font-mono"
        >
          {labelText}
        </text>
      )}
    </g>
  );
}

export interface ShelfGroupProps {
  x: number;              // Carcass X position
  y: number;              // Carcass Y position
  width: number;          // Carcass internal width
  height: number;         // Section height
  shelfCount: number;     // Number of shelves
  thickness: number;      // Material thickness
  materialColor?: string;
  showLabels?: boolean;
}

/**
 * Renders a group of evenly-spaced shelves within a section
 */
export function ShelfGroup({
  x,
  y,
  width,
  height,
  shelfCount,
  thickness,
  materialColor,
  showLabels = false,
}: ShelfGroupProps) {
  // Calculate shelf spacing (distribute evenly in available height)
  const spacing = height / (shelfCount + 1);

  return (
    <g className="shelf-group">
      {Array.from({ length: shelfCount }).map((_, i) => {
        const shelfY = y + spacing * (i + 1) - thickness / 2;

        return (
          <ShelfComponent
            key={i}
            x={x}
            y={shelfY}
            width={width}
            thickness={thickness}
            materialColor={materialColor}
            showLabel={showLabels}
            labelText={`Shelf ${i + 1}`}
          />
        );
      })}
    </g>
  );
}
