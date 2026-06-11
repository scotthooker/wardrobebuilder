import { Download, FileText, FileSpreadsheet, Box } from 'lucide-react';
import { useState } from 'react';
import { exportBuildsToCSV, exportBuildDetailsToCSV, exportBuildsToJSON, type Build } from '../../utils/exportCSV';
import { Button } from '../ui/Button';

type ExportFormat = 'csv' | 'csv-details' | 'json' | 'sketchup';

interface ExportButtonProps {
  builds?: Build[];
  build?: Build;
  variant?: 'default' | 'simple';
}

export function ExportButton({ builds, build, variant = 'default' }: ExportButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleExport = async (format: ExportFormat) => {
    if (build) {
      // Single build export
      if (format === 'csv-details') {
        exportBuildDetailsToCSV(build);
      } else if (format === 'json') {
        exportBuildsToJSON([build], `build-${build.id}.json`);
      } else if (format === 'sketchup') {
        // Download SketchUp Ruby script
        try {
          const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';
          const response = await fetch(`${apiUrl}/api/builds/${build.id}/export/sketchup`);

          if (!response.ok) {
            throw new Error('Failed to generate SketchUp script');
          }

          const blob = await response.blob();
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;

          // Get filename from Content-Disposition header if available
          const disposition = response.headers.get('Content-Disposition');
          const filename = disposition
            ? disposition.split('filename=')[1]?.replace(/"/g, '')
            : `${build.name.replace(/[^a-zA-Z0-9]/g, '_')}_build_${build.id}.rb`;

          a.download = filename;
          document.body.appendChild(a);
          a.click();
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);
        } catch (error) {
          console.error('Error exporting to SketchUp:', error);
          alert('Failed to export to SketchUp. Please try again.');
        }
      }
    } else if (builds) {
      // Multiple builds export
      if (format === 'csv') {
        exportBuildsToCSV(builds);
      } else if (format === 'json') {
        exportBuildsToJSON(builds);
      }
    }
    setIsOpen(false);
  };

  if (variant === 'simple') {
    return (
      <Button
        onClick={() => handleExport('csv')}
        variant="success"
        size="lg"
        leftIcon={<Download className="w-5 h-5" />}
        className="shadow-lg hover:shadow-xl"
      >
        Export CSV
      </Button>
    );
  }

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="success"
        size="lg"
        leftIcon={<Download className="w-5 h-5" />}
        className="shadow-lg hover:shadow-xl"
      >
        Export
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown Menu */}
          <div className="absolute right-0 mt-3 w-64 glass-effect rounded-xl shadow-premium border border-gray-200 z-20 overflow-hidden animate-scale-in">
            <div className="py-2">
              {builds && (
                <>
                  <button
                    onClick={() => handleExport('csv')}
                    className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-secondary-50 hover:to-secondary-100 dark:hover:from-secondary-800 dark:hover:to-secondary-700 flex items-center gap-3 text-sm transition-all group"
                  >
                    <div className="p-2 bg-secondary-100 dark:bg-secondary-800 rounded-lg group-hover:bg-secondary-200 dark:group-hover:bg-secondary-700 transition-colors">
                      <FileSpreadsheet className="w-4 h-4 text-secondary-700 dark:text-secondary-50" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-text-primary">Export to CSV</div>
                      <div className="text-xs text-text-secondary">
                        Comparison spreadsheet
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('json')}
                    className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 dark:hover:from-primary-800 dark:hover:to-primary-700 flex items-center gap-3 text-sm transition-all group"
                  >
                    <div className="p-2 bg-primary-100 dark:bg-primary-800 rounded-lg group-hover:bg-primary-200 dark:group-hover:bg-primary-700 transition-colors">
                      <FileText className="w-4 h-4 text-primary-700 dark:text-primary-50" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-text-primary">Export to JSON</div>
                      <div className="text-xs text-text-secondary">
                        Raw data format
                      </div>
                    </div>
                  </button>
                </>
              )}

              {build && (
                <>
                  <button
                    onClick={() => handleExport('sketchup')}
                    className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-blue-50 hover:to-blue-100 dark:hover:from-blue-800 dark:hover:to-blue-700 flex items-center gap-3 text-sm transition-all group"
                  >
                    <div className="p-2 bg-blue-100 dark:bg-blue-800 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-700 transition-colors">
                      <Box className="w-4 h-4 text-blue-700 dark:text-blue-50" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-text-primary">Export to SketchUp</div>
                      <div className="text-xs text-text-secondary">
                        3D model Ruby script
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('csv-details')}
                    className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-secondary-50 hover:to-secondary-100 dark:hover:from-secondary-800 dark:hover:to-secondary-700 flex items-center gap-3 text-sm transition-all group"
                  >
                    <div className="p-2 bg-secondary-100 dark:bg-secondary-800 rounded-lg group-hover:bg-secondary-200 dark:group-hover:bg-secondary-700 transition-colors">
                      <FileSpreadsheet className="w-4 h-4 text-secondary-700 dark:text-secondary-50" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-text-primary">Full Details CSV</div>
                      <div className="text-xs text-text-secondary">
                        Complete breakdown
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleExport('json')}
                    className="w-full text-left px-4 py-3 hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 dark:hover:from-primary-800 dark:hover:to-primary-700 flex items-center gap-3 text-sm transition-all group"
                  >
                    <div className="p-2 bg-primary-100 dark:bg-primary-800 rounded-lg group-hover:bg-primary-200 dark:group-hover:bg-primary-700 transition-colors">
                      <FileText className="w-4 h-4 text-primary-700 dark:text-primary-50" />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-text-primary">Export to JSON</div>
                      <div className="text-xs text-text-secondary">
                        Build configuration
                      </div>
                    </div>
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
