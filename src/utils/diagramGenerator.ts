import { DraggableComponent } from '../components/builder/dragdrop/DragDropContext';
import { Panel } from './cutListGenerator';

// Diagram types
export type DiagramType =
  | 'carcass-base'
  | 'shelf-installation'
  | 'rail-installation'
  | 'drawer-assembly'
  | 'back-panel'
  | 'final-assembly'
  | 'front-view'
  | 'side-view'
  | 'exploded-view';

// SVG diagram data
export interface SVGDiagram {
  type: DiagramType;
  width: number;
  height: number;
  svg: string;
  title: string;
  description: string;
}

// Annotation for diagrams
export interface DiagramAnnotation {
  x: number;
  y: number;
  text: string;
  type: 'dimension' | 'label' | 'callout';
}

/**
 * Generate SVG diagram for carcass base assembly
 */
export function generateCarcassBaseDiagram(
  carcassWidth: number,
  carcassHeight: number,
  carcassDepth: number,
  thickness: number = 18
): SVGDiagram {
  const scale = 0.15; // Scale for display (mm to px)
  const width = 800;
  const height = 600;
  const padding = 80;

  // Scaled dimensions
  const scaledWidth = carcassWidth * scale;
  const scaledHeight = carcassHeight * scale;
  const scaledDepth = carcassDepth * scale;
  const scaledThickness = thickness * scale;

  // Position for isometric view
  const startX = padding + 100;
  const startY = padding + 50;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

  // Background
  svg += `<rect width="${width}" height="${height}" fill="#f8f9fa"/>`;

  // Title
  svg += `<text x="20" y="30" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">Carcass Base Assembly</text>`;
  svg += `<text x="20" y="50" font-family="Arial, sans-serif" font-size="12" fill="#6b7280">Step 2: Join sides and bottom panel</text>`;

  // Draw exploded view (isometric-style)

  // Left side panel
  svg += `<g id="left-side">`;
  svg += `<rect x="${startX}" y="${startY}" width="${scaledThickness}" height="${scaledHeight}" fill="#8b4513" stroke="#654321" stroke-width="2"/>`;
  svg += `<text x="${startX - 50}" y="${startY + scaledHeight / 2}" font-family="Arial, sans-serif" font-size="11" fill="#374151" text-anchor="end">Left Side</text>`;
  svg += `<text x="${startX - 50}" y="${startY + scaledHeight / 2 + 15}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280" text-anchor="end">${carcassHeight}×${carcassDepth}mm</text>`;
  svg += `</g>`;

  // Bottom panel (between sides)
  const bottomY = startY + scaledHeight - scaledThickness;
  svg += `<g id="bottom-panel">`;
  svg += `<rect x="${startX + scaledThickness}" y="${bottomY}" width="${scaledWidth - 2 * scaledThickness}" height="${scaledThickness}" fill="#cd853f" stroke="#654321" stroke-width="2"/>`;
  svg += `<text x="${startX + scaledWidth / 2}" y="${bottomY + scaledHeight + 30}" font-family="Arial, sans-serif" font-size="11" fill="#374151" text-anchor="middle">Bottom Panel</text>`;
  svg += `<text x="${startX + scaledWidth / 2}" y="${bottomY + scaledHeight + 45}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280" text-anchor="middle">${carcassWidth - 2 * thickness}×${carcassDepth}mm</text>`;
  svg += `</g>`;

  // Right side panel
  svg += `<g id="right-side">`;
  svg += `<rect x="${startX + scaledWidth - scaledThickness}" y="${startY}" width="${scaledThickness}" height="${scaledHeight}" fill="#8b4513" stroke="#654321" stroke-width="2"/>`;
  svg += `<text x="${startX + scaledWidth + 50}" y="${startY + scaledHeight / 2}" font-family="Arial, sans-serif" font-size="11" fill="#374151" text-anchor="start">Right Side</text>`;
  svg += `<text x="${startX + scaledWidth + 50}" y="${startY + scaledHeight / 2 + 15}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280" text-anchor="start">${carcassHeight}×${carcassDepth}mm</text>`;
  svg += `</g>`;

  // Dimension lines
  // Width dimension
  svg += `<line x1="${startX}" y1="${bottomY + scaledThickness + 15}" x2="${startX + scaledWidth}" y2="${bottomY + scaledThickness + 15}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<line x1="${startX}" y1="${bottomY + scaledThickness + 10}" x2="${startX}" y2="${bottomY + scaledThickness + 20}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<line x1="${startX + scaledWidth}" y1="${bottomY + scaledThickness + 10}" x2="${startX + scaledWidth}" y2="${bottomY + scaledThickness + 20}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<text x="${startX + scaledWidth / 2}" y="${bottomY + scaledThickness + 12}" font-family="Arial, sans-serif" font-size="10" fill="#3b82f6" text-anchor="middle">${carcassWidth}mm</text>`;

  // Height dimension
  svg += `<line x1="${startX - 20}" y1="${startY}" x2="${startX - 20}" y2="${startY + scaledHeight}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<line x1="${startX - 25}" y1="${startY}" x2="${startX - 15}" y2="${startY}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<line x1="${startX - 25}" y1="${startY + scaledHeight}" x2="${startX - 15}" y2="${startY + scaledHeight}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<text x="${startX - 30}" y="${startY + scaledHeight / 2}" font-family="Arial, sans-serif" font-size="10" fill="#3b82f6" text-anchor="middle" transform="rotate(-90 ${startX - 30} ${startY + scaledHeight / 2})">${carcassHeight}mm</text>`;

  // Screw indicators
  const screwPositions = [
    { x: startX + scaledThickness / 2, y: bottomY + scaledThickness / 2 - 20 },
    { x: startX + scaledThickness / 2, y: bottomY + scaledThickness / 2 + 20 },
    { x: startX + scaledWidth - scaledThickness / 2, y: bottomY + scaledThickness / 2 - 20 },
    { x: startX + scaledWidth - scaledThickness / 2, y: bottomY + scaledThickness / 2 + 20 },
  ];

  screwPositions.forEach(pos => {
    svg += `<circle cx="${pos.x}" cy="${pos.y}" r="3" fill="#dc2626"/>`;
  });

  svg += `<text x="20" y="${height - 40}" font-family="Arial, sans-serif" font-size="10" fill="#dc2626">● Confirmat screw positions (4 per side)</text>`;
  svg += `<text x="20" y="${height - 25}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280">Use clamps to hold square while fastening</text>`;
  svg += `<text x="20" y="${height - 10}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280">Check diagonal measurements are equal</text>`;

  svg += `</svg>`;

  return {
    type: 'carcass-base',
    width,
    height,
    svg,
    title: 'Carcass Base Assembly',
    description: 'Join left side, right side, and bottom panels',
  };
}

/**
 * Generate SVG diagram for shelf installation
 */
export function generateShelfInstallationDiagram(
  carcassWidth: number,
  carcassHeight: number,
  shelfPositions: number[], // Y positions from bottom
  thickness: number = 18
): SVGDiagram {
  const scale = 0.18;
  const width = 600;
  const height = 700;
  const padding = 60;

  const scaledWidth = carcassWidth * scale;
  const scaledHeight = carcassHeight * scale;
  const scaledThickness = thickness * scale;

  const startX = (width - scaledWidth) / 2;
  const startY = padding;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

  svg += `<rect width="${width}" height="${height}" fill="#f8f9fa"/>`;
  svg += `<text x="20" y="30" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">Shelf Installation</text>`;

  // Carcass outline (front view)
  svg += `<rect x="${startX}" y="${startY}" width="${scaledWidth}" height="${scaledHeight}" fill="none" stroke="#1f2937" stroke-width="3"/>`;

  // Side panels
  svg += `<rect x="${startX}" y="${startY}" width="${scaledThickness}" height="${scaledHeight}" fill="#8b4513" stroke="#654321" stroke-width="1" opacity="0.3"/>`;
  svg += `<rect x="${startX + scaledWidth - scaledThickness}" y="${startY}" width="${scaledThickness}" height="${scaledHeight}" fill="#8b4513" stroke="#654321" stroke-width="1" opacity="0.3"/>`;

  // Shelves
  shelfPositions.forEach((yPos, index) => {
    const shelfY = startY + scaledHeight - (yPos * scale);

    // Shelf panel
    svg += `<rect x="${startX + scaledThickness}" y="${shelfY - scaledThickness / 2}" width="${scaledWidth - 2 * scaledThickness}" height="${scaledThickness}" fill="#cd853f" stroke="#654321" stroke-width="2"/>`;

    // Shelf pins (4 per shelf)
    const pinRadius = 2;
    const pinInset = 37 * scale; // 37mm from edge

    // Left pins
    svg += `<circle cx="${startX + scaledThickness / 2}" cy="${shelfY - pinInset}" r="${pinRadius}" fill="#4b5563"/>`;
    svg += `<circle cx="${startX + scaledThickness / 2}" cy="${shelfY + pinInset}" r="${pinRadius}" fill="#4b5563"/>`;

    // Right pins
    svg += `<circle cx="${startX + scaledWidth - scaledThickness / 2}" cy="${shelfY - pinInset}" r="${pinRadius}" fill="#4b5563"/>`;
    svg += `<circle cx="${startX + scaledWidth - scaledThickness / 2}" cy="${shelfY + pinInset}" r="${pinRadius}" fill="#4b5563"/>`;

    // Label
    svg += `<text x="${startX + scaledWidth + 15}" y="${shelfY + 4}" font-family="Arial, sans-serif" font-size="10" fill="#374151">Shelf ${index + 1}</text>`;
    svg += `<text x="${startX + scaledWidth + 15}" y="${shelfY + 16}" font-family="Arial, sans-serif" font-size="9" fill="#6b7280">${yPos}mm from bottom</text>`;
  });

  // Detail callout - shelf pin detail
  const detailX = 50;
  const detailY = height - 180;

  svg += `<rect x="${detailX}" y="${detailY}" width="200" height="150" fill="white" stroke="#3b82f6" stroke-width="2" rx="8"/>`;
  svg += `<text x="${detailX + 10}" y="${detailY + 20}" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1f2937">Shelf Pin Detail</text>`;

  // Simplified side panel cross-section
  svg += `<rect x="${detailX + 30}" y="${detailY + 35}" width="20" height="80" fill="#8b4513" stroke="#654321" stroke-width="1"/>`;

  // Pin holes
  const holeY1 = detailY + 45;
  const holeY2 = detailY + 105;
  svg += `<circle cx="${detailX + 40}" cy="${holeY1}" r="3" fill="#4b5563"/>`;
  svg += `<circle cx="${detailX + 40}" cy="${holeY2}" r="3" fill="#4b5563"/>`;

  // Dimension lines
  svg += `<line x1="${detailX + 55}" y1="${holeY1}" x2="${detailX + 55}" y2="${holeY2}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<text x="${detailX + 65}" y="${detailY + 75}" font-family="Arial, sans-serif" font-size="9" fill="#3b82f6">37mm spacing</text>`;

  svg += `<text x="${detailX + 10}" y="${detailY + 135}" font-family="Arial, sans-serif" font-size="9" fill="#6b7280">Drill 5mm holes, 10mm deep</text>`;

  svg += `</svg>`;

  return {
    type: 'shelf-installation',
    width,
    height,
    svg,
    title: 'Shelf Installation',
    description: `Install ${shelfPositions.length} adjustable shelf${shelfPositions.length > 1 ? 'ves' : ''}`,
  };
}

/**
 * Generate SVG diagram for rail installation
 */
export function generateRailInstallationDiagram(
  carcassWidth: number,
  carcassHeight: number,
  railPositions: { y: number; isDouble: boolean }[],
  thickness: number = 18
): SVGDiagram {
  const scale = 0.18;
  const width = 600;
  const height = 700;
  const padding = 60;

  const scaledWidth = carcassWidth * scale;
  const scaledHeight = carcassHeight * scale;

  const startX = (width - scaledWidth) / 2;
  const startY = padding;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

  svg += `<rect width="${width}" height="${height}" fill="#f8f9fa"/>`;
  svg += `<text x="20" y="30" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#1f2937">Hanging Rail Installation</text>`;

  // Carcass outline
  svg += `<rect x="${startX}" y="${startY}" width="${scaledWidth}" height="${scaledHeight}" fill="none" stroke="#1f2937" stroke-width="3"/>`;

  // Rails
  railPositions.forEach((rail, index) => {
    const railY = startY + scaledHeight - (rail.y * scale);

    if (rail.isDouble) {
      // Double rail - two rails
      const upperRailY = railY - (200 * scale);

      // Upper rail
      svg += `<line x1="${startX + 20}" y1="${upperRailY}" x2="${startX + scaledWidth - 20}" y2="${upperRailY}" stroke="#9ca3af" stroke-width="6" stroke-linecap="round"/>`;
      svg += `<ellipse cx="${startX + scaledWidth / 2}" cy="${upperRailY}" rx="60" ry="4" fill="#6b7280" opacity="0.5"/>`;

      // Lower rail
      svg += `<line x1="${startX + 20}" y1="${railY}" x2="${startX + scaledWidth - 20}" y2="${railY}" stroke="#9ca3af" stroke-width="6" stroke-linecap="round"/>`;
      svg += `<ellipse cx="${startX + scaledWidth / 2}" cy="${railY}" rx="60" ry="4" fill="#6b7280" opacity="0.5"/>`;

      // Brackets (3 per rail = 6 total)
      [startX + 30, startX + scaledWidth / 2, startX + scaledWidth - 30].forEach(x => {
        // Upper brackets
        svg += `<rect x="${x - 4}" y="${upperRailY - 8}" width="8" height="16" fill="#374151" rx="2"/>`;
        // Lower brackets
        svg += `<rect x="${x - 4}" y="${railY - 8}" width="8" height="16" fill="#374151" rx="2"/>`;
      });

      svg += `<text x="${startX + scaledWidth + 15}" y="${railY - 100}" font-family="Arial, sans-serif" font-size="10" fill="#374151">Double Rail ${index + 1}</text>`;
    } else {
      // Single rail
      svg += `<line x1="${startX + 20}" y1="${railY}" x2="${startX + scaledWidth - 20}" y2="${railY}" stroke="#9ca3af" stroke-width="6" stroke-linecap="round"/>`;
      svg += `<ellipse cx="${startX + scaledWidth / 2}" cy="${railY}" rx="60" ry="4" fill="#6b7280" opacity="0.5"/>`;

      // Brackets (3 per rail)
      [startX + 30, startX + scaledWidth / 2, startX + scaledWidth - 30].forEach(x => {
        svg += `<rect x="${x - 4}" y="${railY - 8}" width="8" height="16" fill="#374151" rx="2"/>`;
      });

      svg += `<text x="${startX + scaledWidth + 15}" y="${railY + 4}" font-family="Arial, sans-serif" font-size="10" fill="#374151">Rail ${index + 1}</text>`;
    }
  });

  // Bracket detail
  const detailX = 50;
  const detailY = height - 160;

  svg += `<rect x="${detailX}" y="${detailY}" width="220" height="130" fill="white" stroke="#3b82f6" stroke-width="2" rx="8"/>`;
  svg += `<text x="${detailX + 10}" y="${detailY + 20}" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#1f2937">Rail Bracket Detail</text>`;

  // Side panel
  svg += `<rect x="${detailX + 30}" y="${detailY + 35}" width="20" height="60" fill="#8b4513"/>`;

  // Bracket
  svg += `<rect x="${detailX + 45}" y="${detailY + 55}" width="12" height="20" fill="#374151" rx="2"/>`;

  // Rail
  svg += `<line x1="${detailX + 55}" y1="${detailY + 65}" x2="${detailX + 120}" y2="${detailY + 65}" stroke="#9ca3af" stroke-width="5" stroke-linecap="round"/>`;

  // Screws
  svg += `<circle cx="${detailX + 51}" cy="${detailY + 60}" r="2" fill="#dc2626"/>`;
  svg += `<circle cx="${detailX + 51}" cy="${detailY + 70}" r="2" fill="#dc2626"/>`;

  svg += `<text x="${detailX + 10}" y="${detailY + 110}" font-family="Arial, sans-serif" font-size="9" fill="#6b7280">3 brackets per rail (left, center, right)</text>`;

  svg += `</svg>`;

  return {
    type: 'rail-installation',
    width,
    height,
    svg,
    title: 'Hanging Rail Installation',
    description: `Install ${railPositions.length} hanging rail${railPositions.length > 1 ? 's' : ''}`,
  };
}

/**
 * Generate front view diagram showing all components
 */
export function generateFrontViewDiagram(
  components: DraggableComponent[],
  carcassWidth: number,
  carcassHeight: number,
  carcassDepth: number
): SVGDiagram {
  const scale = 0.2;
  const width = 800;
  const height = 900;
  const padding = 80;

  const scaledWidth = carcassWidth * scale;
  const scaledHeight = carcassHeight * scale;

  const startX = (width - scaledWidth) / 2;
  const startY = padding;

  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">`;

  svg += `<rect width="${width}" height="${height}" fill="#f8f9fa"/>`;
  svg += `<text x="20" y="30" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#1f2937">Wardrobe Front View</text>`;
  svg += `<text x="20" y="50" font-family="Arial, sans-serif" font-size="12" fill="#6b7280">${carcassWidth}mm W × ${carcassHeight}mm H × ${carcassDepth}mm D</text>`;

  // Carcass outline
  svg += `<rect x="${startX}" y="${startY}" width="${scaledWidth}" height="${scaledHeight}" fill="#fef3c7" stroke="#1f2937" stroke-width="4"/>`;

  // Components
  components.forEach((component, index) => {
    const compX = startX + (component.bounds.x * scale);
    const compY = startY + scaledHeight - ((component.bounds.y + component.bounds.height) * scale);
    const compWidth = component.bounds.width * scale;
    const compHeight = component.bounds.height * scale;

    switch (component.type) {
      case 'shelf': {
        const shelfCount = component.properties.shelfCount || 1;
        const shelfHeight = compHeight / shelfCount;

        for (let i = 0; i < shelfCount; i++) {
          const shelfY = compY + (i * shelfHeight);
          svg += `<rect x="${compX}" y="${shelfY}" width="${compWidth}" height="3" fill="#cd853f" stroke="#654321" stroke-width="1"/>`;
        }

        svg += `<text x="${compX + compWidth / 2}" y="${compY + compHeight / 2}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280" text-anchor="middle">Shelves</text>`;
        break;
      }

      case 'rail':
      case 'double_rail': {
        const railCount = component.type === 'double_rail' ? 2 : 1;
        const railSpacing = compHeight / (railCount + 1);

        for (let i = 0; i < railCount; i++) {
          const railY = compY + ((i + 1) * railSpacing);
          svg += `<line x1="${compX + 10}" y1="${railY}" x2="${compX + compWidth - 10}" y2="${railY}" stroke="#9ca3af" stroke-width="4" stroke-linecap="round"/>`;
        }

        svg += `<text x="${compX + compWidth / 2}" y="${compY + compHeight / 2}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280" text-anchor="middle">${component.type === 'double_rail' ? 'Double ' : ''}Rail</text>`;
        break;
      }

      case 'drawer': {
        const drawerCount = component.properties.drawers || 1;
        const drawerHeight = compHeight / drawerCount;

        for (let i = 0; i < drawerCount; i++) {
          const drawerY = compY + (i * drawerHeight);
          svg += `<rect x="${compX}" y="${drawerY}" width="${compWidth}" height="${drawerHeight - 2}" fill="#ddd6fe" stroke="#7c3aed" stroke-width="2"/>`;
          svg += `<rect x="${compX + compWidth / 2 - 15}" y="${drawerY + drawerHeight / 2 - 3}" width="30" height="6" fill="#374151" rx="3"/>`;
        }

        svg += `<text x="${compX + compWidth / 2}" y="${compY - 8}" font-family="Arial, sans-serif" font-size="10" fill="#6b7280" text-anchor="middle">Drawers</text>`;
        break;
      }
    }
  });

  // Dimension annotations
  svg += `<line x1="${startX}" y1="${startY + scaledHeight + 20}" x2="${startX + scaledWidth}" y2="${startY + scaledHeight + 20}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<text x="${startX + scaledWidth / 2}" y="${startY + scaledHeight + 18}" font-family="Arial, sans-serif" font-size="11" fill="#3b82f6" text-anchor="middle">${carcassWidth}mm</text>`;

  svg += `<line x1="${startX - 20}" y1="${startY}" x2="${startX - 20}" y2="${startY + scaledHeight}" stroke="#3b82f6" stroke-width="1"/>`;
  svg += `<text x="${startX - 25}" y="${startY + scaledHeight / 2}" font-family="Arial, sans-serif" font-size="11" fill="#3b82f6" text-anchor="middle" transform="rotate(-90 ${startX - 25} ${startY + scaledHeight / 2})">${carcassHeight}mm</text>`;

  svg += `</svg>`;

  return {
    type: 'front-view',
    width,
    height,
    svg,
    title: 'Wardrobe Front View',
    description: 'Complete wardrobe layout with all components',
  };
}

/**
 * Generate diagram based on type
 */
export function generateDiagram(
  type: DiagramType,
  components: DraggableComponent[],
  carcassWidth: number,
  carcassHeight: number,
  carcassDepth: number
): SVGDiagram | null {
  switch (type) {
    case 'carcass-base':
      return generateCarcassBaseDiagram(carcassWidth, carcassHeight, carcassDepth);

    case 'shelf-installation': {
      const shelfComponents = components.filter(c => c.type === 'shelf');
      const positions: number[] = [];
      shelfComponents.forEach(comp => {
        const shelfCount = comp.properties.shelfCount || 1;
        const shelfHeight = comp.bounds.height / shelfCount;
        for (let i = 0; i < shelfCount; i++) {
          positions.push(comp.bounds.y + (i * shelfHeight));
        }
      });
      return generateShelfInstallationDiagram(carcassWidth, carcassHeight, positions);
    }

    case 'rail-installation': {
      const railComponents = components.filter(c => c.type === 'rail' || c.type === 'double_rail');
      const positions = railComponents.map(c => ({
        y: c.bounds.y,
        isDouble: c.type === 'double_rail',
      }));
      return generateRailInstallationDiagram(carcassWidth, carcassHeight, positions);
    }

    case 'front-view':
      return generateFrontViewDiagram(components, carcassWidth, carcassHeight, carcassDepth);

    default:
      return null;
  }
}
