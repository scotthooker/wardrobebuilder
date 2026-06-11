import React, { useState } from 'react';
import { AssemblyStep } from '@/utils/assemblyInstructionGenerator';
import { SVGDiagram } from '@/utils/diagramGenerator';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Checkbox } from '@/components/ui/Checkbox';
import { AssemblyDiagram } from './AssemblyDiagram';

interface AssemblyStepCardProps {
  step: AssemblyStep;
  diagram?: SVGDiagram | null;
  isCompleted?: boolean;
  onToggleComplete?: (stepNumber: number, completed: boolean) => void;
  showCheckbox?: boolean;
}

export function AssemblyStepCard({
  step,
  diagram,
  isCompleted = false,
  onToggleComplete,
  showCheckbox = false,
}: AssemblyStepCardProps) {
  const [expanded, setExpanded] = useState(false);

  const difficultyColors = {
    easy: 'success' as const,
    moderate: 'warning' as const,
    advanced: 'danger' as const,
  };

  const handleCheckboxChange = (checked: boolean) => {
    if (onToggleComplete) {
      onToggleComplete(step.stepNumber, checked);
    }
  };

  return (
    <Card
      variant={isCompleted ? 'default' : 'elevated'}
      className={`transition-all ${isCompleted ? 'opacity-60' : ''}`}
    >
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          {showCheckbox && (
            <div className="flex-shrink-0 mt-1">
              <Checkbox
                checked={isCompleted}
                onChange={handleCheckboxChange}
                label=""
              />
            </div>
          )}

          {/* Step number badge */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold">
              {step.stepNumber}
            </div>
          </div>

          {/* Title and metadata */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3
                className={`text-lg font-semibold text-text-primary ${
                  isCompleted ? 'line-through' : ''
                }`}
              >
                {step.title}
              </h3>
              <div className="flex items-center gap-2 flex-shrink-0">
                <Badge variant={difficultyColors[step.difficulty]} size="sm">
                  {step.difficulty}
                </Badge>
                <Badge variant="default" size="sm">
                  {step.estimatedTime} min
                </Badge>
              </div>
            </div>

            <p className="text-sm text-text-secondary mb-3">{step.description}</p>

            {/* Expand/Collapse button */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium mb-3"
            >
              {expanded ? '▼ Hide Details' : '▶ Show Details'}
            </button>

            {/* Expanded content */}
            {expanded && (
              <div className="space-y-4 border-t border-gray-200 pt-4">
                {/* Diagram */}
                {diagram && (
                  <div>
                    <AssemblyDiagram diagram={diagram} />
                  </div>
                )}

                {/* Detailed instructions */}
                {step.detailedInstructions.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-2">
                      Instructions:
                    </h4>
                    <ol className="space-y-1">
                      {step.detailedInstructions.map((instruction, index) => (
                        <li
                          key={index}
                          className={`text-sm ${
                            instruction.startsWith('  ')
                              ? 'ml-6 text-text-tertiary'
                              : 'text-text-secondary'
                          }`}
                        >
                          {instruction.startsWith('  ') ? (
                            instruction.trim()
                          ) : (
                            <>
                              <span className="font-medium text-primary-600 mr-2">
                                {index + 1}.
                              </span>
                              {instruction}
                            </>
                          )}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Tools needed */}
                {step.tools.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                      🔧 Tools Needed:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {step.tools.map((tool, index) => (
                        <Badge key={index} variant="default" size="sm">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hardware items */}
                {step.hardwareItems.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                      🔩 Hardware:
                    </h4>
                    <ul className="space-y-1">
                      {step.hardwareItems.map((item, index) => (
                        <li key={index} className="text-sm text-text-secondary">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Materials */}
                {step.materials.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                      📦 Materials:
                    </h4>
                    <ul className="space-y-1">
                      {step.materials.map((material, index) => (
                        <li key={index} className="text-sm text-text-secondary">
                          • {material}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Panels involved */}
                {step.panelsInvolved.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-2 flex items-center gap-2">
                      📐 Panels Used:
                    </h4>
                    <ul className="space-y-1">
                      {step.panelsInvolved.map((panel, index) => (
                        <li key={index} className="text-sm text-text-secondary">
                          • {panel.label} ({panel.width}×{panel.height}mm)
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tips */}
                {step.tips && step.tips.length > 0 && (
                  <div className="bg-success-50 border border-success-200 rounded-lg p-3">
                    <h4 className="text-sm font-semibold text-success-900 mb-2 flex items-center gap-2">
                      💡 Pro Tips:
                    </h4>
                    <ul className="space-y-1">
                      {step.tips.map((tip, index) => (
                        <li key={index} className="text-sm text-success-800">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Warnings */}
                {step.warnings && step.warnings.length > 0 && (
                  <div className="bg-danger-50 border border-danger-200 rounded-lg p-3">
                    <h4 className="text-sm font-semibold text-danger-900 mb-2 flex items-center gap-2">
                      ⚠️ Warnings:
                    </h4>
                    <ul className="space-y-1">
                      {step.warnings.map((warning, index) => (
                        <li key={index} className="text-sm text-danger-800">
                          • {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
