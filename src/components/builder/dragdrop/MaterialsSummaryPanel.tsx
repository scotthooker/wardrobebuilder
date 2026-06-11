import React, { useMemo } from 'react';
import { useDragDropContext } from './DragDropContext';
import { generateCutList } from '@/utils/cutListGenerator';
import { calculateMaterials, getDefaultMaterialOptions } from '@/utils/materialCalculator';
import { calculateHardware } from '@/utils/hardwareCalculator';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function MaterialsSummaryPanel() {
  const { components, carcassWidth, carcassHeight, carcassDepth } = useDragDropContext();

  // Generate cut list
  const cutList = useMemo(() => {
    const defaultMaterial = {
      material: 'Moisture Resistant MDF',
      thickness: '18mm',
      thicknessNum: 18,
      sku: '3901289006312',
    };

    return generateCutList(components, carcassWidth, carcassHeight, carcassDepth, defaultMaterial);
  }, [components, carcassWidth, carcassHeight, carcassDepth]);

  // Calculate materials summary
  const materialsSummary = useMemo(() => {
    const materials = getDefaultMaterialOptions();
    return calculateMaterials(cutList, materials, true); // Include edge banding
  }, [cutList]);

  // Calculate hardware summary
  const hardwareSummary = useMemo(() => {
    return calculateHardware(components, cutList);
  }, [components, cutList]);

  // Calculate grand total
  const grandTotal = materialsSummary.materialsCost + hardwareSummary.totalCost;

  // Format currency
  const formatCurrency = (amount: number): string => {
    return `£${amount.toFixed(2)}`;
  };

  if (components.length === 0) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Materials & Hardware</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-text-tertiary py-8">
            <p>Add components to see materials summary</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="h-full overflow-y-auto">
      <CardHeader className="sticky top-0 bg-white z-10 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <CardTitle>Materials & Hardware</CardTitle>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary-600">{formatCurrency(grandTotal)}</p>
            <p className="text-xs text-text-secondary">Total cost</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Sheet Goods Section */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-primary-50 border-b border-primary-200 px-4 py-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-primary-900">Sheet Goods</h3>
              <p className="text-sm font-semibold text-primary-900">
                {formatCurrency(materialsSummary.materialsCost - materialsSummary.edgeBanding.totalCost)}
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {Object.values(materialsSummary.sheetGoods).map((sheet, index) => (
              <div key={index} className="px-4 py-3 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-text-primary">
                      {sheet.material} ({sheet.thickness}mm)
                    </p>
                    <p className="text-xs text-text-secondary mt-0.5">SKU: {sheet.sku}</p>
                    <p className="text-xs text-text-tertiary mt-1">
                      {sheet.sheetsRequired} sheets @ {formatCurrency(sheet.sheetPrice)} each
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-semibold text-text-primary">{formatCurrency(sheet.totalCost)}</p>
                    <p className="text-xs text-text-secondary">{materialsSummary.totalArea.toFixed(2)} m²</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Edge Banding */}
            {materialsSummary.edgeBanding.linearMeters > 0 && (
              <div className="px-4 py-3 bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-text-primary">Edge Banding</p>
                    <p className="text-xs text-text-tertiary mt-1">
                      {materialsSummary.edgeBanding.linearMeters}m @ {formatCurrency(materialsSummary.edgeBanding.costPerMeter)}/m
                    </p>
                  </div>
                  <div className="text-right ml-4">
                    <p className="font-semibold text-text-primary">
                      {formatCurrency(materialsSummary.edgeBanding.totalCost)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Hardware Section */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-secondary-50 border-b border-secondary-200 px-4 py-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-secondary-900">Hardware</h3>
              <p className="text-sm font-semibold text-secondary-900">
                {formatCurrency(hardwareSummary.totalCost)}
              </p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {/* Shelving Hardware */}
            {hardwareSummary.categories.shelving.length > 0 && (
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                  Shelving
                </p>
                <div className="space-y-2">
                  {hardwareSummary.categories.shelving.map((item, index) => (
                    <div key={index} className="flex items-start justify-between text-sm">
                      <div className="flex-1">
                        <p className="text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-tertiary">
                          {item.quantity} {item.unit} @ {formatCurrency(item.unitPrice)} each
                        </p>
                      </div>
                      <p className="font-medium text-text-primary ml-4">
                        {formatCurrency(item.totalCost)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Drawer Hardware */}
            {hardwareSummary.categories.drawers.length > 0 && (
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                  Drawers
                </p>
                <div className="space-y-2">
                  {hardwareSummary.categories.drawers.map((item, index) => (
                    <div key={index} className="flex items-start justify-between text-sm">
                      <div className="flex-1">
                        <p className="text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-tertiary">
                          {item.quantity} {item.unit} @ {formatCurrency(item.unitPrice)} each
                        </p>
                      </div>
                      <p className="font-medium text-text-primary ml-4">
                        {formatCurrency(item.totalCost)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Rail Hardware */}
            {hardwareSummary.categories.rails.length > 0 && (
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                  Hanging Rails
                </p>
                <div className="space-y-2">
                  {hardwareSummary.categories.rails.map((item, index) => (
                    <div key={index} className="flex items-start justify-between text-sm">
                      <div className="flex-1">
                        <p className="text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-tertiary">
                          {item.quantity} {item.unit} @ {formatCurrency(item.unitPrice)} each
                        </p>
                      </div>
                      <p className="font-medium text-text-primary ml-4">
                        {formatCurrency(item.totalCost)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Fasteners */}
            {hardwareSummary.categories.fasteners.length > 0 && (
              <div className="px-4 py-3 bg-gray-50">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                  Fasteners
                </p>
                <div className="space-y-2">
                  {hardwareSummary.categories.fasteners.map((item, index) => (
                    <div key={index} className="flex items-start justify-between text-sm">
                      <div className="flex-1">
                        <p className="text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-tertiary">
                          {item.quantity} {item.unit} @ {formatCurrency(item.unitPrice)} each
                        </p>
                      </div>
                      <p className="font-medium text-text-primary ml-4">
                        {formatCurrency(item.totalCost)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Finishing */}
            {hardwareSummary.categories.finishing.length > 0 && (
              <div className="px-4 py-3">
                <p className="text-xs font-semibold text-text-secondary uppercase tracking-wide mb-2">
                  Finishing
                </p>
                <div className="space-y-2">
                  {hardwareSummary.categories.finishing.map((item, index) => (
                    <div key={index} className="flex items-start justify-between text-sm">
                      <div className="flex-1">
                        <p className="text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-tertiary">
                          {item.quantity} {item.unit} @ {formatCurrency(item.unitPrice)} each
                        </p>
                      </div>
                      <p className="font-medium text-text-primary ml-4">
                        {formatCurrency(item.totalCost)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Grand Total Summary */}
        <div className="bg-success-50 border-2 border-success-300 rounded-lg px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-success-900">Grand Total</h3>
            <p className="text-2xl font-bold text-success-900">{formatCurrency(grandTotal)}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-success-200">
            <div>
              <p className="text-xs text-success-700">Materials</p>
              <p className="text-sm font-semibold text-success-900">
                {formatCurrency(materialsSummary.materialsCost)}
              </p>
            </div>
            <div>
              <p className="text-xs text-success-700">Hardware</p>
              <p className="text-sm font-semibold text-success-900">
                {formatCurrency(hardwareSummary.totalCost)}
              </p>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="text-xs text-text-secondary bg-gray-50 rounded-lg px-4 py-3">
          <p className="font-semibold mb-1">Cost Estimates:</p>
          <ul className="space-y-1 list-disc list-inside">
            <li>Sheet goods include 10% waste factor</li>
            <li>Hardware quantities based on component counts</li>
            <li>Professional installation not included</li>
            <li>Prices subject to supplier availability</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
