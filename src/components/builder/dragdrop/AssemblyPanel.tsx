import React, { useMemo, useState } from 'react';
import { useDragDropContext } from './DragDropContext';
import { generateCutList } from '@/utils/cutListGenerator';
import { calculateHardware } from '@/utils/hardwareCalculator';
import { generateAssemblyInstructions, exportAssemblyToMarkdown, formatEstimatedTime } from '@/utils/assemblyInstructionGenerator';
import { generateDiagram } from '@/utils/diagramGenerator';
import { AssemblyStepCard } from './AssemblyStepCard';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function AssemblyPanel() {
  const { components, carcassWidth, carcassHeight, carcassDepth } = useDragDropContext();
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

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

  // Calculate hardware
  const hardwareSummary = useMemo(() => {
    return calculateHardware(components, cutList);
  }, [components, cutList]);

  // Generate assembly instructions
  const assemblyGuide = useMemo(() => {
    return generateAssemblyInstructions(
      components,
      cutList,
      hardwareSummary,
      carcassWidth,
      carcassHeight,
      carcassDepth
    );
  }, [components, cutList, hardwareSummary, carcassWidth, carcassHeight, carcassDepth]);

  // Toggle step completion
  const handleToggleStep = (stepNumber: number, completed: boolean) => {
    const newCompleted = new Set(completedSteps);
    if (completed) {
      newCompleted.add(stepNumber);
    } else {
      newCompleted.delete(stepNumber);
    }
    setCompletedSteps(newCompleted);

    // Save to localStorage
    localStorage.setItem('assemblyProgress', JSON.stringify(Array.from(newCompleted)));
  };

  // Export to Markdown
  const handleExportMarkdown = () => {
    const markdown = exportAssemblyToMarkdown(assemblyGuide, 'Wardrobe Build');
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `wardrobe-assembly-${Date.now()}.md`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Calculate progress
  const progressPercent = assemblyGuide.steps.length > 0
    ? Math.round((completedSteps.size / assemblyGuide.steps.length) * 100)
    : 0;

  const difficultyColors = {
    easy: 'success' as const,
    moderate: 'warning' as const,
    advanced: 'danger' as const,
  };

  if (components.length === 0) {
    return (
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Assembly Instructions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center text-text-tertiary py-8">
            <p>Add components to generate assembly instructions</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="h-full overflow-y-auto">
      <CardHeader className="sticky top-0 bg-white z-10 border-b border-gray-200">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <CardTitle>Assembly Instructions</CardTitle>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant={difficultyColors[assemblyGuide.overallDifficulty]} size="sm">
                {assemblyGuide.overallDifficulty.charAt(0).toUpperCase() + assemblyGuide.overallDifficulty.slice(1)}
              </Badge>
              <Badge variant="default" size="sm">
                {assemblyGuide.steps.length} steps
              </Badge>
              <Badge variant="default" size="sm">
                {formatEstimatedTime(assemblyGuide.totalEstimatedTime)}
              </Badge>
            </div>
          </div>
          <Button variant="primary" size="sm" onClick={handleExportMarkdown}>
            Export Markdown
          </Button>
        </div>

        {/* Progress bar */}
        {completedSteps.size > 0 && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-primary">
                Progress: {completedSteps.size} of {assemblyGuide.steps.length} steps
              </span>
              <span className="text-sm font-medium text-primary-600">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Project summary */}
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <h3 className="font-semibold text-primary-900 mb-3">Project Summary</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-primary-700">Dimensions</p>
              <p className="font-semibold text-primary-900">
                {assemblyGuide.projectSummary.dimensions.width} × {assemblyGuide.projectSummary.dimensions.height} × {assemblyGuide.projectSummary.dimensions.depth}mm
              </p>
            </div>
            <div>
              <p className="text-primary-700">Total Panels</p>
              <p className="font-semibold text-primary-900">
                {assemblyGuide.projectSummary.totalPanels}
              </p>
            </div>
            <div>
              <p className="text-primary-700">Components</p>
              <p className="font-semibold text-primary-900">
                {assemblyGuide.projectSummary.componentTypes.shelves} shelves,{' '}
                {assemblyGuide.projectSummary.componentTypes.rails} rails,{' '}
                {assemblyGuide.projectSummary.componentTypes.drawers} drawers
              </p>
            </div>
            <div>
              <p className="text-primary-700">Build Time</p>
              <p className="font-semibold text-primary-900">
                {formatEstimatedTime(assemblyGuide.totalEstimatedTime)}
              </p>
            </div>
          </div>
        </div>

        {/* Required tools */}
        <div className="border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-text-primary mb-3 flex items-center gap-2">
            🔧 Required Tools
          </h3>
          <div className="flex flex-wrap gap-2">
            {assemblyGuide.requiredTools.map((tool, index) => (
              <Badge key={index} variant="default" size="sm">
                {tool}
              </Badge>
            ))}
          </div>
        </div>

        {/* Safety notes */}
        <div className="bg-danger-50 border border-danger-200 rounded-lg p-4">
          <h3 className="font-semibold text-danger-900 mb-3 flex items-center gap-2">
            ⚠️ Safety Notes
          </h3>
          <ul className="space-y-2">
            {assemblyGuide.safetyNotes.slice(0, 5).map((note, index) => (
              <li key={index} className="text-sm text-danger-800">
                • {note}
              </li>
            ))}
          </ul>
          {assemblyGuide.safetyNotes.length > 5 && (
            <p className="text-xs text-danger-700 mt-2">
              + {assemblyGuide.safetyNotes.length - 5} more safety notes (see exported guide)
            </p>
          )}
        </div>

        {/* Assembly steps */}
        <div className="space-y-4">
          <h3 className="font-semibold text-text-primary text-lg">Build Steps</h3>
          {assemblyGuide.steps.map((step) => {
            // Generate diagram for this step if it has a diagram type
            const diagram = step.diagramType
              ? generateDiagram(step.diagramType, components, carcassWidth, carcassHeight, carcassDepth)
              : null;

            return (
              <AssemblyStepCard
                key={step.stepNumber}
                step={step}
                diagram={diagram}
                isCompleted={completedSteps.has(step.stepNumber)}
                onToggleComplete={handleToggleStep}
                showCheckbox
              />
            );
          })}
        </div>

        {/* Completion message */}
        {completedSteps.size === assemblyGuide.steps.length && assemblyGuide.steps.length > 0 && (
          <div className="bg-success-50 border-2 border-success-300 rounded-lg p-6 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="text-xl font-bold text-success-900 mb-2">
              Congratulations!
            </h3>
            <p className="text-success-800">
              You've completed all {assemblyGuide.steps.length} assembly steps. Your wardrobe is ready!
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
