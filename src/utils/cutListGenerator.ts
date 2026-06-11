import { DraggableComponent } from '../components/builder/dragdrop/DragDropContext';

// Panel represents a single piece to be cut
export interface Panel {
  id: string;
  label: string;
  width: number; // mm
  height: number; // mm
  thickness: number; // mm
  material: string;
  materialSKU?: string;
  quantity: number;
  componentId: string; // Reference to source component
  panelType: 'side' | 'top' | 'bottom' | 'back' | 'shelf' | 'divider' | 'drawer-front' | 'drawer-side' | 'drawer-bottom';
}

// Cut list organized by material type
export interface CutList {
  materials: {
    [materialKey: string]: {
      material: string;
      thickness: number;
      sku?: string;
      panels: Panel[];
      totalArea: number; // mm²
      sheetsRequired: number; // Number of standard sheets needed
    };
  };
  totalPanels: number;
  totalArea: number;
}

// Standard sheet dimensions (2400mm × 1200mm is common)
const STANDARD_SHEET_WIDTH = 2400;
const STANDARD_SHEET_HEIGHT = 1200;
const STANDARD_SHEET_AREA = STANDARD_SHEET_WIDTH * STANDARD_SHEET_HEIGHT;

/**
 * Generate comprehensive cut list from drag-drop components
 * @param components Array of placed components
 * @param carcassWidth Overall carcass width (mm)
 * @param carcassHeight Overall carcass height (mm)
 * @param carcassDepth Overall carcass depth (mm)
 * @param defaultMaterial Default material if component doesn't specify
 * @returns Complete cut list organized by material
 */
export function generateCutList(
  components: DraggableComponent[],
  carcassWidth: number,
  carcassHeight: number,
  carcassDepth: number,
  defaultMaterial?: {
    material: string;
    thickness: string;
    thicknessNum: number;
    sku?: string;
  }
): CutList {
  const panels: Panel[] = [];
  let panelCounter = 0;

  // Sort components by Y position (top to bottom) for logical ordering
  const sortedComponents = [...components].sort((a, b) => a.bounds.y - b.bounds.y);

  sortedComponents.forEach((component, index) => {
    const material = component.properties.material || defaultMaterial;
    if (!material) {
      console.warn(`Component ${component.id} has no material specified`);
      return;
    }

    const thickness = material.thicknessNum || 18;
    const componentLabel = getComponentLabel(component, index);

    // Generate panels based on component type
    switch (component.type) {
      case 'shelf':
        panels.push(...generateShelfPanels(component, componentLabel, material, thickness, carcassWidth, carcassDepth, panelCounter));
        panelCounter += component.properties.shelfCount || 1;
        break;

      case 'rail':
      case 'double_rail':
        // Rails don't need panels (just mounting hardware)
        // But we track the section they occupy
        break;

      case 'drawer':
        panels.push(...generateDrawerPanels(component, componentLabel, material, thickness, carcassWidth, carcassDepth, panelCounter));
        panelCounter += component.properties.drawers || 1;
        break;

      case 'divider':
        panels.push(generateDividerPanel(component, componentLabel, material, thickness, carcassDepth, panelCounter++));
        break;

      default:
        break;
    }
  });

  // Always add carcass structural panels (sides, top, bottom, back)
  panels.push(...generateCarcassPanels(carcassWidth, carcassHeight, carcassDepth, defaultMaterial || {
    material: 'MDF 18mm',
    thickness: '18mm',
    thicknessNum: 18,
  }));

  // Organize by material
  const cutList: CutList = {
    materials: {},
    totalPanels: panels.length,
    totalArea: 0,
  };

  panels.forEach(panel => {
    const materialKey = `${panel.material}-${panel.thickness}mm`;

    if (!cutList.materials[materialKey]) {
      cutList.materials[materialKey] = {
        material: panel.material,
        thickness: panel.thickness,
        sku: panel.materialSKU,
        panels: [],
        totalArea: 0,
        sheetsRequired: 0,
      };
    }

    cutList.materials[materialKey].panels.push(panel);
    const panelArea = panel.width * panel.height * panel.quantity;
    cutList.materials[materialKey].totalArea += panelArea;
    cutList.totalArea += panelArea;
  });

  // Calculate sheets required for each material
  Object.values(cutList.materials).forEach(materialGroup => {
    materialGroup.sheetsRequired = Math.ceil(materialGroup.totalArea / STANDARD_SHEET_AREA);
  });

  return cutList;
}

/**
 * Generate panels for shelf component
 */
function generateShelfPanels(
  component: DraggableComponent,
  label: string,
  material: any,
  thickness: number,
  carcassWidth: number,
  carcassDepth: number,
  startIndex: number
): Panel[] {
  const panels: Panel[] = [];
  const shelfCount = component.properties.shelfCount || 1;

  // Each shelf is a horizontal panel
  // Width = carcass width - (2 × side panel thickness)
  // Depth = carcass depth - back panel thickness
  const shelfWidth = carcassWidth - (thickness * 2);
  const shelfDepth = carcassDepth - thickness;

  for (let i = 0; i < shelfCount; i++) {
    panels.push({
      id: `shelf-${component.id}-${i}`,
      label: `${label} - Shelf ${i + 1}`,
      width: shelfWidth,
      height: shelfDepth,
      thickness,
      material: material.material,
      materialSKU: material.sku,
      quantity: 1,
      componentId: component.id,
      panelType: 'shelf',
    });
  }

  return panels;
}

/**
 * Generate panels for drawer component
 */
function generateDrawerPanels(
  component: DraggableComponent,
  label: string,
  material: any,
  thickness: number,
  carcassWidth: number,
  carcassDepth: number,
  startIndex: number
): Panel[] {
  const panels: Panel[] = [];
  const drawerCount = component.properties.drawers || 1;
  const drawerHeight = Math.floor(component.bounds.height / drawerCount);

  for (let i = 0; i < drawerCount; i++) {
    const drawerLabel = `${label} - Drawer ${i + 1}`;

    // Drawer front
    panels.push({
      id: `drawer-front-${component.id}-${i}`,
      label: `${drawerLabel} Front`,
      width: carcassWidth - 4, // 2mm clearance each side
      height: drawerHeight - 2, // 1mm clearance top/bottom
      thickness,
      material: material.material,
      materialSKU: material.sku,
      quantity: 1,
      componentId: component.id,
      panelType: 'drawer-front',
    });

    // Drawer sides (left and right)
    panels.push({
      id: `drawer-side-${component.id}-${i}`,
      label: `${drawerLabel} Sides`,
      width: carcassDepth - 50, // Leave space for drawer slides
      height: drawerHeight - 50,
      thickness: 12, // Drawer sides typically thinner
      material: 'Baltic Birch Plywood',
      quantity: 2, // Left and right
      componentId: component.id,
      panelType: 'drawer-side',
    });

    // Drawer bottom
    panels.push({
      id: `drawer-bottom-${component.id}-${i}`,
      label: `${drawerLabel} Bottom`,
      width: carcassWidth - 50,
      height: carcassDepth - 50,
      thickness: 6, // Thin plywood or MDF for bottom
      material: 'MDF',
      quantity: 1,
      componentId: component.id,
      panelType: 'drawer-bottom',
    });
  }

  return panels;
}

/**
 * Generate panel for vertical divider
 */
function generateDividerPanel(
  component: DraggableComponent,
  label: string,
  material: any,
  thickness: number,
  carcassDepth: number,
  index: number
): Panel {
  return {
    id: `divider-${component.id}`,
    label: `${label} - Divider`,
    width: component.bounds.height,
    height: carcassDepth - thickness, // Account for back panel
    thickness,
    material: material.material,
    materialSKU: material.sku,
    quantity: 1,
    componentId: component.id,
    panelType: 'divider',
  };
}

/**
 * Generate structural carcass panels (sides, top, bottom, back)
 */
function generateCarcassPanels(
  width: number,
  height: number,
  depth: number,
  material: any
): Panel[] {
  const thickness = material.thicknessNum || 18;

  return [
    // Left side panel
    {
      id: 'carcass-left',
      label: 'Left Side Panel',
      width: height,
      height: depth,
      thickness,
      material: material.material,
      materialSKU: material.sku,
      quantity: 1,
      componentId: 'carcass',
      panelType: 'side',
    },
    // Right side panel
    {
      id: 'carcass-right',
      label: 'Right Side Panel',
      width: height,
      height: depth,
      thickness,
      material: material.material,
      materialSKU: material.sku,
      quantity: 1,
      componentId: 'carcass',
      panelType: 'side',
    },
    // Top panel
    {
      id: 'carcass-top',
      label: 'Top Panel',
      width: width - (thickness * 2), // Between side panels
      height: depth,
      thickness,
      material: material.material,
      materialSKU: material.sku,
      quantity: 1,
      componentId: 'carcass',
      panelType: 'top',
    },
    // Bottom panel
    {
      id: 'carcass-bottom',
      label: 'Bottom Panel',
      width: width - (thickness * 2), // Between side panels
      height: depth,
      thickness,
      material: material.material,
      materialSKU: material.sku,
      quantity: 1,
      componentId: 'carcass',
      panelType: 'bottom',
    },
    // Back panel (typically thinner)
    {
      id: 'carcass-back',
      label: 'Back Panel',
      width: width,
      height: height,
      thickness: 6, // Back panels are usually thin (6mm or 1/4")
      material: 'MDF or Hardboard',
      quantity: 1,
      componentId: 'carcass',
      panelType: 'back',
    },
  ];
}

/**
 * Get human-readable label for component
 */
function getComponentLabel(component: DraggableComponent, index: number): string {
  const typeLabels: Record<string, string> = {
    shelf: 'Shelving Unit',
    rail: 'Hanging Rail',
    double_rail: 'Double Hanging Rail',
    drawer: 'Drawer Unit',
    divider: 'Vertical Divider',
  };

  return typeLabels[component.type] || `Component ${index + 1}`;
}

/**
 * Export cut list to CSV format
 */
export function exportCutListToCSV(cutList: CutList): string {
  let csv = 'Material,Thickness,Panel Type,Label,Width (mm),Height (mm),Quantity,Area (mm²)\n';

  Object.values(cutList.materials).forEach(materialGroup => {
    materialGroup.panels
      .sort((a, b) => {
        // Sort by panel type, then by width (largest first)
        const typeOrder: Record<string, number> = {
          'side': 1,
          'top': 2,
          'bottom': 3,
          'back': 4,
          'shelf': 5,
          'divider': 6,
          'drawer-front': 7,
          'drawer-side': 8,
          'drawer-bottom': 9,
        };
        const typeCompare = (typeOrder[a.panelType] || 99) - (typeOrder[b.panelType] || 99);
        if (typeCompare !== 0) return typeCompare;
        return b.width - a.width; // Descending width
      })
      .forEach(panel => {
        const area = panel.width * panel.height * panel.quantity;
        csv += `"${panel.material}",${panel.thickness}mm,"${panel.panelType}","${panel.label}",${panel.width},${panel.height},${panel.quantity},${area}\n`;
      });

    // Add summary row for this material
    csv += `\n"${materialGroup.material} Summary",${materialGroup.thickness}mm,SUMMARY,"Total panels: ${materialGroup.panels.reduce((sum, p) => sum + p.quantity, 0)}",,,${materialGroup.totalArea},"${materialGroup.sheetsRequired} sheets required"\n\n`;
  });

  // Grand totals
  csv += `\nGrand Total,,,Total panels: ${cutList.totalPanels},,,${cutList.totalArea},"Total area (m²): ${(cutList.totalArea / 1000000).toFixed(2)}"\n`;

  return csv;
}
