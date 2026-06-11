import React from 'react';

export interface DrawerComponentProps {
  x: number;              // X position in pixels
  y: number;              // Y position in pixels
  width: number;          // Drawer width in pixels
  height: number;         // Drawer height in pixels
  materialColor?: string; // Material color
  showHandle?: boolean;   // Show drawer handle
  showLabel?: boolean;    // Show drawer label
  drawerNumber?: number;  // Drawer number for label
}

/**
 * Renders a single drawer front in the blueprint
 */
export function DrawerComponent({
  x,
  y,
  width,
  height,
  materialColor = '#D4A574',
  showHandle = true,
  showLabel = false,
  drawerNumber = 1,
}: DrawerComponentProps) {
  const handleWidth = width * 0.4; // Handle is 40% of drawer width
  const handleHeight = 6;
  const handleY = y + height / 2 - handleHeight / 2;
  const handleX = x + (width - handleWidth) / 2;

  return (
    <g className="drawer-component">
      {/* Drawer front */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={materialColor}
        stroke="#6B7280"
        strokeWidth="1.5"
      />

      {/* Drawer handle */}
      {showHandle && (
        <>
          {/* Handle bar */}
          <rect
            x={handleX}
            y={handleY}
            width={handleWidth}
            height={handleHeight}
            rx={handleHeight / 2}
            fill="#4B5563"
            stroke="#374151"
            strokeWidth="1"
          />

          {/* Handle mounting points */}
          <circle cx={handleX + 3} cy={handleY + handleHeight / 2} r="1.5" fill="#1F2937" />
          <circle
            cx={handleX + handleWidth - 3}
            cy={handleY + handleHeight / 2}
            r="1.5"
            fill="#1F2937"
          />
        </>
      )}

      {/* Optional label */}
      {showLabel && (
        <text
          x={x + width / 2}
          y={y - 5}
          textAnchor="middle"
          fontSize="8"
          fill="#374151"
          className="font-mono"
        >
          Drawer {drawerNumber}
        </text>
      )}
    </g>
  );
}

export interface DrawerGroupProps {
  x: number;              // Carcass X position
  y: number;              // Carcass Y position
  width: number;          // Carcass internal width
  height: number;         // Section height
  drawerCount: number;    // Number of drawers
  gap?: number;           // Gap between drawers in pixels
  materialColor?: string;
  showHandles?: boolean;
  showLabels?: boolean;
}

/**
 * Renders a vertical stack of drawers within a section
 */
export function DrawerGroup({
  x,
  y,
  width,
  height,
  drawerCount,
  gap = 4,
  materialColor,
  showHandles = true,
  showLabels = false,
}: DrawerGroupProps) {
  // Calculate drawer height accounting for gaps
  const totalGapHeight = gap * (drawerCount - 1);
  const drawerHeight = (height - totalGapHeight) / drawerCount;

  return (
    <g className="drawer-group">
      {Array.from({ length: drawerCount }).map((_, i) => {
        const drawerY = y + i * (drawerHeight + gap);

        return (
          <DrawerComponent
            key={i}
            x={x}
            y={drawerY}
            width={width}
            height={drawerHeight}
            materialColor={materialColor}
            showHandle={showHandles}
            showLabel={showLabels}
            drawerNumber={i + 1}
          />
        );
      })}
    </g>
  );
}
