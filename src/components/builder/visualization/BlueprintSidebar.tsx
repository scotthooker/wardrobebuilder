import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/Card';
import { Drawer, DrawerHeader, DrawerTitle, DrawerContent } from '../../ui/Drawer';
import { BlueprintViewer } from './BlueprintViewer';

export interface BlueprintSidebarProps {
  configuration: any; // FurnitureConfiguration
}

/**
 * Responsive blueprint sidebar wrapper
 * - Desktop (lg+): Sticky card sidebar on right (1/3 width)
 * - Mobile/Tablet: Toggle button + drawer overlay
 */
export function BlueprintSidebar({ configuration }: BlueprintSidebarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Mobile/Tablet: Toggle button (visible on sm/md screens) */}
      <div className="lg:hidden fixed bottom-6 right-6 z-20">
        <Button
          variant="primary"
          size="lg"
          onClick={() => setDrawerOpen(true)}
          className="shadow-lg"
        >
          <Eye className="w-5 h-5 mr-2" />
          View Blueprint
        </Button>
      </div>

      {/* Mobile/Tablet: Drawer overlay */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        position="right"
        size="xl"
        className="lg:hidden"
      >
        <DrawerHeader className="sticky top-0 bg-white border-b border-gray-200 px-6 py-5 z-10">
          <div className="flex items-center justify-between">
            <DrawerTitle>Live Blueprint</DrawerTitle>
            <Button variant="ghost" size="sm" onClick={() => setDrawerOpen(false)}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </DrawerHeader>

        <DrawerContent className="px-6 py-6">
          <div style={{ height: '800px' }}>
            <BlueprintViewer
              configuration={configuration}
              containerWidth={650}
              containerHeight={750}
            />
          </div>
        </DrawerContent>
      </Drawer>

      {/* Desktop: Sticky sidebar card (visible on lg+ screens) */}
      <div className="hidden lg:block">
        <Card variant="elevated" className="sticky top-20 h-[calc(100vh-120px)] overflow-hidden">
          <CardHeader className="border-b border-gray-200">
            <CardTitle className="text-lg">Live Blueprint</CardTitle>
          </CardHeader>

          <CardContent className="p-0 h-[calc(100%-60px)]">
            <BlueprintViewer
              configuration={configuration}
              containerWidth={400}
              containerHeight={700}
            />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
