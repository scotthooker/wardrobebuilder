import { CutList } from './cutListGenerator';
import { DraggableComponent } from '../components/builder/dragdrop/DragDropContext';

// Hardware item with pricing
export interface HardwareItem {
  name: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalCost: number;
  sku?: string;
  notes?: string;
}

// Complete hardware summary
export interface HardwareSummary {
  items: HardwareItem[];
  totalCost: number;
  categories: {
    shelving: HardwareItem[];
    drawers: HardwareItem[];
    rails: HardwareItem[];
    fasteners: HardwareItem[];
    finishing: HardwareItem[];
  };
}

// Hardware pricing database (can be replaced with API)
export interface HardwarePricing {
  shelfPin: number;
  drawerSlide: number;
  railBracket: number;
  handle: number;
  confirmotScrew: number;
  woodScrew: number;
  backPanelNail: number;
  edgeBanding: number; // per meter
}

const DEFAULT_HARDWARE_PRICING: HardwarePricing = {
  shelfPin: 0.15, // £0.15 per pin
  drawerSlide: 12.50, // £12.50 per pair of slides
  railBracket: 3.20, // £3.20 per bracket
  handle: 2.80, // £2.80 per handle
  confirmotScrew: 0.08, // £0.08 per screw (confirmat/euro screw)
  woodScrew: 0.02, // £0.02 per screw
  backPanelNail: 0.01, // £0.01 per brad nail
  edgeBanding: 2.50, // £2.50 per linear meter
};

/**
 * Calculate hardware requirements from components and cut list
 * @param components Array of placed components
 * @param cutList Generated cut list with panels
 * @param pricing Optional hardware pricing override
 * @returns Complete hardware summary with costs
 */
export function calculateHardware(
  components: DraggableComponent[],
  cutList: CutList,
  pricing: HardwarePricing = DEFAULT_HARDWARE_PRICING
): HardwareSummary {
  const items: HardwareItem[] = [];
  const categories = {
    shelving: [] as HardwareItem[],
    drawers: [] as HardwareItem[],
    rails: [] as HardwareItem[],
    fasteners: [] as HardwareItem[],
    finishing: [] as HardwareItem[],
  };

  // Count components by type
  const shelfComponents = components.filter(c => c.type === 'shelf');
  const drawerComponents = components.filter(c => c.type === 'drawer');
  const railComponents = components.filter(c => c.type === 'rail' || c.type === 'double_rail');

  // Calculate total shelf count
  const totalShelves = shelfComponents.reduce((sum, c) => sum + (c.properties.shelfCount || 1), 0);

  // Calculate total drawer count
  const totalDrawers = drawerComponents.reduce((sum, c) => sum + (c.properties.drawers || 1), 0);

  // ===== SHELVING HARDWARE =====
  if (totalShelves > 0) {
    // Shelf pins: 4 per shelf (adjustable shelf system)
    const shelfPins = totalShelves * 4;
    const shelfPinItem: HardwareItem = {
      name: 'Shelf Pins (5mm)',
      quantity: shelfPins,
      unit: 'pieces',
      unitPrice: pricing.shelfPin,
      totalCost: shelfPins * pricing.shelfPin,
      sku: 'SP-5MM',
      notes: '4 pins per adjustable shelf',
    };
    items.push(shelfPinItem);
    categories.shelving.push(shelfPinItem);
  }

  // ===== DRAWER HARDWARE =====
  if (totalDrawers > 0) {
    // Drawer slides: 1 pair per drawer (soft-close undermount)
    const drawerSlides = totalDrawers;
    const drawerSlideItem: HardwareItem = {
      name: 'Drawer Slides (Soft-Close)',
      quantity: drawerSlides,
      unit: 'pairs',
      unitPrice: pricing.drawerSlide,
      totalCost: drawerSlides * pricing.drawerSlide,
      sku: 'DS-SC-500',
      notes: 'Undermount soft-close, 500mm length',
    };
    items.push(drawerSlideItem);
    categories.drawers.push(drawerSlideItem);

    // Drawer handles: 1 per drawer
    const drawerHandles = totalDrawers;
    const drawerHandleItem: HardwareItem = {
      name: 'Drawer Handles',
      quantity: drawerHandles,
      unit: 'pieces',
      unitPrice: pricing.handle,
      totalCost: drawerHandles * pricing.handle,
      sku: 'DH-128',
      notes: '128mm center-to-center',
    };
    items.push(drawerHandleItem);
    categories.drawers.push(drawerHandleItem);
  }

  // ===== RAIL HARDWARE =====
  if (railComponents.length > 0) {
    // Count rails (double rail counts as 2)
    const totalRails = railComponents.reduce((sum, c) => {
      return sum + (c.type === 'double_rail' ? 2 : 1);
    }, 0);

    // Rail brackets: 3 per rail (left, center, right for support)
    const railBrackets = totalRails * 3;
    const railBracketItem: HardwareItem = {
      name: 'Hanging Rail Brackets',
      quantity: railBrackets,
      unit: 'pieces',
      unitPrice: pricing.railBracket,
      totalCost: railBrackets * pricing.railBracket,
      sku: 'RB-OVAL',
      notes: '3 brackets per rail (oval chrome)',
    };
    items.push(railBracketItem);
    categories.rails.push(railBracketItem);

    // Hanging rails: 1 per component rail
    const hangingRails = totalRails;
    const hangingRailItem: HardwareItem = {
      name: 'Hanging Rails (Chrome)',
      quantity: hangingRails,
      unit: 'pieces',
      unitPrice: 8.50, // £8.50 per 800mm rail
      totalCost: hangingRails * 8.50,
      sku: 'HR-800',
      notes: '800mm chrome oval rail',
    };
    items.push(hangingRailItem);
    categories.rails.push(hangingRailItem);
  }

  // ===== FASTENERS =====
  // Confirmat screws for panel joints
  const totalPanels = cutList.totalPanels;
  // Estimate: 4 screws per panel joint (conservative)
  const confirmotScrews = Math.ceil(totalPanels * 4);
  const confirmotItem: HardwareItem = {
    name: 'Confirmat Screws (7×50mm)',
    quantity: confirmotScrews,
    unit: 'pieces',
    unitPrice: pricing.confirmotScrew,
    totalCost: confirmotScrews * pricing.confirmotScrew,
    sku: 'CS-7X50',
    notes: 'Euro screws for panel joints',
  };
  items.push(confirmotItem);
  categories.fasteners.push(confirmotItem);

  // Wood screws for general assembly
  const woodScrews = Math.ceil(totalPanels * 6);
  const woodScrewItem: HardwareItem = {
    name: 'Wood Screws (4×30mm)',
    quantity: woodScrews,
    unit: 'pieces',
    unitPrice: pricing.woodScrew,
    totalCost: woodScrews * pricing.woodScrew,
    sku: 'WS-4X30',
    notes: 'General assembly screws',
  };
  items.push(woodScrewItem);
  categories.fasteners.push(woodScrewItem);

  // Brad nails for back panel
  const backPanelNails = 100; // Standard box
  const backPanelNailItem: HardwareItem = {
    name: 'Brad Nails (18ga)',
    quantity: backPanelNails,
    unit: 'pieces',
    unitPrice: pricing.backPanelNail,
    totalCost: backPanelNails * pricing.backPanelNail,
    sku: 'BN-18-25',
    notes: 'For back panel attachment',
  };
  items.push(backPanelNailItem);
  categories.fasteners.push(backPanelNailItem);

  // ===== FINISHING =====
  // Edge banding estimate (visible edges only)
  // Rough estimate: front edges of shelves + drawer fronts
  const visibleEdgesLength = (totalShelves * 800 + totalDrawers * 800) / 1000; // Convert to meters
  if (visibleEdgesLength > 0) {
    const edgeBandingMeters = Math.ceil(visibleEdgesLength * 1.2); // Add 20% waste
    const edgeBandingItem: HardwareItem = {
      name: 'Edge Banding (18mm)',
      quantity: edgeBandingMeters,
      unit: 'meters',
      unitPrice: pricing.edgeBanding,
      totalCost: edgeBandingMeters * pricing.edgeBanding,
      sku: 'EB-18-OAK',
      notes: 'Iron-on edge banding',
    };
    items.push(edgeBandingItem);
    categories.finishing.push(edgeBandingItem);
  }

  // Calculate total cost
  const totalCost = items.reduce((sum, item) => sum + item.totalCost, 0);

  return {
    items,
    totalCost,
    categories,
  };
}

/**
 * Get default hardware pricing
 */
export function getDefaultHardwarePricing(): HardwarePricing {
  return { ...DEFAULT_HARDWARE_PRICING };
}

/**
 * Calculate hardware cost per component type
 */
export function calculateHardwareCostByType(
  components: DraggableComponent[],
  pricing: HardwarePricing = DEFAULT_HARDWARE_PRICING
): Record<string, number> {
  const costs: Record<string, number> = {
    shelf: 0,
    drawer: 0,
    rail: 0,
    double_rail: 0,
  };

  components.forEach(component => {
    switch (component.type) {
      case 'shelf': {
        const shelfCount = component.properties.shelfCount || 1;
        // 4 pins per shelf
        costs.shelf += shelfCount * 4 * pricing.shelfPin;
        break;
      }
      case 'drawer': {
        const drawerCount = component.properties.drawers || 1;
        // 1 slide pair + 1 handle per drawer
        costs.drawer += drawerCount * (pricing.drawerSlide + pricing.handle);
        break;
      }
      case 'rail': {
        // 3 brackets + 1 rail
        costs.rail += 3 * pricing.railBracket + 8.50;
        break;
      }
      case 'double_rail': {
        // 2 rails × (3 brackets + 1 rail)
        costs.double_rail += 2 * (3 * pricing.railBracket + 8.50);
        break;
      }
    }
  });

  return costs;
}

/**
 * Export hardware list to CSV format
 */
export function exportHardwareToCSV(hardware: HardwareSummary): string {
  let csv = 'Category,Item,Quantity,Unit,Unit Price,Total Cost,SKU,Notes\n';

  // Add items by category
  Object.entries(hardware.categories).forEach(([category, items]) => {
    if (items.length > 0) {
      items.forEach(item => {
        csv += `"${category}","${item.name}",${item.quantity},"${item.unit}",£${item.unitPrice.toFixed(2)},£${item.totalCost.toFixed(2)},"${item.sku || ''}","${item.notes || ''}"\n`;
      });
    }
  });

  // Add total
  csv += `\n"TOTAL","","","","",£${hardware.totalCost.toFixed(2)},"",""\n`;

  return csv;
}
