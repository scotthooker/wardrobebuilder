import React, { useMemo } from 'react';
import { useDragDropContext } from './DragDropContext';
import { generateCutList, exportCutListToCSV, CutList, Panel } from '@/utils/cutListGenerator';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function CutListPanel() {
  const { components, carcassWidth, carcassHeight, carcassDepth } = useDragDropContext();

  // Generate cut list from current components
  const cutList = useMemo<CutList>(() => {
    const defaultMaterial = {
      material: 'Moisture Resistant MDF',
      thickness: '18mm',
      thicknessNum: 18,
      sku: '3901289006312',
    };

    return generateCutList(components, carcassWidth, carcassHeight, carcassDepth, defaultMaterial);
  }, [components, carcassWidth, carcassHeight, carcassDepth]);

  // Export to CSV
  const handleExportCSV = () => {
    const csv = exportCutListToCSV(cutList);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `wardrobe-cutlist-${Date.now()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Format area for display
  const formatArea = (areaMm2: number): string => {
    const areaM2 = areaMm2 / 1000000;
    return `${areaM2.toFixed(2)} m²`;
  };

  if (components.length === 0) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Cut List</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-text-tertiary py-8">
            <p>Add components to generate cut list</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Cut List</CardTitle>
          <p className="text-sm text-text-secondary mt-1">
            {cutList.totalPanels} panels • {formatArea(cutList.totalArea)} total
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={handleExportCSV}>
          Export CSV
        </Button>
      </CardHeader>

      <CardContent>
        <div className="space-y-6">
          {Object.entries(cutList.materials).map(([materialKey, materialGroup]) => (
            <div key={materialKey} className="border border-gray-200 rounded-lg overflow-hidden">
              {/* Material header */}
              <div className="bg-gray-50 border-b border-gray-200 px-4 py-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-text-primary">
                      {materialGroup.material} ({materialGroup.thickness}mm)
                    </h3>
                    {materialGroup.sku && (
                      <p className="text-xs text-text-secondary mt-0.5">SKU: {materialGroup.sku}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-text-primary">
                      {materialGroup.sheetsRequired} sheet{materialGroup.sheetsRequired !== 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-text-secondary">{formatArea(materialGroup.totalArea)}</p>
                  </div>
                </div>
              </div>

              {/* Panels table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-100 border-b border-gray-200">
                      <th className="px-4 py-2 text-left text-xs font-semibold text-text-primary">
                        Panel
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-semibold text-text-primary">
                        Type
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-text-primary">
                        Width
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-text-primary">
                        Height
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-text-primary">
                        Qty
                      </th>
                      <th className="px-4 py-2 text-right text-xs font-semibold text-text-primary">
                        Area
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {materialGroup.panels
                      .sort((a, b) => {
                        // Sort by panel type, then by width (largest first)
                        const typeOrder: Record<string, number> = {
                          side: 1,
                          top: 2,
                          bottom: 3,
                          back: 4,
                          shelf: 5,
                          divider: 6,
                          'drawer-front': 7,
                          'drawer-side': 8,
                          'drawer-bottom': 9,
                        };
                        const typeCompare =
                          (typeOrder[a.panelType] || 99) - (typeOrder[b.panelType] || 99);
                        if (typeCompare !== 0) return typeCompare;
                        return b.width - a.width; // Descending width
                      })
                      .map((panel, index) => {
                        const panelArea = panel.width * panel.height * panel.quantity;
                        return (
                          <tr
                            key={panel.id}
                            className={`border-b border-gray-100 ${
                              index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                            }`}
                          >
                            <td className="px-4 py-2 text-sm text-text-primary">{panel.label}</td>
                            <td className="px-4 py-2 text-xs text-text-secondary capitalize">
                              {panel.panelType.replace('-', ' ')}
                            </td>
                            <td className="px-4 py-2 text-sm text-right font-mono text-text-primary">
                              {panel.width}mm
                            </td>
                            <td className="px-4 py-2 text-sm text-right font-mono text-text-primary">
                              {panel.height}mm
                            </td>
                            <td className="px-4 py-2 text-sm text-right font-semibold text-text-primary">
                              {panel.quantity}
                            </td>
                            <td className="px-4 py-2 text-xs text-right text-text-secondary">
                              {(panelArea / 1000000).toFixed(3)} m²
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}

          {/* Summary */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg px-4 py-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-primary-900">Summary</h3>
                <p className="text-sm text-primary-700 mt-0.5">
                  Total {cutList.totalPanels} panels across{' '}
                  {Object.keys(cutList.materials).length} material types
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary-900">{formatArea(cutList.totalArea)}</p>
                <p className="text-xs text-primary-700">Total material area</p>
              </div>
            </div>

            {/* Material sheets breakdown */}
            <div className="mt-3 pt-3 border-t border-primary-200">
              <p className="text-xs font-semibold text-primary-900 mb-2">Sheets Required:</p>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(cutList.materials).map((materialGroup, index) => (
                  <div key={index} className="text-xs text-primary-700">
                    • {materialGroup.material} ({materialGroup.thickness}mm):{' '}
                    <span className="font-semibold">{materialGroup.sheetsRequired}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Standard sheet info */}
          <div className="text-xs text-text-secondary bg-gray-50 rounded-lg px-4 py-3">
            <p className="font-semibold mb-1">Note:</p>
            <p>
              Calculations based on standard sheet size: 2400mm × 1200mm (8' × 4'). Actual
              quantities may vary based on cutting optimization and material waste. Always add 10-15%
              extra for mistakes and waste.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
