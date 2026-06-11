import { CutList, Panel } from './cutListGenerator';
import { DraggableComponent } from '../components/builder/dragdrop/DragDropContext';
import { HardwareSummary } from './hardwareCalculator';

// Assembly step with all details needed for building
export interface AssemblyStep {
  stepNumber: number;
  title: string;
  description: string;
  detailedInstructions: string[];
  estimatedTime: number; // minutes
  difficulty: 'easy' | 'moderate' | 'advanced';
  tools: string[];
  materials: string[];
  hardwareItems: string[];
  panelsInvolved: Panel[];
  warnings?: string[];
  tips?: string[];
  diagramType?: 'carcass-base' | 'shelf-installation' | 'rail-installation' | 'drawer-assembly' | 'back-panel' | 'final-assembly';
}

// Complete assembly guide
export interface AssemblyGuide {
  steps: AssemblyStep[];
  totalEstimatedTime: number; // minutes
  overallDifficulty: 'easy' | 'moderate' | 'advanced';
  requiredTools: string[];
  safetyNotes: string[];
  projectSummary: {
    dimensions: {
      width: number;
      height: number;
      depth: number;
    };
    totalPanels: number;
    componentCount: number;
    componentTypes: {
      shelves: number;
      rails: number;
      drawers: number;
    };
  };
}

/**
 * Generate complete assembly instructions from components and cut list
 * @param components Array of placed components
 * @param cutList Generated cut list with all panels
 * @param hardwareSummary Hardware requirements
 * @param carcassWidth Overall width (mm)
 * @param carcassHeight Overall height (mm)
 * @param carcassDepth Overall depth (mm)
 * @returns Complete assembly guide with step-by-step instructions
 */
export function generateAssemblyInstructions(
  components: DraggableComponent[],
  cutList: CutList,
  hardwareSummary: HardwareSummary,
  carcassWidth: number,
  carcassHeight: number,
  carcassDepth: number
): AssemblyGuide {
  const steps: AssemblyStep[] = [];
  let stepNumber = 1;

  // Count component types
  const shelfComponents = components.filter(c => c.type === 'shelf');
  const railComponents = components.filter(c => c.type === 'rail' || c.type === 'double_rail');
  const drawerComponents = components.filter(c => c.type === 'drawer');

  const totalShelves = shelfComponents.reduce((sum, c) => sum + (c.properties.shelfCount || 1), 0);
  const totalDrawers = drawerComponents.reduce((sum, c) => sum + (c.properties.drawers || 1), 0);

  // ===== STEP 1: PREPARE WORKSPACE & MATERIALS =====
  steps.push({
    stepNumber: stepNumber++,
    title: 'Prepare Workspace & Check Materials',
    description: 'Set up your workspace and verify all materials and hardware are present.',
    detailedInstructions: [
      'Clear a large, flat workspace (at least 3m × 2m recommended)',
      'Lay down protective covering to prevent scratches',
      'Verify all panels against the cut list',
      'Check all hardware items are present and quantities match',
      'Organize fasteners in labeled containers',
      'Read through all instructions before beginning',
    ],
    estimatedTime: 15,
    difficulty: 'easy',
    tools: ['Tape measure', 'Pencil', 'Notepad'],
    materials: [],
    hardwareItems: [],
    panelsInvolved: [],
    tips: [
      'Label each panel with painter\'s tape as you verify them',
      'Keep hardware organized in a muffin tin or small containers',
      'Take photos of organized materials for reference',
    ],
    warnings: [
      'Ensure adequate ventilation if using adhesives',
      'Wear safety glasses when working with power tools',
    ],
  });

  // ===== STEP 2: ASSEMBLE CARCASS BASE (SIDES + BOTTOM) =====
  const sidePanels = cutList.materials[Object.keys(cutList.materials)[0]]?.panels.filter(
    p => p.panelType === 'side'
  ) || [];
  const bottomPanel = cutList.materials[Object.keys(cutList.materials)[0]]?.panels.find(
    p => p.panelType === 'bottom'
  );

  steps.push({
    stepNumber: stepNumber++,
    title: 'Assemble Carcass Base',
    description: 'Join the left side, right side, and bottom panels to form the base structure.',
    detailedInstructions: [
      `Lay left side panel (${carcassHeight}mm × ${carcassDepth}mm) flat on workspace`,
      `Position bottom panel (${carcassWidth - 36}mm × ${carcassDepth}mm) at bottom edge of left side`,
      'Mark drilling positions: 50mm from each end, 32mm from edge',
      'Drill pilot holes with 5mm drill bit',
      'Drill confirmat holes with 7mm confirmat drill bit',
      'Apply wood glue to joint surface',
      'Secure with 4 confirmat screws (7×50mm)',
      `Attach right side panel (${carcassHeight}mm × ${carcassDepth}mm) to opposite end of bottom panel`,
      'Repeat drilling and screwing process',
      'Use clamps to hold assembly square while fastening',
      'Check diagonal measurements are equal (ensures square)',
    ],
    estimatedTime: 30,
    difficulty: 'moderate',
    tools: [
      'Drill/driver',
      '5mm drill bit',
      '7mm confirmat drill bit',
      'Clamps (4×)',
      'Tape measure',
      'Square',
      'Pencil',
    ],
    materials: ['Wood glue'],
    hardwareItems: ['Confirmat screws 7×50mm (8 pcs)'],
    panelsInvolved: [...sidePanels, ...(bottomPanel ? [bottomPanel] : [])],
    tips: [
      'Pre-drill all holes before assembly to avoid splitting',
      'Wipe excess glue immediately with damp cloth',
      'Diagonal measurements should be within 2mm of each other',
    ],
    warnings: [
      'Do not overtighten confirmat screws - they can strip the MDF',
      'Ensure surfaces are flush before drilling',
    ],
    diagramType: 'carcass-base',
  });

  // ===== STEP 3: ATTACH TOP PANEL =====
  const topPanel = cutList.materials[Object.keys(cutList.materials)[0]]?.panels.find(
    p => p.panelType === 'top'
  );

  if (topPanel) {
    steps.push({
      stepNumber: stepNumber++,
      title: 'Attach Top Panel',
      description: 'Secure the top panel to complete the carcass frame.',
      detailedInstructions: [
        'Stand the base assembly upright (may need helper)',
        `Position top panel (${topPanel.width}mm × ${topPanel.height}mm) on top of side panels`,
        'Ensure top panel is flush with front and back edges',
        'Mark drilling positions on both sides',
        'Drill pilot holes and confirmat holes as before',
        'Apply wood glue to joint surfaces',
        'Secure with confirmat screws (4 per side)',
        'Check carcass is square using diagonal measurements',
      ],
      estimatedTime: 20,
      difficulty: 'moderate',
      tools: [
        'Drill/driver',
        '5mm drill bit',
        '7mm confirmat drill bit',
        'Clamps (2×)',
        'Tape measure',
        'Square',
      ],
      materials: ['Wood glue'],
      hardwareItems: ['Confirmat screws 7×50mm (8 pcs)'],
      panelsInvolved: [topPanel],
      tips: [
        'Have a helper support the panel while you drill',
        'Use a speed square to ensure 90° corners',
      ],
      warnings: [
        'Carcass may be unstable at this point - work carefully',
      ],
      diagramType: 'carcass-base',
    });
  }

  // ===== STEP 4: INSTALL BACK PANEL =====
  const backPanel = cutList.materials[Object.keys(cutList.materials)[0]]?.panels.find(
    p => p.panelType === 'back'
  );

  if (backPanel) {
    steps.push({
      stepNumber: stepNumber++,
      title: 'Install Back Panel',
      description: 'Attach the back panel to square and stabilize the carcass.',
      detailedInstructions: [
        'Lay carcass face-down on protective surface',
        `Position back panel (${backPanel.width}mm × ${backPanel.height}mm) on rear of carcass`,
        'Ensure back panel edges align with carcass edges',
        'This will square the carcass - adjust as needed',
        'Mark nail positions every 150mm around perimeter',
        'Nail back panel with brad nails (18ga, 25mm)',
        'Space nails approximately 150mm apart',
        'Start at corners, then work around perimeter',
      ],
      estimatedTime: 15,
      difficulty: 'easy',
      tools: [
        'Brad nailer (or hammer and finishing nails)',
        'Tape measure',
        'Pencil',
      ],
      materials: [],
      hardwareItems: ['Brad nails 18ga 25mm (approx. 40 pcs)'],
      panelsInvolved: [backPanel],
      tips: [
        'Use the back panel to square the carcass - adjust before nailing all around',
        'If using hammer, pre-drill small holes to prevent splitting thin back panel',
      ],
      warnings: [
        'Back panel is typically thin (6mm) - nail carefully to avoid splitting',
      ],
      diagramType: 'back-panel',
    });
  }

  // ===== STEP 5: INSTALL SHELVES =====
  if (totalShelves > 0) {
    const shelfPanels = cutList.materials[Object.keys(cutList.materials)[0]]?.panels.filter(
      p => p.panelType === 'shelf'
    ) || [];

    // Sort components by Y position (bottom to top)
    const sortedShelfComponents = shelfComponents.sort((a, b) => a.bounds.y - b.bounds.y);

    sortedShelfComponents.forEach((component, compIndex) => {
      const shelfCount = component.properties.shelfCount || 1;
      const componentLabel = `Shelving Unit ${compIndex + 1}`;

      steps.push({
        stepNumber: stepNumber++,
        title: `Install ${componentLabel} (${shelfCount} shelf${shelfCount > 1 ? 'es' : ''})`,
        description: `Install adjustable shelves at ${Math.round(component.bounds.y)}mm from bottom.`,
        detailedInstructions: [
          'Stand carcass upright',
          `Mark shelf height: ${Math.round(component.bounds.y)}mm from bottom`,
          'Use level to mark horizontal line on both side panels',
          'Mark shelf pin holes 37mm from front edge and 37mm from back edge',
          'Drill 5mm holes, 10mm deep for shelf pins',
          'Insert 4 shelf pins per shelf (2 per side)',
          ...(shelfCount > 1 ? [
            `Repeat for remaining ${shelfCount - 1} shelf${shelfCount > 1 ? 'ves' : ''} at evenly spaced heights`,
          ] : []),
          'Place shelf panels on pins',
          'Check shelves are level',
        ],
        estimatedTime: 10 + (shelfCount * 5),
        difficulty: 'easy',
        tools: [
          'Drill/driver',
          '5mm drill bit',
          'Depth stop or tape on drill bit',
          'Level',
          'Tape measure',
          'Pencil',
        ],
        materials: [],
        hardwareItems: [`Shelf pins 5mm (${shelfCount * 4} pcs)`],
        panelsInvolved: shelfPanels.slice(compIndex * shelfCount, (compIndex + 1) * shelfCount),
        tips: [
          'Use a shelf pin jig for perfectly aligned holes',
          'Mark hole depths with tape on drill bit to avoid drilling through',
          'Test fit shelf pins before placing shelves',
        ],
        warnings: [
          'Do not drill deeper than 10mm to avoid visible holes on exterior',
        ],
        diagramType: 'shelf-installation',
      });
    });
  }

  // ===== STEP 6: INSTALL HANGING RAILS =====
  if (railComponents.length > 0) {
    const sortedRailComponents = railComponents.sort((a, b) => a.bounds.y - b.bounds.y);

    sortedRailComponents.forEach((component, index) => {
      const railCount = component.type === 'double_rail' ? 2 : 1;
      const railLabel = component.type === 'double_rail' ? 'Double Hanging Rail' : 'Hanging Rail';

      steps.push({
        stepNumber: stepNumber++,
        title: `Install ${railLabel} ${index + 1}`,
        description: `Install hanging rail${railCount > 1 ? 's' : ''} at ${Math.round(component.bounds.y)}mm from bottom.`,
        detailedInstructions: [
          `Mark rail height: ${Math.round(component.bounds.y)}mm from bottom`,
          ...(railCount === 2 ? [
            `Mark upper rail at ${Math.round(component.bounds.y + component.bounds.height - 400)}mm`,
          ] : []),
          'Install 3 rail brackets per rail (left, center, right)',
          'Center bracket should be at midpoint of carcass width',
          'Drill pilot holes for bracket screws',
          'Secure brackets with wood screws (4×30mm)',
          'Insert chrome oval rail into brackets',
          'Ensure rail is level before tightening set screws',
        ],
        estimatedTime: 15 * railCount,
        difficulty: 'easy',
        tools: [
          'Drill/driver',
          '3mm drill bit',
          'Level',
          'Tape measure',
          'Pencil',
        ],
        materials: [],
        hardwareItems: [
          `Rail brackets (${railCount * 3} pcs)`,
          `Chrome oval rails 800mm (${railCount} pcs)`,
          `Wood screws 4×30mm (${railCount * 12} pcs)`,
        ],
        panelsInvolved: [],
        tips: [
          'Use a level to ensure rail is perfectly horizontal',
          'Test rail can support weight before loading with clothes',
        ],
        warnings: [
          'Ensure brackets are secured into side panels, not just back panel',
        ],
        diagramType: 'rail-installation',
      });
    });
  }

  // ===== STEP 7: ASSEMBLE AND INSTALL DRAWERS =====
  if (totalDrawers > 0) {
    const sortedDrawerComponents = drawerComponents.sort((a, b) => a.bounds.y - b.bounds.y);

    sortedDrawerComponents.forEach((component, compIndex) => {
      const drawerCount = component.properties.drawers || 1;
      const drawerHeight = Math.floor(component.bounds.height / drawerCount);

      steps.push({
        stepNumber: stepNumber++,
        title: `Assemble Drawer Unit ${compIndex + 1} (${drawerCount} drawer${drawerCount > 1 ? 's' : ''})`,
        description: `Build and install ${drawerCount} drawer${drawerCount > 1 ? 's' : ''} at ${Math.round(component.bounds.y)}mm from bottom.`,
        detailedInstructions: [
          'Assemble each drawer box separately:',
          '  - Join drawer sides to front with wood glue and screws',
          '  - Attach drawer bottom with brad nails',
          '  - Ensure drawer box is square',
          'Install drawer slides on carcass sides:',
          `  - Mark first drawer slide at ${Math.round(component.bounds.y)}mm from bottom`,
          `  - Space subsequent slides ${drawerHeight}mm apart`,
          '  - Install drawer slide (cabinet member) to carcass',
          '  - Install drawer slide (drawer member) to drawer sides',
          'Test drawer operation before attaching fronts',
          'Attach drawer handles to drawer fronts',
          'Attach drawer fronts to drawer boxes with adjustment screws',
          'Fine-tune drawer front alignment',
        ],
        estimatedTime: 30 + (drawerCount * 15),
        difficulty: 'advanced',
        tools: [
          'Drill/driver',
          '3mm drill bit',
          'Tape measure',
          'Square',
          'Level',
          'Clamps',
        ],
        materials: ['Wood glue'],
        hardwareItems: [
          `Soft-close drawer slides (${drawerCount} pairs)`,
          `Drawer handles (${drawerCount} pcs)`,
          `Wood screws 4×30mm (${drawerCount * 16} pcs)`,
        ],
        panelsInvolved: [],
        tips: [
          'Test fit drawer slides before final installation',
          'Drawer fronts can be adjusted after installation for perfect alignment',
          'Use shims if needed to align drawer fronts',
        ],
        warnings: [
          'Follow drawer slide manufacturer instructions carefully',
          'Ensure slides are level and parallel',
        ],
        diagramType: 'drawer-assembly',
      });
    });
  }

  // ===== FINAL STEP: FINISHING & QUALITY CHECK =====
  steps.push({
    stepNumber: stepNumber++,
    title: 'Final Finishing & Quality Check',
    description: 'Complete the build with finishing touches and thorough inspection.',
    detailedInstructions: [
      'Apply edge banding to visible edges (if not pre-applied)',
      'Fill any visible screw holes with wood filler',
      'Sand any rough edges (120-grit sandpaper)',
      'Wipe down all surfaces with tack cloth',
      'Check all fasteners are tight',
      'Test all moving parts (drawers, adjustable shelves)',
      'Clean interior with damp cloth',
      'Apply felt pads to bottom if placing on hardwood floor',
      'Touch up any scratches or dings',
    ],
    estimatedTime: 20,
    difficulty: 'easy',
    tools: [
      'Edge banding trimmer (if using iron-on edge banding)',
      'Sandpaper 120-grit',
      'Tack cloth',
      'Screwdriver',
    ],
    materials: [
      'Edge banding (if applicable)',
      'Wood filler',
      'Felt pads',
    ],
    hardwareItems: [],
    panelsInvolved: [],
    tips: [
      'Iron-on edge banding gives professional finish to visible edges',
      'Take photos of completed project for documentation',
    ],
    warnings: [
      'Allow wood filler to dry completely before sanding',
    ],
    diagramType: 'final-assembly',
  });

  // Calculate total estimated time
  const totalEstimatedTime = steps.reduce((sum, step) => sum + step.estimatedTime, 0);

  // Determine overall difficulty
  const hasAdvancedSteps = steps.some(s => s.difficulty === 'advanced');
  const hasModerateSteps = steps.some(s => s.difficulty === 'moderate');
  const overallDifficulty: 'easy' | 'moderate' | 'advanced' = hasAdvancedSteps
    ? 'advanced'
    : hasModerateSteps
    ? 'moderate'
    : 'easy';

  // Compile required tools (unique list)
  const allTools = new Set<string>();
  steps.forEach(step => step.tools.forEach(tool => allTools.add(tool)));

  // Safety notes
  const safetyNotes = [
    'Always wear safety glasses when using power tools',
    'Wear hearing protection when using loud power tools',
    'Wear a dust mask when cutting or sanding',
    'Keep workspace clean and free of tripping hazards',
    'Ensure adequate ventilation when using wood glue',
    'Do not overtighten screws in MDF - it can strip easily',
    'Use clamps to secure workpieces - never hold with hands while drilling',
    'Unplug power tools when changing bits or blades',
    'Keep children and pets away from work area',
    'Have a first aid kit nearby',
  ];

  return {
    steps,
    totalEstimatedTime,
    overallDifficulty,
    requiredTools: Array.from(allTools).sort(),
    safetyNotes,
    projectSummary: {
      dimensions: {
        width: carcassWidth,
        height: carcassHeight,
        depth: carcassDepth,
      },
      totalPanels: cutList.totalPanels,
      componentCount: components.length,
      componentTypes: {
        shelves: totalShelves,
        rails: railComponents.length,
        drawers: totalDrawers,
      },
    },
  };
}

/**
 * Export assembly instructions to Markdown format
 */
export function exportAssemblyToMarkdown(guide: AssemblyGuide, projectName: string = 'Wardrobe Build'): string {
  let md = `# ${projectName} - Assembly Instructions\n\n`;

  // Project summary
  md += `## Project Summary\n\n`;
  md += `- **Dimensions**: ${guide.projectSummary.dimensions.width}mm W × ${guide.projectSummary.dimensions.height}mm H × ${guide.projectSummary.dimensions.depth}mm D\n`;
  md += `- **Total Panels**: ${guide.projectSummary.totalPanels}\n`;
  md += `- **Components**: ${guide.projectSummary.componentTypes.shelves} shelves, ${guide.projectSummary.componentTypes.rails} rails, ${guide.projectSummary.componentTypes.drawers} drawer units\n`;
  md += `- **Estimated Build Time**: ${Math.floor(guide.totalEstimatedTime / 60)}h ${guide.totalEstimatedTime % 60}min\n`;
  md += `- **Difficulty**: ${guide.overallDifficulty.charAt(0).toUpperCase() + guide.overallDifficulty.slice(1)}\n\n`;

  // Required tools
  md += `## Required Tools\n\n`;
  guide.requiredTools.forEach(tool => {
    md += `- ${tool}\n`;
  });
  md += `\n`;

  // Safety notes
  md += `## Safety Notes\n\n`;
  guide.safetyNotes.forEach(note => {
    md += `⚠️ ${note}\n\n`;
  });

  // Assembly steps
  md += `## Assembly Steps\n\n`;
  guide.steps.forEach(step => {
    md += `### Step ${step.stepNumber}: ${step.title}\n\n`;
    md += `**Time**: ${step.estimatedTime} min | **Difficulty**: ${step.difficulty}\n\n`;
    md += `${step.description}\n\n`;

    if (step.detailedInstructions.length > 0) {
      md += `**Instructions:**\n\n`;
      step.detailedInstructions.forEach(instruction => {
        md += `${instruction.startsWith(' ') ? instruction : `- ${instruction}`}\n`;
      });
      md += `\n`;
    }

    if (step.tools.length > 0) {
      md += `**Tools needed**: ${step.tools.join(', ')}\n\n`;
    }

    if (step.hardwareItems.length > 0) {
      md += `**Hardware**: ${step.hardwareItems.join(', ')}\n\n`;
    }

    if (step.tips && step.tips.length > 0) {
      md += `**💡 Tips:**\n\n`;
      step.tips.forEach(tip => md += `- ${tip}\n`);
      md += `\n`;
    }

    if (step.warnings && step.warnings.length > 0) {
      md += `**⚠️ Warnings:**\n\n`;
      step.warnings.forEach(warning => md += `- ${warning}\n`);
      md += `\n`;
    }

    md += `---\n\n`;
  });

  return md;
}

/**
 * Format estimated time as human-readable string
 */
export function formatEstimatedTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;

  if (hours === 0) {
    return `${mins} min`;
  } else if (mins === 0) {
    return `${hours}h`;
  } else {
    return `${hours}h ${mins}min`;
  }
}
