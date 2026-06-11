import { MaterialsSummary } from './materialCalculator';
import { HardwareSummary } from './hardwareCalculator';
import { CutList } from './cutListGenerator';

// Shopping list item (unified format for materials + hardware)
export interface ShoppingListItem {
  id: string;
  category: 'sheet-goods' | 'hardware-shelving' | 'hardware-drawers' | 'hardware-rails' | 'hardware-fasteners' | 'hardware-finishing';
  name: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalCost: number;
  sku?: string;
  supplier?: string;
  notes?: string;
  priority: 'essential' | 'recommended' | 'optional';
}

// Complete shopping list with metadata
export interface ShoppingList {
  items: ShoppingListItem[];
  summary: {
    totalItems: number;
    totalCost: number;
    materialsCost: number;
    hardwareCost: number;
    categories: {
      [key: string]: {
        itemCount: number;
        totalCost: number;
      };
    };
  };
  metadata: {
    generatedDate: string;
    projectName: string;
    dimensions: {
      width: number;
      height: number;
      depth: number;
    };
  };
}

/**
 * Generate complete shopping list from materials and hardware summaries
 * @param materialsSummary Materials summary with sheet goods
 * @param hardwareSummary Hardware summary with all hardware items
 * @param cutList Original cut list for reference
 * @param projectName Optional project name
 * @returns Complete shopping list with all items
 */
export function generateShoppingList(
  materialsSummary: MaterialsSummary,
  hardwareSummary: HardwareSummary,
  cutList: CutList,
  projectName: string = 'Wardrobe Build'
): ShoppingList {
  const items: ShoppingListItem[] = [];
  let itemCounter = 0;

  // ===== SHEET GOODS =====
  Object.values(materialsSummary.sheetGoods).forEach(sheet => {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'sheet-goods',
      name: `${sheet.material} (${sheet.thickness}mm)`,
      description: `Standard sheet 2400×1200mm`,
      quantity: sheet.sheetsRequired,
      unit: 'sheets',
      unitPrice: sheet.sheetPrice,
      totalCost: sheet.totalCost,
      sku: sheet.sku,
      supplier: 'Timber/Sheet Goods Supplier',
      notes: `Includes 10% waste factor. Total area: ${(sheet.area / 1000000).toFixed(2)} m²`,
      priority: 'essential',
    });
  });

  // Edge banding
  if (materialsSummary.edgeBanding.linearMeters > 0) {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'sheet-goods',
      name: 'Edge Banding',
      description: 'Iron-on edge banding tape',
      quantity: materialsSummary.edgeBanding.linearMeters,
      unit: 'meters',
      unitPrice: materialsSummary.edgeBanding.costPerMeter,
      totalCost: materialsSummary.edgeBanding.totalCost,
      supplier: 'Timber/Sheet Goods Supplier',
      notes: 'For visible panel edges',
      priority: 'recommended',
    });
  }

  // ===== HARDWARE =====

  // Shelving hardware
  hardwareSummary.categories.shelving.forEach(item => {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'hardware-shelving',
      name: item.name,
      description: item.notes || '',
      quantity: item.quantity,
      unit: item.unit,
      unitPrice: item.unitPrice,
      totalCost: item.totalCost,
      sku: item.sku,
      supplier: 'Hardware Supplier',
      priority: 'essential',
    });
  });

  // Drawer hardware
  hardwareSummary.categories.drawers.forEach(item => {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'hardware-drawers',
      name: item.name,
      description: item.notes || '',
      quantity: item.quantity,
      unit: item.unit,
      unitPrice: item.unitPrice,
      totalCost: item.totalCost,
      sku: item.sku,
      supplier: 'Hardware Supplier',
      priority: 'essential',
    });
  });

  // Rail hardware
  hardwareSummary.categories.rails.forEach(item => {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'hardware-rails',
      name: item.name,
      description: item.notes || '',
      quantity: item.quantity,
      unit: item.unit,
      unitPrice: item.unitPrice,
      totalCost: item.totalCost,
      sku: item.sku,
      supplier: 'Hardware Supplier',
      priority: 'essential',
    });
  });

  // Fasteners
  hardwareSummary.categories.fasteners.forEach(item => {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'hardware-fasteners',
      name: item.name,
      description: item.notes || '',
      quantity: item.quantity,
      unit: item.unit,
      unitPrice: item.unitPrice,
      totalCost: item.totalCost,
      sku: item.sku,
      supplier: 'Hardware Supplier',
      priority: 'essential',
    });
  });

  // Finishing
  hardwareSummary.categories.finishing.forEach(item => {
    items.push({
      id: `item-${itemCounter++}`,
      category: 'hardware-finishing',
      name: item.name,
      description: item.notes || '',
      quantity: item.quantity,
      unit: item.unit,
      unitPrice: item.unitPrice,
      totalCost: item.totalCost,
      sku: item.sku,
      supplier: 'Hardware Supplier',
      priority: 'recommended',
    });
  });

  // Calculate summary statistics
  const categories: { [key: string]: { itemCount: number; totalCost: number } } = {};
  items.forEach(item => {
    if (!categories[item.category]) {
      categories[item.category] = { itemCount: 0, totalCost: 0 };
    }
    categories[item.category].itemCount++;
    categories[item.category].totalCost += item.totalCost;
  });

  // Infer dimensions from cut list (approximate)
  const carcassDimensions = {
    width: 800, // Default
    height: 2400, // Default
    depth: 600, // Default
  };

  return {
    items,
    summary: {
      totalItems: items.length,
      totalCost: materialsSummary.materialsCost + hardwareSummary.totalCost,
      materialsCost: materialsSummary.materialsCost,
      hardwareCost: hardwareSummary.totalCost,
      categories,
    },
    metadata: {
      generatedDate: new Date().toISOString(),
      projectName,
      dimensions: carcassDimensions,
    },
  };
}

/**
 * Export shopping list to CSV format
 */
export function exportShoppingListToCSV(shoppingList: ShoppingList): string {
  let csv = 'Category,Priority,Item,Description,Quantity,Unit,Unit Price,Total Cost,SKU,Supplier,Notes\n';

  // Sort by category and priority
  const sortedItems = [...shoppingList.items].sort((a, b) => {
    // Category order
    const categoryOrder: Record<string, number> = {
      'sheet-goods': 1,
      'hardware-shelving': 2,
      'hardware-drawers': 3,
      'hardware-rails': 4,
      'hardware-fasteners': 5,
      'hardware-finishing': 6,
    };

    const catCompare = (categoryOrder[a.category] || 99) - (categoryOrder[b.category] || 99);
    if (catCompare !== 0) return catCompare;

    // Priority order (essential > recommended > optional)
    const priorityOrder: Record<string, number> = {
      essential: 1,
      recommended: 2,
      optional: 3,
    };

    return (priorityOrder[a.priority] || 99) - (priorityOrder[b.priority] || 99);
  });

  sortedItems.forEach(item => {
    const row = [
      item.category,
      item.priority,
      `"${item.name}"`,
      `"${item.description}"`,
      item.quantity,
      item.unit,
      `£${item.unitPrice.toFixed(2)}`,
      `£${item.totalCost.toFixed(2)}`,
      `"${item.sku || ''}"`,
      `"${item.supplier || ''}"`,
      `"${item.notes || ''}"`,
    ];
    csv += row.join(',') + '\n';
  });

  // Add category subtotals
  csv += '\n--- CATEGORY SUMMARY ---\n';
  csv += 'Category,Item Count,Total Cost\n';
  Object.entries(shoppingList.summary.categories).forEach(([category, stats]) => {
    csv += `"${category}",${stats.itemCount},£${stats.totalCost.toFixed(2)}\n`;
  });

  // Add grand total
  csv += `\n--- GRAND TOTAL ---\n`;
  csv += `Total Items,${shoppingList.summary.totalItems}\n`;
  csv += `Materials Cost,£${shoppingList.summary.materialsCost.toFixed(2)}\n`;
  csv += `Hardware Cost,£${shoppingList.summary.hardwareCost.toFixed(2)}\n`;
  csv += `Total Cost,£${shoppingList.summary.totalCost.toFixed(2)}\n`;

  // Add metadata
  csv += `\n--- PROJECT INFO ---\n`;
  csv += `Project Name,"${shoppingList.metadata.projectName}"\n`;
  csv += `Generated Date,${new Date(shoppingList.metadata.generatedDate).toLocaleString()}\n`;
  csv += `Dimensions,"${shoppingList.metadata.dimensions.width}×${shoppingList.metadata.dimensions.height}×${shoppingList.metadata.dimensions.depth}mm"\n`;

  return csv;
}

/**
 * Export shopping list to JSON format
 */
export function exportShoppingListToJSON(shoppingList: ShoppingList): string {
  return JSON.stringify(shoppingList, null, 2);
}

/**
 * Group shopping list items by supplier for easier ordering
 */
export function groupBySupplier(shoppingList: ShoppingList): Record<string, ShoppingListItem[]> {
  const grouped: Record<string, ShoppingListItem[]> = {};

  shoppingList.items.forEach(item => {
    const supplier = item.supplier || 'Unknown Supplier';
    if (!grouped[supplier]) {
      grouped[supplier] = [];
    }
    grouped[supplier].push(item);
  });

  return grouped;
}

/**
 * Filter shopping list by priority
 */
export function filterByPriority(
  shoppingList: ShoppingList,
  priorities: ('essential' | 'recommended' | 'optional')[]
): ShoppingListItem[] {
  return shoppingList.items.filter(item => priorities.includes(item.priority));
}

/**
 * Calculate cost for specific categories
 */
export function calculateCategoryTotal(
  shoppingList: ShoppingList,
  categories: ShoppingListItem['category'][]
): number {
  return shoppingList.items
    .filter(item => categories.includes(item.category))
    .reduce((sum, item) => sum + item.totalCost, 0);
}

/**
 * Generate printable shopping list (formatted text)
 */
export function generatePrintableList(shoppingList: ShoppingList): string {
  let output = '';
  output += '='.repeat(80) + '\n';
  output += `SHOPPING LIST: ${shoppingList.metadata.projectName}\n`;
  output += `Generated: ${new Date(shoppingList.metadata.generatedDate).toLocaleString()}\n`;
  output += `Dimensions: ${shoppingList.metadata.dimensions.width}×${shoppingList.metadata.dimensions.height}×${shoppingList.metadata.dimensions.depth}mm\n`;
  output += '='.repeat(80) + '\n\n';

  // Group by category
  const categories = {
    'Sheet Goods': ['sheet-goods'],
    'Shelving Hardware': ['hardware-shelving'],
    'Drawer Hardware': ['hardware-drawers'],
    'Rail Hardware': ['hardware-rails'],
    'Fasteners': ['hardware-fasteners'],
    'Finishing': ['hardware-finishing'],
  };

  Object.entries(categories).forEach(([categoryName, categoryKeys]) => {
    const items = shoppingList.items.filter(item =>
      categoryKeys.includes(item.category as any)
    );

    if (items.length > 0) {
      output += `\n${categoryName.toUpperCase()}\n`;
      output += '-'.repeat(80) + '\n';

      items.forEach(item => {
        output += `[ ] ${item.name}\n`;
        output += `    Qty: ${item.quantity} ${item.unit} @ £${item.unitPrice.toFixed(2)} = £${item.totalCost.toFixed(2)}\n`;
        if (item.sku) {
          output += `    SKU: ${item.sku}\n`;
        }
        if (item.description) {
          output += `    ${item.description}\n`;
        }
        output += '\n';
      });

      const categoryTotal = items.reduce((sum, item) => sum + item.totalCost, 0);
      output += `    Category Total: £${categoryTotal.toFixed(2)}\n\n`;
    }
  });

  output += '='.repeat(80) + '\n';
  output += `GRAND TOTAL: £${shoppingList.summary.totalCost.toFixed(2)}\n`;
  output += `  Materials: £${shoppingList.summary.materialsCost.toFixed(2)}\n`;
  output += `  Hardware: £${shoppingList.summary.hardwareCost.toFixed(2)}\n`;
  output += '='.repeat(80) + '\n';

  return output;
}
