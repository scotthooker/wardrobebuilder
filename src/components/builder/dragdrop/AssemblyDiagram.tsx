import React from 'react';
import { SVGDiagram } from '@/utils/diagramGenerator';
import { Card, CardContent } from '@/components/ui/Card';

interface AssemblyDiagramProps {
  diagram: SVGDiagram | null;
  className?: string;
}

export function AssemblyDiagram({ diagram, className = '' }: AssemblyDiagramProps) {
  if (!diagram) {
    return null;
  }

  return (
    <Card variant="default" className={className}>
      <CardContent className="p-4">
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-text-primary">{diagram.title}</h4>
          <p className="text-xs text-text-secondary mt-1">{diagram.description}</p>
        </div>
        <div
          className="diagram-container bg-white rounded-lg border border-gray-200 overflow-hidden"
          dangerouslySetInnerHTML={{ __html: diagram.svg }}
        />
      </CardContent>
    </Card>
  );
}
