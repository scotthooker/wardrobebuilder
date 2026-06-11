import React from 'react';
import { useBlueprintScale, mmToPixels } from '../utils/useBlueprintScale';
import { BlueprintGrid } from '../shared/BlueprintGrid';
import { ShelfGroup } from './ShelfComponent';
import { RailComponent } from './RailComponent';
import { DrawerGroup } from './DrawerComponent';

export interface WardrobeBlueprintViewProps {
  configuration: any; // FurnitureConfiguration from FurnitureBuilder
  showGrid?: boolean;
  showMeasurements?: boolean;
  zoom?: number;
  containerWidth?: number;
  containerHeight?: number;
}

interface Section {
  id: number;
  width: number;
  carcasses?: Carcass[];
}

interface Carcass {
  id: number;
  height: number;
  material?: {
    material: string;
    thickness: string;
    thicknessNum: number;
  };
  interiorSections?: InteriorSection[];
}

interface InteriorSection {
  id: number;
  type: 'rail' | 'double_rail' | 'shelves' | 'drawers' | 'empty';
  height: number;
  shelfCount?: number;
  drawers?: number;
  isExternal?: boolean;
}

/**
 * Wardrobe blueprint view - Front elevation with sections, carcasses, and interior
 */
export function WardrobeBlueprintView({
  configuration,
  showGrid = true,
  showMeasurements = true,
  zoom = 1,
  containerWidth = 600,
  containerHeight = 800,
}: WardrobeBlueprintViewProps) {
  // Extract dimensions with defaults
  const width = configuration.width || 2400;
  const height = configuration.height || 2400;
  const depth = configuration.depth || 600;
  const sections: Section[] = configuration.sections || [];

  // Calculate scale
  const blueprintScale = useBlueprintScale(
    { width, height, depth },
    { maxWidth: containerWidth * zoom, maxHeight: containerHeight * zoom, padding: 40 }
  );

  const { scale, viewBoxWidth, viewBoxHeight, displayScale } = blueprintScale;

  // Padding offset for grid and content
  const padding = 40;

  // Material color mapping (simple mapping for now)
  const getMaterialColor = (materialName?: string): string => {
    if (!materialName) return '#D4A574'; // Default warm oak

    if (materialName.includes('MDF')) return '#B89968';
    if (materialName.includes('Plywood')) return '#D4A574';
    if (materialName.includes('Melamine')) return '#E5D5C3';
    return '#D4A574';
  };

  // Calculate cumulative X positions for sections
  const calculateSectionX = (sectionIndex: number): number => {
    let cumulativeWidth = 0;
    for (let i = 0; i < sectionIndex; i++) {
      cumulativeWidth += sections[i]?.width || 0;
    }
    return mmToPixels(cumulativeWidth, scale) + padding;
  };

  // Calculate cumulative Y positions for carcasses within a section
  const calculateCarcassY = (carcasses: Carcass[], carcassIndex: number): number => {
    let cumulativeHeight = 0;
    for (let i = 0; i < carcassIndex; i++) {
      cumulativeHeight += carcasses[i]?.height || 0;
    }
    return mmToPixels(cumulativeHeight, scale) + padding;
  };

  // Render nothing if configuration is incomplete
  if (!width || !height || !sections.length) {
    return (
      <div className="flex items-center justify-center h-full text-text-secondary">
        <div className="text-center">
          <p className="text-sm">Configure dimensions and layout</p>
          <p className="text-xs mt-1">to see blueprint preview</p>
        </div>
      </div>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      className="w-full h-auto border border-gray-300 bg-white"
      style={{ aspectRatio: `${width}/${height}` }}
    >
      {/* Grid */}
      {showGrid && (
        <BlueprintGrid
          width={width}
          height={height}
          scale={scale}
          majorGridSize={100}
          minorGridSize={10}
          showMinorGrid={zoom > 0.8}
          offset={{ x: padding, y: padding }}
        />
      )}

      {/* Wardrobe outer frame */}
      <rect
        x={padding}
        y={padding}
        width={mmToPixels(width, scale)}
        height={mmToPixels(height, scale)}
        fill="none"
        stroke="#374151"
        strokeWidth="2"
      />

      {/* Sections and Carcasses */}
      {sections.map((section, sectionIndex) => {
        const sectionX = calculateSectionX(sectionIndex);
        const sectionWidth = mmToPixels(section.width, scale);

        return (
          <g key={section.id} className="section">
            {/* Vertical section divider (except for first section) */}
            {sectionIndex > 0 && (
              <line
                x1={sectionX}
                y1={padding}
                x2={sectionX}
                y2={padding + mmToPixels(height, scale)}
                stroke="#6B7280"
                strokeWidth="1.5"
                strokeDasharray="6 3"
              />
            )}

            {/* Carcasses within section */}
            {section.carcasses?.map((carcass, carcassIndex) => {
              const carcassY = calculateCarcassY(section.carcasses!, carcassIndex);
              const carcassHeight = mmToPixels(carcass.height, scale);
              const thickness = carcass.material?.thicknessNum || 18;
              const thicknessPx = mmToPixels(thickness, scale);
              const materialColor = getMaterialColor(carcass.material?.material);

              // Internal dimensions (accounting for top/bottom panels)
              const internalWidth = sectionWidth - thicknessPx * 2;
              const internalHeight = carcassHeight - thicknessPx * 2;
              const internalX = sectionX + thicknessPx;
              const internalY = carcassY + thicknessPx;

              return (
                <g key={carcass.id} className="carcass">
                  {/* Horizontal carcass divider (except for first carcass) */}
                  {carcassIndex > 0 && (
                    <line
                      x1={sectionX}
                      y1={carcassY}
                      x2={sectionX + sectionWidth}
                      y2={carcassY}
                      stroke="#9CA3AF"
                      strokeWidth="1"
                      strokeDasharray="4 2"
                    />
                  )}

                  {/* Carcass outline */}
                  <rect
                    x={sectionX}
                    y={carcassY}
                    width={sectionWidth}
                    height={carcassHeight}
                    fill="none"
                    stroke="#9CA3AF"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />

                  {/* Interior sections (rails, shelves, drawers) */}
                  {carcass.interiorSections?.map((interior, interiorIndex) => {
                    // Calculate Y position for this interior section
                    let interiorY = internalY;
                    for (let i = 0; i < interiorIndex; i++) {
                      interiorY += mmToPixels(carcass.interiorSections![i].height, scale);
                    }
                    const interiorHeightPx = mmToPixels(interior.height, scale);

                    switch (interior.type) {
                      case 'rail':
                        return (
                          <RailComponent
                            key={interior.id}
                            x={internalX}
                            y={interiorY}
                            width={internalWidth}
                            height={interiorHeightPx}
                            type="single"
                            showLabel={showMeasurements}
                          />
                        );

                      case 'double_rail':
                        return (
                          <RailComponent
                            key={interior.id}
                            x={internalX}
                            y={interiorY}
                            width={internalWidth}
                            height={interiorHeightPx}
                            type="double"
                            showLabel={showMeasurements}
                          />
                        );

                      case 'shelves':
                        return (
                          <ShelfGroup
                            key={interior.id}
                            x={internalX}
                            y={interiorY}
                            width={internalWidth}
                            height={interiorHeightPx}
                            shelfCount={interior.shelfCount || 3}
                            thickness={thicknessPx}
                            materialColor={materialColor}
                            showLabels={showMeasurements}
                          />
                        );

                      case 'drawers':
                        return (
                          <DrawerGroup
                            key={interior.id}
                            x={internalX}
                            y={interiorY}
                            width={internalWidth}
                            height={interiorHeightPx}
                            drawerCount={interior.drawers || 3}
                            gap={mmToPixels(4, scale)}
                            materialColor={materialColor}
                            showHandles={true}
                            showLabels={showMeasurements}
                          />
                        );

                      case 'empty':
                      default:
                        // Empty space - no rendering needed
                        return null;
                    }
                  })}
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Overall dimensions */}
      {showMeasurements && (
        <g className="dimensions">
          {/* Width dimension line (bottom) */}
          <line
            x1={padding}
            y1={padding + mmToPixels(height, scale) + 20}
            x2={padding + mmToPixels(width, scale)}
            y2={padding + mmToPixels(height, scale) + 20}
            stroke="#374151"
            strokeWidth="1"
            markerStart="url(#arrowLeft)"
            markerEnd="url(#arrowRight)"
          />
          <text
            x={padding + mmToPixels(width / 2, scale)}
            y={padding + mmToPixels(height, scale) + 35}
            textAnchor="middle"
            fontSize="12"
            fill="#374151"
            fontWeight="600"
            className="font-mono"
          >
            {width}mm W
          </text>

          {/* Height dimension line (right) */}
          <line
            x1={padding + mmToPixels(width, scale) + 20}
            y1={padding}
            x2={padding + mmToPixels(width, scale) + 20}
            y2={padding + mmToPixels(height, scale)}
            stroke="#374151"
            strokeWidth="1"
            markerStart="url(#arrowUp)"
            markerEnd="url(#arrowDown)"
          />
          <text
            x={padding + mmToPixels(width, scale) + 35}
            y={padding + mmToPixels(height / 2, scale)}
            textAnchor="middle"
            fontSize="12"
            fill="#374151"
            fontWeight="600"
            className="font-mono"
            transform={`rotate(90, ${padding + mmToPixels(width, scale) + 35}, ${
              padding + mmToPixels(height / 2, scale)
            })`}
          >
            {height}mm H
          </text>
        </g>
      )}

      {/* Arrow markers for dimension lines */}
      <defs>
        <marker
          id="arrowRight"
          markerWidth="6"
          markerHeight="6"
          refX="5"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 6 3, 0 6" fill="#374151" />
        </marker>
        <marker
          id="arrowLeft"
          markerWidth="6"
          markerHeight="6"
          refX="1"
          refY="3"
          orient="auto"
        >
          <polygon points="6 0, 0 3, 6 6" fill="#374151" />
        </marker>
        <marker
          id="arrowDown"
          markerWidth="6"
          markerHeight="6"
          refX="3"
          refY="5"
          orient="auto"
        >
          <polygon points="0 0, 3 6, 6 0" fill="#374151" />
        </marker>
        <marker id="arrowUp" markerWidth="6" markerHeight="6" refX="3" refY="1" orient="auto">
          <polygon points="0 6, 3 0, 6 6" fill="#374151" />
        </marker>
      </defs>

      {/* Scale indicator (top left) */}
      {showMeasurements && (
        <text
          x={padding + 10}
          y={padding + 20}
          fontSize="10"
          fill="#6B7280"
          className="font-mono"
        >
          Scale: {displayScale}
        </text>
      )}
    </svg>
  );
}
