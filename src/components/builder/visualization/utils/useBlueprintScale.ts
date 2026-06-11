import { useMemo } from 'react';

export interface BlueprintDimensions {
  width: number;    // mm
  height: number;   // mm
  depth: number;    // mm
}

export interface BlueprintScale {
  scale: number;           // Pixel-to-mm ratio (e.g., 0.2 = 1mm = 0.2px)
  viewBoxWidth: number;    // SVG viewBox width
  viewBoxHeight: number;   // SVG viewBox height
  displayScale: string;    // Human-readable scale (e.g., "1:5")
  pixelsPerMM: number;     // Pixels per millimeter
}

interface UseBlueprintScaleOptions {
  maxWidth?: number;       // Maximum container width in pixels
  maxHeight?: number;      // Maximum container height in pixels
  padding?: number;        // Padding in pixels
}

/**
 * Calculate optimal scale factor and viewBox dimensions for blueprint SVG
 *
 * @param dimensions - Furniture dimensions in millimeters
 * @param options - Container constraints and padding
 * @returns Scale information for SVG rendering
 */
export function useBlueprintScale(
  dimensions: BlueprintDimensions,
  options: UseBlueprintScaleOptions = {}
): BlueprintScale {
  const {
    maxWidth = 600,
    maxHeight = 800,
    padding = 40,
  } = options;

  return useMemo(() => {
    const { width, height } = dimensions;

    // Available space after padding
    const availableWidth = maxWidth - (padding * 2);
    const availableHeight = maxHeight - (padding * 2);

    // Calculate scale to fit both dimensions
    const scaleByWidth = availableWidth / width;
    const scaleByHeight = availableHeight / height;

    // Use the smaller scale to ensure it fits in both directions
    const scale = Math.min(scaleByWidth, scaleByHeight);

    // ViewBox dimensions (includes padding)
    const viewBoxWidth = width * scale + (padding * 2);
    const viewBoxHeight = height * scale + (padding * 2);

    // Calculate human-readable scale ratio (1:X)
    const scaleRatio = Math.round(1 / scale);
    const displayScale = `1:${scaleRatio}`;

    return {
      scale,
      viewBoxWidth,
      viewBoxHeight,
      displayScale,
      pixelsPerMM: scale,
    };
  }, [dimensions.width, dimensions.height, dimensions.depth, maxWidth, maxHeight, padding]);
}

/**
 * Convert millimeters to pixels using the current scale
 */
export function mmToPixels(mm: number, scale: number): number {
  return mm * scale;
}

/**
 * Convert pixels to millimeters using the current scale
 */
export function pixelsToMM(pixels: number, scale: number): number {
  return pixels / scale;
}

/**
 * Calculate grid line positions for blueprint
 *
 * @param dimension - Dimension in mm
 * @param gridSize - Grid spacing in mm (e.g., 100mm)
 * @param scale - Pixels per mm
 * @returns Array of pixel positions for grid lines
 */
export function calculateGridLines(
  dimension: number,
  gridSize: number,
  scale: number
): number[] {
  const lines: number[] = [];
  const count = Math.ceil(dimension / gridSize);

  for (let i = 0; i <= count; i++) {
    lines.push(i * gridSize * scale);
  }

  return lines;
}
