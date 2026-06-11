import { CutList } from './cutListGenerator';

// Standard sheet dimensions (mm)
const STANDARD_SHEET_WIDTH = 2400;
const STANDARD_SHEET_HEIGHT = 1200;
const STANDARD_SHEET_AREA = STANDARD_SHEET_WIDTH * STANDARD_SHEET_HEIGHT;

// Waste factor (10% extra for mistakes and offcuts)
const WASTE_FACTOR = 1.10;

// Material pricing data structure (from database)
export interface MaterialOption {
  material: string;
  thickness: string;
  thicknessNum: number;
  size: string;
  price: number;
  sku: string;
  pricePerSqm?: number;
}

// Sheet goods summary
export interface SheetGoodsSummary {
  material: string;
  thickness: number;
  sheetsRequired: number;
  sheetPrice: number;
  totalCost: number;
  sku: string;
  area: number; // Total area in mm²
}

// Edge banding summary
export interface EdgeBandingSummary {
  linearMeters: number;
  costPerMeter: number;
  totalCost: number;
}

// Complete materials summary
export interface MaterialsSummary {
  sheetGoods: {
    [materialKey: string]: SheetGoodsSummary;
  };
  edgeBanding: EdgeBandingSummary;
  materialsCost: number;
  totalArea: number; // Total area in m²
}

/**
 * Calculate materials summary from cut list
 * @param cutList Generated cut list with panels
 * @param materials Available materials from database
 * @param includeEdgeBanding Whether to calculate edge banding costs
 * @returns Complete materials summary with costs
 */
export function calculateMaterials(
  cutList: CutList,
  materials: MaterialOption[],
  includeEdgeBanding = false
): MaterialsSummary {
  const sheetGoods: { [materialKey: string]: SheetGoodsSummary } = {};
  let totalMaterialsCost = 0;
  let totalArea = 0;

  // Process each material type from cut list
  Object.entries(cutList.materials).forEach(([materialKey, materialGroup]) => {
    // Find matching material option from database
    const materialOption = materials.find(
      (m) =>
        m.material === materialGroup.material &&
        m.thicknessNum === materialGroup.thickness
    );

    const sheetPrice = materialOption?.price || 50; // Default if not found
    const sku = materialOption?.sku || 'UNKNOWN';

    // Apply waste factor to sheets required
    const sheetsWithWaste = Math.ceil(materialGroup.sheetsRequired * WASTE_FACTOR);

    const totalCost = sheetsWithWaste * sheetPrice;
    const area = materialGroup.totalArea;

    sheetGoods[materialKey] = {
      material: materialGroup.material,
      thickness: materialGroup.thickness,
      sheetsRequired: sheetsWithWaste,
      sheetPrice,
      totalCost,
      sku,
      area,
    };

    totalMaterialsCost += totalCost;
    totalArea += area;
  });

  // Calculate edge banding (optional finishing)
  let edgeBanding: EdgeBandingSummary = {
    linearMeters: 0,
    costPerMeter: 0,
    totalCost: 0,
  };

  if (includeEdgeBanding) {
    // Estimate edge banding: perimeter of visible edges
    // Rough estimate: 2× total panel width for visible edges
    const totalPanelCount = cutList.totalPanels;
    const avgPanelWidth = 800; // mm (rough average)
    const edgeBandingLength = (totalPanelCount * avgPanelWidth * 2) / 1000; // Convert to meters

    const costPerMeter = 2.5; // £2.50 per meter (typical)
    const edgeBandingCost = edgeBandingLength * costPerMeter;

    edgeBanding = {
      linearMeters: Math.ceil(edgeBandingLength),
      costPerMeter,
      totalCost: edgeBandingCost,
    };

    totalMaterialsCost += edgeBandingCost;
  }

  return {
    sheetGoods,
    edgeBanding,
    materialsCost: totalMaterialsCost,
    totalArea: totalArea / 1000000, // Convert mm² to m²
  };
}

/**
 * Get default material options (fallback if database not available)
 */
export function getDefaultMaterialOptions(): MaterialOption[] {
  return [
    {
      material: 'Moisture Resistant MDF',
      thickness: '18mm',
      thicknessNum: 18,
      size: '2400×1200mm',
      price: 50.80,
      sku: '3901289006312',
      pricePerSqm: 17.64,
    },
    {
      material: 'Moisture Resistant MDF',
      thickness: '15mm',
      thicknessNum: 15,
      size: '2400×1200mm',
      price: 45.50,
      sku: '3901289006313',
      pricePerSqm: 15.80,
    },
    {
      material: 'Moisture Resistant MDF',
      thickness: '12mm',
      thicknessNum: 12,
      size: '2400×1200mm',
      price: 38.20,
      sku: '3901289006314',
      pricePerSqm: 13.27,
    },
    {
      material: 'Baltic Birch Plywood',
      thickness: '18mm',
      thicknessNum: 18,
      size: '2400×1200mm',
      price: 68.50,
      sku: 'BBP18-2412',
      pricePerSqm: 23.78,
    },
    {
      material: 'Baltic Birch Plywood',
      thickness: '12mm',
      thicknessNum: 12,
      size: '2400×1200mm',
      price: 52.30,
      sku: 'BBP12-2412',
      pricePerSqm: 18.16,
    },
    {
      material: 'MDF',
      thickness: '6mm',
      thicknessNum: 6,
      size: '2400×1200mm',
      price: 22.50,
      sku: 'MDF6-2412',
      pricePerSqm: 7.81,
    },
  ];
}

/**
 * Calculate waste factor percentage
 * @param sheetsRequired Sheets before waste
 * @param wasteFactor Waste multiplier (e.g., 1.10 for 10%)
 * @returns Percentage of waste
 */
export function calculateWastePercentage(wasteFactor: number): number {
  return (wasteFactor - 1) * 100;
}

/**
 * Optimize sheet layout (future enhancement)
 * Currently uses simple area-based calculation
 * Future: Implement bin packing algorithm for better optimization
 */
export function optimizeSheetLayout(panels: any[]): number {
  // Placeholder for future optimization
  // Could implement 2D bin packing here
  // For now, return standard calculation
  const totalArea = panels.reduce((sum, p) => sum + p.width * p.height * p.quantity, 0);
  return Math.ceil(totalArea / STANDARD_SHEET_AREA);
}
