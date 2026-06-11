# Product Requirements Document: Custom Furniture Builder

## Document Information

**Product Name**: Custom Furniture Builder
**Version**: 2.0
**Date**: November 11, 2025
**Status**: Planning - Full Rebuild
**Target Launch**: Q1 2026

---

## Executive Summary

The Custom Furniture Builder is a full-stack web application that enables users to design, visualize, cost, and plan custom built-in furniture projects (wardrobes, desks, and other furniture types). The application combines interactive design wizards, AI-powered visualization, detailed cost calculation, and professional build plan generation to transform the furniture planning experience.

### Vision Statement

To democratize custom furniture design by providing professional-grade planning tools that make high-quality, custom-built furniture accessible to DIY builders of all skill levels.

### Success Metrics

- **User Engagement**: 10,000+ active users in first 6 months
- **Design Completion Rate**: 70%+ of started designs completed
- **User Satisfaction**: 4.5+ star rating
- **AI Image Quality**: 85%+ user approval rating
- **Mobile Usage**: 40%+ of sessions on mobile devices
- **Export Usage**: 50%+ of completed designs exported

---

## Table of Contents

1. [Product Overview](#product-overview)
2. [User Personas](#user-personas)
3. [Core Features](#core-features)
4. [Technical Architecture](#technical-architecture)
5. [User Experience](#user-experience)
6. [Feature Specifications](#feature-specifications)
7. [Design System](#design-system)
8. [AI Integration](#ai-integration)
9. [Data Models](#data-models)
10. [API Specifications](#api-specifications)
11. [Security & Privacy](#security--privacy)
12. [Performance Requirements](#performance-requirements)
13. [Accessibility](#accessibility)
14. [Testing Strategy](#testing-strategy)
15. [Deployment](#deployment)
16. [Future Roadmap](#future-roadmap)

---

## Product Overview

### Problem Statement

Custom furniture design is intimidating and expensive:
- Professional design services cost £500-1,500
- Off-the-shelf solutions don't fit unique spaces
- Material waste due to poor planning
- Unclear total costs until too late
- Difficulty visualizing final result
- No comprehensive build plans for DIY

### Solution

A free, web-based application that provides:
1. **Interactive Design Wizards**: Step-by-step furniture configuration
2. **3D Visualization**: Real-time visual preview of designs
3. **AI Image Generation**: Photorealistic renders of finished furniture
4. **Cost Calculator**: Real-time pricing with material alternatives
5. **Build Plans**: Professional, printable construction documents
6. **Material Lists**: Optimized cutting lists and shopping checklists
7. **Build Gallery**: Browse and customize pre-designed builds

### Key Differentiators

- **Completely Free**: No subscriptions or paywalls
- **No Account Required**: Use immediately without signup
- **AI-Powered**: Generate professional visualizations instantly
- **Print-Ready**: Professional build plans for workshop reference
- **Mobile-First**: Design on phone, tablet, or desktop
- **Offline-Capable**: PWA for workshop use without internet

---

## User Personas

### Primary Personas

#### 1. DIY Dave (35, Intermediate Builder)
**Background**: Has basic woodworking tools and completed 3-4 simple projects
**Goals**: Build custom wardrobe for bedroom, save money vs buying
**Pain Points**: Unsure about measurements, worried about material costs
**Technical Comfort**: Moderate (uses smartphone apps daily)
**Needs**:
- Clear step-by-step instructions
- Accurate cost estimates
- Visual confirmation of design
- Printable plans for workshop

#### 2. Professional Paula (42, Contractor)
**Background**: Professional carpenter, builds custom furniture for clients
**Goals**: Quick design mockups for client presentations, accurate quotes
**Pain Points**: Time-consuming manual calculations, clients can't visualize
**Technical Comfort**: High (uses CAD software, project management tools)
**Needs**:
- Fast design workflow
- Professional-quality visualizations
- Detailed material breakdowns
- Export to PDF/CSV

#### 3. First-Timer Fiona (28, Beginner)
**Background**: Never built furniture but wants to try, inspired by Pinterest
**Goals**: Build simple desk for home office
**Pain Points**: Overwhelmed by complexity, doesn't know what tools to buy
**Technical Comfort**: High (tech-savvy millennial)
**Needs**:
- Simplified wizard with guidance
- Safety warnings
- Tool recommendations
- Budget-friendly options

### Secondary Personas

#### 4. Landlord Larry (52, Property Manager)
**Background**: Manages 15 rental properties, needs built-ins for apartments
**Goals**: Cost-effective solutions, consistent quality across properties
**Pain Points**: Expensive quotes from contractors
**Technical Comfort**: Low-moderate
**Needs**:
- Quick comparison of options
- Bulk material pricing
- Reusable templates

---

## Core Features

### 1. Furniture Type Selection
**Priority**: P0 (Must Have)

Users select furniture type at start of design process:
- **Wardrobe/Closet**: Full-height storage with doors, drawers, rails
- **Desk/Workstation**: Office desks with storage, pedestals, hutches
- **Bookshelf/Media Unit**: Open or closed shelving systems
- **Kitchen Cabinets**: Base and wall cabinets (Future)
- **Bathroom Vanity**: Custom vanities with storage (Future)

**Acceptance Criteria**:
- Visual cards with furniture type images
- Clear description of each type
- Recommended difficulty level displayed
- Links to example builds
- Mobile-responsive grid layout

---

### 2. Interactive Design Wizard
**Priority**: P0 (Must Have)

#### 2.1 Wardrobe Wizard (5 Steps)

**Step 0: Furniture Type Selection**
- Choose between wardrobe, desk, bookshelf, etc.
- Sets wizard path and configuration template

**Step 1: Overall Dimensions**
- Width: 600mm - 5000mm (slider + numeric input)
- Height: 1800mm - 3000mm
- Depth: 400mm - 700mm
- Visual preview updates in real-time
- Common presets: "Single", "Double", "Triple", "Wall-to-Wall"

**Step 2: Carcass Layout**
- Divide width into vertical sections (1-6 sections)
- Set carcass heights within each section
- Drag handles to adjust section widths
- Select material for each carcass (MDF, plywood, melamine)
- Select thickness (12mm, 15mm, 18mm, 25mm)
- Visual representation of layout

**Step 3: Interior Design**
- Configure each carcass interior:
  - **Hanging Rail**: Single or double height
  - **Shelves**: Quantity, spacing (adjustable or fixed)
  - **Drawers**: Quantity, heights, soft-close option
  - **Cubbies**: Open storage sections
- Drag-and-drop interface for arrangement
- Real-time cost updates

**Step 4: Doors & External Drawers**
- Door style selection:
  - **Hinged**: Single/double doors per section
  - **Sliding**: 2-4 panel overlapping doors
  - **No Doors**: Open wardrobe
- Door material: Painted MDF, veneered ply, mirrored
- Handle/hardware selection
- External drawer configuration (if selected)

**Step 5: Review & Customization**
- Summary of all selections
- Total cost breakdown
- Material summary
- Option to name the build
- Option to add notes/customizations
- Save to gallery
- Generate AI visualization
- Export build plan

#### 2.2 Desk Wizard (5 Steps)

**Step 1: Desk Shape & Dimensions**
- Shape selection:
  - **Straight Desk**: Simple rectangular desktop
  - **L-Shaped Desk**: Two-section corner desk
  - **U-Shaped Desk**: Three-section executive desk
- Dimensions for each section
- Visual top-down preview

**Step 2: Base Configuration**
- Base type selection:
  - **Pedestals**: Drawers on left/right/both sides
  - **Panel Sides**: Solid panel ends
  - **Legs**: Four-leg or trestle base
  - **Mixed**: Combination of above
- Pedestal configuration (if selected):
  - Width: 300-500mm
  - Drawer quantity: 2-4 drawers
  - File drawer option

**Step 3: Overhead Storage**
- Overhead type:
  - **None**: Clean desktop
  - **Hutch**: Full-height closed storage
  - **Open Shelving**: 1-3 shelves
  - **Closed Cabinets**: Wall-mounted cabinets
  - **Mixed**: Combination of above
- Dimensions and configuration

**Step 4: Accessories**
- **Keyboard Tray**: Pull-out tray, dimensions
- **Cable Management**: Grommets, trays, channels
- **Monitor Arm**: Desk clamp or grommet mount
- **Desk Pad**: Leather, felt, or cork surface
- **Lighting**: Under-shelf LED strips
- **Power Outlets**: Integrated power strips

**Step 5: Review & Customization**
- Full design summary
- Cost breakdown by component
- Material summary
- Save, visualize, export options

#### 2.3 Bookshelf Wizard (Future - 4 Steps)

**Step 1: Dimensions & Style**
- Overall dimensions
- Style: Modern, traditional, industrial
- Open vs closed (doors on some shelves)

**Step 2: Shelf Configuration**
- Number of shelves
- Shelf depths
- Adjustable vs fixed
- Weight capacity requirements

**Step 3: Back Panel & Finishing**
- Back panel type (MDF, plywood, open)
- Edge treatment (paint, veneer, solid wood)
- Toe kick or legs

**Step 4: Review & Customization**
- Summary, cost, export

**Acceptance Criteria (All Wizards)**:
- Each step saves progress automatically
- Back button preserves all selections
- Visual preview updates in real-time
- Cost updates on every change
- Validation prevents invalid configurations
- Mobile-optimized with touch-friendly controls
- Keyboard navigation supported
- Progress indicator shows current step

---

### 3. 3D Interactive Visualization
**Priority**: P0 (Must Have)

Real-time 3D representation of furniture design using CSS 3D transforms and WebGL.

#### 3.1 View Modes

**Front Elevation View**
- Straight-on view showing finished appearance
- Accurate proportions and dimensions
- Door styles visible
- Annotated measurements
- Material colors/textures rendered

**Plan View (Top-Down)**
- Bird's eye view showing footprint
- Depth measurements clear
- Section divisions visible
- Door swing/slide paths shown

**Exploded View**
- Components separated to show construction
- Panel breakdown visible
- Assembly order indicated
- Connection methods highlighted

**Cabinet Breakdown View**
- Individual cabinet boxes displayed
- Panel quantities and dimensions
- Cut list visualization
- Duplicate cabinet indicators
- Panel layout optimization

#### 3.2 Interactive Controls

**View Controls**
- Rotate: Click/drag or touch to rotate 360°
- Zoom: Scroll wheel or pinch gesture
- Pan: Right-click drag or two-finger drag
- Reset: Button to return to default view

**Component Toggling**
- Show/hide doors
- Show/hide drawers
- Show/hide back panels
- Show/hide interior sections
- X-ray mode (see through panels)

**Measurement Display**
- Toggle dimension lines on/off
- Highlight individual panels
- Show thickness indicators
- Display material labels

**Material Preview**
- Toggle realistic materials on/off
- Switch between material options
- Show wood grain direction
- Preview paint colors

#### 3.3 Technical Implementation

**Rendering Engine Options**:
1. **CSS 3D Transforms** (Primary for MVP)
   - Pros: No dependencies, fast, works everywhere
   - Cons: Limited realism, simpler geometries only

2. **Three.js** (Future enhancement)
   - Pros: Realistic rendering, lighting, textures
   - Cons: Larger bundle size, GPU requirements

3. **Babylon.js** (Alternative consideration)
   - Pros: Great performance, physics engine
   - Cons: Steeper learning curve

**MVP Implementation Plan**:
- Use CSS 3D for basic wireframe/solid views
- Pre-render complex views as 2D diagrams
- Add Three.js for realistic rendering in Phase 2

**Performance Targets**:
- 60fps rotation on mid-range devices
- <100ms response to view changes
- <5MB total visualization assets
- Progressive enhancement (works without WebGL)

**Acceptance Criteria**:
- Accurate representation of all configurations
- Smooth animations (60fps target)
- Touch and mouse control support
- Works on mobile devices (iPhone 12+, Pixel 5+)
- Fallback 2D diagrams if 3D unsupported
- Measurements accurate to 1mm
- Material colors match realistic expectations

---

### 4. AI Image Generation
**Priority**: P1 (Should Have)

Generate photorealistic images of finished furniture using AI image models.

#### 4.1 Prompt Generation

**Automatic Prompt Creation**:
- Analyze furniture configuration (type, dimensions, materials, features)
- Generate detailed architectural prompt
- Include style context (modern, traditional, industrial)
- Specify camera angle and lighting
- Add material finishes and colors

**Furniture-Specific Templates**:

**Wardrobe Prompt Template**:
```
A professional architectural photograph of a custom {width}mm wide by
{height}mm tall built-in wardrobe in a {style} {room_type}. The wardrobe
features {door_style} doors in {door_material} finish with {handle_style}
handles. Interior visible through {open_doors} showing {interior_features}.
{material_description} construction with {finish_description}. Natural daylight
from {lighting_direction}, {camera_angle} view, interior design magazine quality,
8K resolution, photorealistic.
```

**Desk Prompt Template**:
```
A professional product photograph of a {shape} home office desk measuring
{dimensions}. Features {base_description} with {storage_description}. Desktop
made of {desktop_material} in {finish} finish. {overhead_description}. Styled
workspace with {accessories}. Modern {style} aesthetic, natural lighting,
clean background, magazine-quality photography, 8K, photorealistic.
```

**User Editing**:
- Display generated prompt in text area
- Allow full editing before image generation
- Provide prompt enhancement suggestions
- Save custom prompts for reuse
- Prompt history (last 5 prompts)

#### 4.2 Image Generation

**Model Selection**:
- **Primary**: Google Gemini 2.5 Flash Image
- **Fallback**: OpenAI DALL-E 3
- **Budget**: Stable Diffusion XL (self-hosted option)

**Generation Options**:
- **Style Presets**:
  - Photorealistic (default)
  - Architectural rendering
  - Sketch/blueprint
  - Clay render (shape study)
- **Image Size**:
  - Square (1024×1024) - fastest
  - Landscape (1792×1024) - best for desks
  - Portrait (1024×1792) - best for wardrobes
- **Quality**: Standard or HD (costs 2x credits)

**Generation Workflow**:
1. User clicks "Generate Design Prompt"
2. AI analyzes configuration → creates prompt
3. User reviews/edits prompt
4. User clicks "Generate Image"
5. Loading state (15-30 seconds)
6. Image displayed in gallery
7. Option to regenerate with tweaks

#### 4.3 Image Gallery

**Gallery Features**:
- Carousel display of all generated images
- Image counter ("2 / 5")
- Navigation arrows (previous/next)
- Dot indicators for quick jump
- Click to enlarge (lightbox)
- Download individual images
- Delete images from gallery
- Set primary image (for build card)

**Image Management**:
- Store images in `/public/generated-images/`
- Filename format: `{buildId}_{timestamp}.png`
- Metadata stored in database (prompt, settings, ratings)
- Image gallery array in build record (JSONB)
- Cloudinary integration for production (auto-optimize, CDN)

#### 4.4 User Feedback Loop

**Rating System**:
- Thumbs up/down on each image
- Optional text feedback
- Track ratings for prompt improvement

**Regeneration Options**:
- "Try Again" (same prompt)
- "Tweak Prompt" (edit and regenerate)
- "New Angle" (change camera perspective)
- "Different Style" (change aesthetic)

**Acceptance Criteria**:
- Prompt generated in <2 seconds
- Image generated in <30 seconds
- 85%+ images rated "good" or better by users
- Gallery supports 10+ images per build
- Images properly sized for mobile viewing
- Download works on all browsers
- Prompts are human-readable and editable

---

### 5. Interactive Cost Calculator
**Priority**: P0 (Must Have)

Real-time cost estimation with user-customizable pricing.

#### 5.1 Cost Categories

**Material Costs**:
- Sheet goods (plywood, MDF) - by quantity and size
- Solid lumber - by linear meter/foot
- Hardware (hinges, slides, rails) - by quantity
- Doors/drawer fronts - by quantity and size
- Edge banding - by linear meter
- Back panels - by area
- Finishing (paint, stain, varnish) - by coverage area

**Labor Costs (Optional)**:
- User can toggle labor estimate
- Hours estimated based on complexity
- Hourly rate customizable
- Separate DIY vs professional rates

**Total Cost Breakdown**:
- Subtotal by category
- Tax calculation (VAT/sales tax)
- Delivery estimate (optional)
- Waste factor (5-10% configurable)
- **Grand Total** prominently displayed

#### 5.2 Interactive Features

**Editable Pricing**:
- Each line item has price input
- Quantity shown (non-editable, derived from design)
- Subtotal auto-calculates
- Grand total updates in real-time
- Debounced input (150ms) for performance

**Price Presets**:
- Budget tier (economy materials)
- Mid-range tier (standard quality)
- Premium tier (high-end materials)
- One-click switch between tiers

**Save Custom Prices**:
- "Save My Prices" button
- Stores in localStorage
- Persists across sessions
- "Reset to Defaults" button

**Comparison Mode**:
- Compare 2-3 builds side-by-side
- Cost differences highlighted
- Material quantity differences shown
- Savings calculator

#### 5.3 Visual Design

**Calculator Layout**:
```
┌─────────────────────────────────────────┐
│   💳 Interactive Cost Calculator        │
│   Enter your local prices               │
├─────────────────────────────────────────┤
│ SHEET MATERIALS                         │
│ ┌───────────────────────────────────┐  │
│ │ 18mm Birch Ply × 6    £ [75] £450│  │
│ │ 12mm MDF × 3          £ [35] £105│  │
│ └───────────────────────────────────┘  │
│ HARDWARE                                │
│ ┌───────────────────────────────────┐  │
│ │ Soft-close hinges × 12 £[8] £96  │  │
│ └───────────────────────────────────┘  │
├─────────────────────────────────────────┤
│ TOTAL PROJECT COST:         £3,863     │
├─────────────────────────────────────────┤
│ [💾 Save My Prices] [↺ Reset]          │
└─────────────────────────────────────────┘
```

**Mobile Optimization**:
- Stack items vertically on mobile
- Larger touch targets for inputs (44×44px min)
- Sticky total bar at bottom
- Collapsible categories

**Acceptance Criteria**:
- All calculations accurate to 2 decimal places
- Updates within 150ms of input change
- Prices persist in localStorage
- Works offline (no API calls)
- Keyboard accessible (tab navigation)
- Currency format respects locale
- Handles edge cases (0, very large numbers)

---

### 6. Build Plan Generation
**Priority**: P1 (Should Have)

Generate comprehensive, professional build plans as standalone HTML files.

#### 6.1 Plan Sections

**1. Project Overview**
- Hero section with project name
- Key specifications (dimensions, cost, time, difficulty)
- Glamour shot (AI-generated image)
- Project description

**2. 3D Interactive Visualization**
- Embedded 3D viewer (same as main app)
- Multiple view modes (front, plan, exploded, breakdown)
- Interactive controls preserved
- Measurements annotated

**3. Materials Summary**
- Categorized list (sheet goods, lumber, hardware, finishing)
- Quantities, dimensions, specifications
- Estimated costs (with user's custom pricing if saved)
- SKU numbers and supplier links
- Visual material cards with thumbnails

**4. Cut List**
- Complete panel breakdown
- Dimensions (length × width × thickness)
- Quantity of each panel
- Material type for each panel
- Labeled by component (e.g., "Left Tower - Side Panel 1")
- Optimized sheet layout diagrams
- Grain direction indicators

**5. Shopping List**
- Printable checklist format
- Checkboxes for each item
- Organized by store/supplier
- Copy to clipboard button
- Print button

**6. Tools Required**
- Categorized by type (power tools, hand tools, measuring tools)
- Essential vs optional
- Tool recommendations (specific models)
- Safety equipment list

**7. Hardware Specifications**
- Detailed hardware list
- Installation specifications
- Quantity and placement
- Product images and SKUs

**8. Step-by-Step Instructions**
- Numbered sequential steps
- Estimated time per step
- Difficulty indicator per step
- Detailed written instructions
- Tips and warnings highlighted
- Assembly diagrams (generated SVGs)

**9. Assembly Diagrams**
- Exploded views showing assembly order
- Connection details (pocket holes, dowels, etc.)
- Measurement callouts
- Multiple views per step if needed

**10. Finishing Guide**
- Surface preparation steps
- Recommended finishing products
- Application techniques
- Drying times
- Safety precautions

**11. Timeline**
- Week-by-week breakdown
- Milestones and checkpoints
- Realistic time estimates
- Part-time schedule (evenings/weekends)
- Full-time schedule (if applicable)

**12. Troubleshooting**
- Common issues and solutions
- Adjustment techniques
- Fix for misalignments
- Contact/support information

**13. Customization Options**
- Dimensional modifications
- Material alternatives
- Style variations
- Budget/premium options

#### 6.2 Export Formats

**HTML (Primary)**
- Single self-contained file
- Embedded CSS and JavaScript
- Inline images (base64 or relative paths)
- Print-optimized CSS
- Responsive design
- Works offline

**PDF (Via Print)**
- User can print HTML to PDF
- Proper page breaks
- Print-only styles applied
- Headers/footers with page numbers

**CSV (Material List)**
- One row per item
- Columns: Category, Item, Quantity, Unit, Est. Cost, Notes
- Compatible with Excel/Google Sheets
- Easy for supplier orders

**JSON (Data Export)**
- Complete configuration object
- Can be re-imported to app
- Useful for sharing designs
- API integration potential

#### 6.3 Customization Options

**User Inputs (Optional)**:
- Builder name (appears on plan)
- Project name (custom title)
- Notes section (free-form text)
- Custom measurements (overrides)

**Style Themes**:
- Professional (default) - clean, modern
- Workshop - high contrast, large text
- Minimalist - less decoration, more data
- Detailed - extra diagrams and notes

**Content Toggles**:
- Include/exclude sections (user choice)
- Show/hide cost information
- Show/hide time estimates
- Show/hide difficulty ratings

#### 6.4 Technical Implementation

**Template System**:
- HTML templates for each section
- Handlebars or EJS for templating
- CSS follows style guide specification
- JavaScript modules for interactivity

**Generation Process**:
1. User clicks "Generate Build Plan"
2. Fetch configuration from database
3. Process through template engine
4. Generate cut list and optimizations
5. Create diagrams (SVG generation)
6. Assemble final HTML document
7. Offer download or open in new tab

**Performance**:
- Generate in <5 seconds for typical build
- Lazy-load images in plan
- Optimize embedded images (compress to 80% quality)
- Minify CSS/JS in exported file

**Acceptance Criteria**:
- Complete build plan in single HTML file
- File size <5MB for typical build
- Prints properly on A4/Letter paper
- All interactive features work offline
- Mobile-responsive design
- Follows style guide specifications exactly
- All measurements accurate to 1mm
- Cut list accounts for material thickness
- Shopping list comprehensive and organized

---

### 7. Build Gallery
**Priority**: P0 (Must Have)

Browse, filter, and customize pre-designed furniture builds.

#### 7.1 Gallery Features

**Build Cards**:
- Hero image (AI-generated or uploaded)
- Project name
- Furniture type badge (color-coded)
- Key specs (dimensions, cost range)
- Difficulty level indicator
- Save/favorite button
- "Customize This" button

**Filtering & Search**:
- Filter by furniture type (Wardrobe, Desk, Bookshelf, All)
- Filter by difficulty (Beginner, Intermediate, Advanced)
- Filter by price range (Budget, Mid, Premium)
- Filter by dimensions (Small, Medium, Large, Custom)
- Search by keywords
- Sort by: Newest, Most Popular, Lowest Cost, Highest Rated

**Grid Layout**:
- Responsive grid (1-4 columns based on screen size)
- Infinite scroll or pagination
- Skeleton loaders during fetch
- Empty state for no results

#### 7.2 Build Detail View

**Overview Section**:
- Large hero image carousel (all generated images)
- Project name and description
- Full specifications table
- Cost breakdown summary
- Time estimate
- Difficulty explanation
- "Start Customizing" CTA button

**Materials Tab**:
- Complete material list
- Categorized and organized
- Quantities and costs
- Supplier links

**Visualization Tab**:
- Interactive 3D viewer
- All view modes available
- Rotate, zoom, pan controls

**Instructions Tab**:
- Summary of build process
- Link to full build plan
- Key considerations

**User Actions**:
- Add to favorites
- Share (URL, social media)
- Export to PDF/CSV
- Duplicate and customize
- Report issue

#### 7.3 Pre-Designed Builds

**Initial Catalog** (MVP):
- 11 wardrobe designs (various sizes and styles)
- 7 desk designs (straight, L-shaped, U-shaped)
- 5 bookshelf designs (small to large)

**Build Curation**:
- Each build professionally designed
- AI images pre-generated
- Complete documentation
- Tested cost estimates

**Community Builds** (Future):
- Users can publish their designs
- Moderation queue
- Rating and review system
- Featured builds section

**Acceptance Criteria**:
- Gallery loads in <2 seconds
- Filters work in real-time (<500ms)
- Cards display key info clearly
- Mobile-optimized grid
- Infinite scroll smooth on mobile
- "Customize" button clones build to wizard
- Favorites persist in localStorage (or account if logged in)

---

### 8. Material & Pricing Database
**Priority**: P0 (Must Have)

Comprehensive database of materials with pricing and specifications.

#### 8.1 Data Schema

**Materials Table**:
```sql
CREATE TABLE materials (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- 'CARCASS', 'SOLID_WOOD', 'HARDWARE', 'FINISHING'
    type VARCHAR(100) NOT NULL, -- 'MDF', 'PLYWOOD', 'MELAMINE', etc.
    recommended BOOLEAN DEFAULT FALSE,
    description TEXT,
    usage TEXT, -- Best use cases
    image VARCHAR(500), -- URL to material image
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

**Material Options Table** (Pricing by thickness/size):
```sql
CREATE TABLE material_options (
    id SERIAL PRIMARY KEY,
    material_id INTEGER REFERENCES materials(id),
    thickness VARCHAR(20), -- '18mm', '25mm', etc.
    thickness_num INTEGER, -- 18, 25 (for calculations)
    size VARCHAR(50), -- '2440×1220mm'
    price DECIMAL(10,2), -- Price per sheet/unit
    sku VARCHAR(100), -- Supplier SKU
    price_per_sqm DECIMAL(10,2), -- Calculated per square meter
    supplier VARCHAR(100), -- 'Travis Perkins', 'Jewson', etc.
    availability VARCHAR(50), -- 'In Stock', 'Made to Order', etc.
    lead_time VARCHAR(50), -- 'Next Day', '1 Week', etc.
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

**Hardware Table**:
```sql
CREATE TABLE hardware (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL, -- 'HINGE', 'DRAWER_SLIDE', 'HANDLE', 'RAIL'
    type VARCHAR(100), -- 'SOFT_CLOSE', 'STANDARD', 'EURO_HINGE'
    price DECIMAL(10,2),
    unit VARCHAR(50), -- 'Each', 'Pair', 'Set'
    sku VARCHAR(100),
    supplier VARCHAR(100),
    image VARCHAR(500),
    specifications JSONB, -- Detailed specs (load capacity, dimensions, etc.)
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### 8.2 Initial Data Population

**Sheet Materials**:
- MDF (Moisture Resistant MDF, Standard MDF)
- Plywood (Birch, Oak, Poplar)
- Melamine (White, Woodgrain finishes)
- Thicknesses: 6mm, 12mm, 15mm, 18mm, 25mm
- Standard sizes: 2440×1220mm, 1220×1220mm

**Solid Wood**:
- Pine, Poplar, Oak, Maple
- Dimensions: 19×44mm, 44×44mm, 19×94mm, 44×94mm
- Pricing per linear meter

**Hardware**:
- Hinges: Euro hinges, soft-close, standard
- Drawer Slides: Full-extension, soft-close, standard
- Handles: Bar pulls, knobs, finger pulls
- Hanging Rails: Oval rails, round rails, heavy-duty
- Shelf Pins: 5mm pins, spoon pins

**Finishing Materials**:
- Paint: Primer, eggshell, gloss
- Stain: Oil-based, water-based
- Varnish: Polyurethane, lacquer
- Edge Banding: Iron-on, pre-glued

#### 8.3 Pricing Logic

**Regional Pricing**:
- Default: UK pricing (GBP)
- Future: US pricing (USD), EU pricing (EUR)
- Currency conversion with live rates

**Supplier Integration** (Future):
- API integration with suppliers (Travis Perkins, Screwfix, Jewson)
- Real-time pricing and availability
- Stock level indicators
- Direct purchase links

**Pricing Updates**:
- Admin interface to update prices
- Bulk CSV import for price updates
- Price history tracking
- Notify users if saved build price changes significantly

**User Custom Pricing**:
- Users can override default prices
- Saved in localStorage or user profile
- Applies to all calculations
- Reset to defaults option

**Acceptance Criteria**:
- Database contains 100+ materials at launch
- All pricing accurate within 10% of market rates
- Material images displayed correctly
- Fast queries (<100ms for material lookup)
- Admin interface for easy updates
- Export material database to CSV

---

### 9. Cut List Optimization
**Priority**: P1 (Should Have)

Optimize panel cutting to minimize waste and cost.

#### 9.1 Optimization Algorithm

**Goals**:
1. Minimize number of sheets required
2. Minimize material waste
3. Maximize use of off-cuts
4. Respect grain direction
5. Account for saw kerf (blade width)

**Algorithm Options**:

**Greedy Algorithm** (MVP):
- Sort panels by area (largest first)
- Place each panel on first sheet with space
- Simple and fast (O(n²))
- Good enough for most cases

**Guillotine Cut Algorithm** (Phase 2):
- Only straight cuts allowed (realistic for table saw)
- Better optimization than greedy
- Moderate complexity

**2D Bin Packing** (Future):
- Optimal solution
- More complex computation
- May suggest cuts not feasible with table saw

#### 9.2 Cut List Output

**Visual Sheet Layout**:
- 2D diagram of each sheet
- Panels labeled by component name
- Dimensions on each panel
- Grain direction arrows
- Waste areas shaded
- Cut lines marked with kerf width

**Cut List Table**:
- Panel name
- Dimensions (L × W × thickness)
- Quantity
- Material
- Sheet number (which sheet to cut from)
- Grain direction
- Notes (e.g., "cut oversized, trim to fit")

**Cutting Instructions**:
- Sequential cutting order
- Fence settings for table saw
- Safety notes
- Off-cut management tips

#### 9.3 User Options

**Optimization Preferences**:
- Minimize sheets (cost) vs minimize cuts (time)
- Grain direction priority (critical, preferred, any)
- Sheet size availability (2440×1220, 1220×1220, custom)
- Saw kerf width (typically 3mm)

**Manual Overrides**:
- User can manually assign panels to sheets
- Drag-and-drop sheet layout editor
- Lock panel positions
- Add custom notes

**Acceptance Criteria**:
- Optimization reduces waste by 15%+ vs naive layout
- Completes in <3 seconds for typical build
- Visual layout is print-friendly
- Grain direction respected for visible panels
- Cut sequence is logical and safe
- Works for all furniture types

---

### 10. Export & Sharing
**Priority**: P1 (Should Have)

Export designs and share with others.

#### 10.1 Export Formats

**CSV (Material List)**:
- One row per material item
- Columns: Category, Item, Quantity, Unit, Unit Price, Total, SKU, Supplier, Notes
- Compatible with Excel/Google Sheets
- Can be imported into PO systems

**JSON (Configuration)**:
- Complete design configuration
- Can be re-imported to app
- Versioned format (for future compatibility)
- Human-readable formatting

**HTML (Build Plan)**:
- Self-contained HTML file
- Follows woodworking plan style guide
- All sections included
- Interactive features preserved
- Print-optimized

**PDF (Via Browser Print)**:
- User prints HTML to PDF
- Print stylesheet applied
- Page breaks optimized
- Headers/footers

**PNG/JPG (Images)**:
- Download AI-generated images
- Download 3D visualization screenshots
- Download cut list diagrams
- High resolution (300dpi for print)

#### 10.2 Sharing Options

**Share Link**:
- Generate unique URL for build
- Public view mode (read-only)
- Expiration options (7 days, 30 days, never)
- View count tracking
- QR code generation (for mobile sharing)

**Social Media**:
- Pre-formatted share text
- Open Graph tags for rich previews
- Image thumbnail for link previews
- Share to: Facebook, Twitter, Pinterest, Reddit

**Email**:
- "Email this build" button
- Pre-populated email with summary and link
- Attach PDF option
- Invite to collaborate (future)

**Embed Code** (Future):
- iframe embed for blogs/websites
- Responsive embed
- Customizable appearance

#### 10.3 Import

**Import JSON Configuration**:
- Upload previously exported JSON
- Validates structure and version
- Loads into wizard for editing
- Preserves all settings

**Import CSV Material List** (Future):
- Upload custom material list
- Map to database materials
- Override pricing
- Generate build from materials

**Acceptance Criteria**:
- CSV opens correctly in Excel/Sheets
- JSON re-imports without errors
- HTML file works offline
- Share links never break (permanent IDs)
- Social shares have rich previews
- Export completes in <2 seconds
- Download triggers immediately (no popup blockers)

---

### 11. User Accounts (Optional)
**Priority**: P2 (Nice to Have)

Optional user accounts for enhanced features.

#### 11.1 Account Benefits

**Without Account**:
- Use all core features
- Designs saved in browser (localStorage)
- Limited to 5 saved builds
- No sync across devices

**With Account**:
- Unlimited saved builds
- Sync across devices
- Build history and versioning
- Favorites collection
- Custom material pricing synced
- Share builds with collaborators
- Receive build reminders/notifications
- Publish to community gallery

#### 11.2 Authentication

**Sign-Up Options**:
- Email + password
- Google OAuth
- Apple Sign-In
- Magic link (passwordless)

**Security**:
- bcrypt password hashing
- JWT tokens (httpOnly cookies)
- CSRF protection
- Rate limiting on auth endpoints

**Password Reset**:
- Email reset link
- Token expires in 1 hour
- Secure token generation

#### 11.3 User Profile

**Profile Information**:
- Name (optional)
- Email (required)
- Location (for regional pricing)
- Skill level (beginner, intermediate, advanced)
- Preferred units (metric/imperial)
- Profile picture (optional)

**Settings**:
- Email notifications (on/off)
- Default material preferences
- Theme (light/dark mode)
- Language (future)

**Account Actions**:
- Change password
- Update email
- Delete account (GDPR compliance)
- Export all data

#### 11.4 Data Storage

**User Data**:
- Account info in `users` table
- Builds in `builds` table with `user_id` foreign key
- Custom pricing in `user_pricing` table
- Favorites in `user_favorites` table

**Privacy**:
- No tracking without consent
- GDPR-compliant data handling
- Users can export all their data
- Users can delete all their data

**Acceptance Criteria**:
- Sign-up flow in <60 seconds
- Password reset works reliably
- Sync across devices in <5 seconds
- Profile settings persist immediately
- Delete account removes all user data
- No account required for core features

---

### 12. Mobile Experience
**Priority**: P0 (Must Have)

Fully functional mobile experience.

#### 12.1 Mobile Wizard

**Optimizations**:
- Larger touch targets (min 44×44px)
- Simplified step layouts for small screens
- Bottom sheet controls (thumb-friendly)
- Sticky action buttons at bottom
- Swipe gestures for navigation
- Pull-to-refresh

**Input Methods**:
- Number pads for dimensions
- Sliders for ranges (with numeric override)
- Toggle buttons instead of dropdowns
- Material picker with cards (not select)
- Auto-save on input blur

**Progressive Disclosure**:
- Collapsible sections
- Accordion panels
- "Show More" buttons
- Modal overlays for complex options

#### 12.2 Mobile 3D Viewer

**Touch Controls**:
- Pinch to zoom
- Two-finger drag to rotate
- Single finger drag to pan
- Double-tap to reset view

**Performance**:
- Lower polygon count on mobile
- Simplified materials/textures
- 30fps minimum (vs 60fps on desktop)
- Lazy load 3D assets

**Fallback**:
- 2D diagrams if device too weak
- Static images as ultimate fallback

#### 12.3 Mobile Build Plans

**Responsive Layout**:
- Single column layout
- Collapsible sections
- Sticky section nav
- Simplified tables (stacked cells)
- Horizontal scroll for wide tables

**Offline Access**:
- PWA with offline support
- Cache build plans for offline viewing
- Sync when back online
- Offline indicator

#### 12.4 Progressive Web App (PWA)

**PWA Features**:
- "Add to Home Screen" prompt
- App-like experience
- Splash screen
- Standalone mode (no browser UI)
- Push notifications (opt-in)

**Service Worker**:
- Cache app shell
- Cache assets
- Offline fallback page
- Background sync for saves

**Manifest**:
- App name and icons
- Theme color
- Display mode: standalone
- Orientation: any

**Acceptance Criteria**:
- Lighthouse PWA score 90+
- Works offline for cached builds
- Loads in <3 seconds on 3G
- All features functional on mobile
- Touch targets pass accessibility audit
- No horizontal scrolling
- Forms usable with mobile keyboard
- "Add to Home Screen" prompt appears

---

### 13. Accessibility (WCAG 2.1 AA)
**Priority**: P0 (Must Have)

Ensure application is accessible to all users.

#### 13.1 Keyboard Navigation

**Requirements**:
- All interactive elements keyboard accessible
- Logical tab order
- Visible focus indicators (3px outline)
- Skip links ("Skip to main content")
- Keyboard shortcuts for common actions (optional)

**Focus Management**:
- Focus trap in modals
- Return focus after modal close
- Auto-focus first input in wizard steps
- Focus visible indicator meets 3:1 contrast

#### 13.2 Screen Readers

**ARIA Labels**:
- All buttons have descriptive labels
- Form inputs have associated labels
- Dynamic content announces changes
- Role attributes for custom components

**Semantic HTML**:
- Proper heading hierarchy (h1 → h2 → h3)
- Landmark regions (nav, main, aside, footer)
- Lists use ul/ol elements
- Tables use proper table markup

**Alt Text**:
- All images have descriptive alt text
- Decorative images have empty alt=""
- Icon buttons have aria-label
- Complex diagrams have detailed descriptions

#### 13.3 Color & Contrast

**Contrast Ratios**:
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- Interactive elements: 3:1 minimum
- Focus indicators: 3:1 minimum

**Color Independence**:
- Information not conveyed by color alone
- Icons accompany color-coded elements
- Patterns/textures for differentiation
- Text labels for all status indicators

#### 13.4 Responsive Text

**Text Scaling**:
- Support 200% zoom without horizontal scroll
- Relative units (em, rem) not pixels
- Line height 1.5 minimum for body text
- Paragraph width max 80 characters

**Font Requirements**:
- Minimum 16px base font size
- Readable font families (no decorative for body)
- Medium-weight text (400) minimum
- Sufficient spacing between lines

#### 13.5 Reduced Motion

**Respect Preferences**:
```css
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
}
```

**Alternative UI**:
- Crossfade instead of slide animations
- Instant transitions instead of smooth scroll
- Static images instead of animated loading

#### 13.6 Testing & Compliance

**Tools**:
- axe DevTools (automated testing)
- NVDA/JAWS screen reader testing
- Keyboard-only navigation testing
- Color contrast analyzer

**Acceptance Criteria**:
- WCAG 2.1 AA compliant
- Zero critical axe violations
- Keyboard navigation completes all tasks
- Screen reader announces all content properly
- Passes manual accessibility audit
- All colors meet contrast ratios
- Forms have proper labels and error messages

---

## Technical Architecture

### Technology Stack

**Frontend**:
- **Framework**: React 18 (functional components + hooks)
- **Language**: TypeScript 5.0+ (strict mode)
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom library (CVA-based)
- **State Management**: Zustand (lightweight, simple)
- **Routing**: React Router v6
- **3D Visualization**: Three.js + @react-three/fiber
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios with interceptors

**Backend**:
- **Runtime**: Node.js 20 LTS
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL 16
- **ORM**: Prisma (type-safe queries)
- **Authentication**: JWT (httpOnly cookies)
- **File Storage**: Local FS (dev), Cloudinary (prod)
- **API Design**: RESTful JSON API

**AI Services**:
- **Prompt Generation**: OpenRouter (Claude Sonnet 3.5)
- **Image Generation**: OpenRouter (Gemini 2.5 Flash Image)

**Development Tools**:
- **Package Manager**: npm
- **Linting**: ESLint + Prettier
- **Testing**: Vitest (unit), Playwright (e2e)
- **Git Hooks**: Husky + lint-staged
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (frontend + serverless), Railway (PostgreSQL)

### System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                       CLIENT LAYER                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │   React     │  │   Zustand   │  │  Three.js   │    │
│  │ Components  │  │    Store    │  │  Renderer   │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
│           │               │                 │            │
│           └───────────────┴─────────────────┘            │
│                           │                               │
└───────────────────────────┼───────────────────────────────┘
                            │ HTTPS
┌───────────────────────────┼───────────────────────────────┐
│                      API LAYER                            │
│  ┌─────────────────────────────────────────────────┐    │
│  │              Express REST API                    │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐     │    │
│  │  │  Builds  │  │Materials │  │   AI     │     │    │
│  │  │  Router  │  │  Router  │  │ Router   │     │    │
│  │  └──────────┘  └──────────┘  └──────────┘     │    │
│  └─────────────────────────────────────────────────┘    │
│           │               │                 │            │
└───────────┼───────────────┼─────────────────┼────────────┘
            │               │                 │
   ┌────────┘               │                 └──────────┐
   │                        │                            │
┌──┴─────────────┐  ┌──────┴────────┐  ┌───────────────┴────┐
│   PostgreSQL   │  │   Cloudinary  │  │   OpenRouter API   │
│   (Builds,     │  │   (Images)    │  │  (AI Generation)   │
│   Materials)   │  └───────────────┘  └────────────────────┘
└────────────────┘
```

### Data Flow

**Design Creation Flow**:
```
User Input → Wizard Component → Zustand Store → 3D Renderer
                                      ↓
                                 Validation
                                      ↓
                                Cost Calculator
                                      ↓
                                 Save Button
                                      ↓
                              POST /api/builds
                                      ↓
                              Database Insert
                                      ↓
                              Build ID returned
```

**AI Image Generation Flow**:
```
Build Config → AI Prompt Generator → OpenRouter API
                                           ↓
                                  Base64 Image Data
                                           ↓
                                    Save to Disk
                                           ↓
                                  Update Build Record
                                           ↓
                                  Display in Gallery
```

**Build Plan Export Flow**:
```
Build ID → Fetch from Database → Template Engine → HTML Generation
                                                          ↓
                                                   Add CSS/JS
                                                          ↓
                                                   Add Images
                                                          ↓
                                                Download to User
```

### Security Architecture

**Authentication Flow**:
```
Login Request → Express Middleware → Validate Credentials
                                            ↓
                                     Generate JWT
                                            ↓
                                   Set httpOnly Cookie
                                            ↓
                                   Return User Data
```

**Authorization**:
- JWT stored in httpOnly cookie (XSS protection)
- CSRF token in separate cookie
- All API routes check JWT validity
- User can only modify their own builds
- Admin role for material database management

**Data Validation**:
- Zod schemas on frontend and backend
- Prisma runtime validation
- SQL injection prevention (parameterized queries)
- XSS prevention (React escaping + DOMPurify)
- Rate limiting on API endpoints (express-rate-limit)

### Performance Optimization

**Frontend**:
- Code splitting (React.lazy)
- Route-based splitting
- Tree shaking (Vite)
- Image optimization (Cloudinary transforms)
- Service worker caching (Workbox)
- Memoization (React.memo, useMemo, useCallback)
- Virtual scrolling for long lists (react-window)
- Debounced inputs (150ms)

**Backend**:
- Database connection pooling
- Query optimization (indexes on foreign keys, search fields)
- Response compression (gzip)
- HTTP caching headers
- Cloudinary CDN for images
- Redis caching (future)

**3D Rendering**:
- Level of detail (LOD) system
- Frustum culling
- Lazy loading of 3D assets
- Lower poly count on mobile
- GPU instancing for repeated elements

**Targets**:
- First Contentful Paint: <1.5s
- Time to Interactive: <3.5s
- Lighthouse Performance Score: 90+
- Lighthouse PWA Score: 90+
- Largest Contentful Paint: <2.5s
- Cumulative Layout Shift: <0.1

---

## Design System

### Color Palette

**Primary Colors**:
```css
--primary-50: #f0f9ff;
--primary-100: #e0f2fe;
--primary-200: #bae6fd;
--primary-300: #7dd3fc;
--primary-400: #38bdf8;
--primary-500: #0ea5e9; /* Main primary */
--primary-600: #0284c7;
--primary-700: #0369a1;
--primary-800: #075985;
--primary-900: #0c4a6e;
```

**Furniture Type Colors**:
```css
--wardrobe-color: #3b82f6; /* Blue */
--desk-color: #10b981; /* Green */
--bookshelf-color: #f59e0b; /* Amber */
--cabinet-color: #8b5cf6; /* Purple */
```

**Functional Colors**:
```css
--success: #10b981;
--warning: #f59e0b;
--error: #ef4444;
--info: #3b82f6;
```

**Neutral Palette**:
```css
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;
```

### Typography

**Font Stack**:
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto',
             'Helvetica Neue', Arial, sans-serif;
```

**Type Scale**:
```css
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */
--text-5xl: 3rem;      /* 48px */
```

**Font Weights**:
```css
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
--font-extrabold: 800;
```

### Spacing Scale

```css
--space-0: 0;
--space-1: 0.25rem;  /* 4px */
--space-2: 0.5rem;   /* 8px */
--space-3: 0.75rem;  /* 12px */
--space-4: 1rem;     /* 16px */
--space-5: 1.25rem;  /* 20px */
--space-6: 1.5rem;   /* 24px */
--space-8: 2rem;     /* 32px */
--space-10: 2.5rem;  /* 40px */
--space-12: 3rem;    /* 48px */
--space-16: 4rem;    /* 64px */
--space-20: 5rem;    /* 80px */
```

### Component Library (16 Components)

**Atomic Components**:
1. Button (8 variants, 4 sizes)
2. Input (text, number, email, with icons)
3. Select (dropdown with groups)
4. Badge (6 variants, 3 sizes)
5. Card (5 variants, sub-components)
6. Checkbox (styled with label)
7. Radio (styled with label)
8. Spinner (3 sizes)
9. FormField (label + input + error)

**Molecule Components**:
10. ButtonGroup (single/multi-select)

**Advanced Components**:
11. Modal (5 sizes, backdrop, animations)
12. Drawer (left/right side panel)
13. Dropdown (menu with positioning)
14. ProgressStepper (wizard navigation)
15. Carousel (image gallery)
16. Tooltip (hover/focus tooltips)

All components:
- Built with TypeScript + CVA
- Fully accessible (WCAG 2.1 AA)
- Mobile-optimized
- Dark mode support (future)
- Storybook documentation

---

## API Specifications

### Base URL

- **Development**: `http://localhost:3001/api`
- **Production**: `https://api.furniturebuilder.com/api`

### Authentication

**Headers**:
```
Authorization: Bearer <jwt_token>
```

**Cookies** (httpOnly):
```
auth_token=<jwt>; HttpOnly; Secure; SameSite=Strict
```

### Endpoints

#### Builds

**GET /api/builds**
- Description: Get all builds (with optional filters)
- Query Params:
  - `type`: Furniture type (wardrobe, desk, bookshelf)
  - `limit`: Number of results (default 50)
  - `offset`: Pagination offset
  - `sort`: Sort field (created_at, cost, name)
  - `order`: Sort order (asc, desc)
- Response: `{ builds: Build[], total: number }`

**GET /api/builds/:id**
- Description: Get specific build by ID
- Response: `{ build: Build }`

**POST /api/builds**
- Description: Create new build
- Body: `{ name, furnitureType, configuration, costs, materials }`
- Response: `{ build: Build }`

**PUT /api/builds/:id**
- Description: Update existing build
- Body: Partial build object
- Response: `{ build: Build }`

**DELETE /api/builds/:id**
- Description: Delete build
- Response: `{ success: boolean }`

#### Materials

**GET /api/materials**
- Description: Get all materials
- Query Params:
  - `category`: Material category filter
  - `type`: Material type filter
- Response: `{ materials: Material[] }`

**GET /api/materials/:id**
- Description: Get specific material with options
- Response: `{ material: Material, options: MaterialOption[] }`

**GET /api/materials/sheet-goods**
- Description: Get carcass materials with pricing
- Response: `{ materials: Material[] }` (with embedded options)

#### AI Generation

**POST /api/generate-prompt**
- Description: Generate image prompt from build config
- Body: `{ buildId, furnitureType, configuration, materials }`
- Response: `{ prompt: string }`

**POST /api/generate-image**
- Description: Generate AI image from prompt
- Body: `{ buildId, prompt, style?, size? }`
- Response: `{ imageUrl: string, prompt: string }`

#### Export

**GET /api/builds/:id/export**
- Description: Export build as HTML plan
- Query Params:
  - `format`: html, json, csv
- Response: HTML file or JSON data

**POST /api/builds/:id/share**
- Description: Generate shareable link
- Body: `{ expiresIn?: number }`
- Response: `{ shareUrl: string, shareId: string }`

#### Users (Optional)

**POST /api/auth/register**
- Description: Register new user
- Body: `{ email, password, name? }`
- Response: `{ user: User, token: string }`

**POST /api/auth/login**
- Description: Login user
- Body: `{ email, password }`
- Response: `{ user: User, token: string }`

**POST /api/auth/logout**
- Description: Logout user (clear cookie)
- Response: `{ success: boolean }`

**GET /api/user/profile**
- Description: Get current user profile
- Response: `{ user: User }`

**PUT /api/user/profile**
- Description: Update user profile
- Body: Partial user object
- Response: `{ user: User }`

### Error Responses

**Standard Error Format**:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid furniture type",
    "details": {
      "field": "furnitureType",
      "expected": "wardrobe | desk | bookshelf"
    }
  }
}
```

**HTTP Status Codes**:
- 200: Success
- 201: Created
- 400: Bad Request (validation error)
- 401: Unauthorized (auth required)
- 403: Forbidden (insufficient permissions)
- 404: Not Found
- 409: Conflict (duplicate resource)
- 429: Too Many Requests (rate limit)
- 500: Internal Server Error

---

## Testing Strategy

### Unit Tests (Vitest)

**Coverage Targets**:
- Utilities: 100%
- Models: 90%
- Components: 80%
- Overall: 85%

**Test Files**:
- `*.test.ts` for utilities
- `*.test.tsx` for components
- Co-located with source files

**Example Tests**:
- BuildModel cost calculations
- Configuration validators
- Currency formatters
- Material price lookups
- Cut list optimization

### Integration Tests (Playwright)

**Critical User Flows**:
1. Complete wardrobe design wizard
2. Save and load build
3. Generate AI image
4. Export build plan (HTML, CSV)
5. Share build via link
6. Browse and filter gallery
7. Customize existing build

**Test Scenarios**:
- Happy path (success)
- Error handling (network failures)
- Edge cases (extreme dimensions)
- Browser compatibility (Chrome, Firefox, Safari)
- Mobile responsiveness (various viewports)

### Visual Regression Tests (Percy/Chromatic)

**Components to Test**:
- All 16 UI components in all variants
- Wizard steps at various states
- Build gallery grid
- 3D visualization views
- Cost calculator
- Build plan sections

### Accessibility Tests

**Tools**:
- axe-core (automated)
- Lighthouse (audits)
- Manual keyboard testing
- Manual screen reader testing (NVDA/JAWS)

**Test Cases**:
- All interactive elements keyboard accessible
- Focus indicators visible
- Color contrast meets WCAG AA
- Alt text on images
- Form labels present
- ARIA attributes correct

### Performance Tests

**Tools**:
- Lighthouse (performance score)
- WebPageTest (real-world metrics)
- Chrome DevTools Performance profiler

**Metrics**:
- First Contentful Paint: <1.5s
- Time to Interactive: <3.5s
- 3D rendering: 60fps on desktop, 30fps on mobile
- API response times: <500ms (p95)
- Database query times: <100ms (p95)

### Load Tests (k6)

**Scenarios**:
- 100 concurrent users browsing gallery
- 50 concurrent users creating designs
- 20 concurrent AI image generations
- Spike test: 0 → 500 users in 1 minute

**Targets**:
- API response time p95: <1000ms
- Error rate: <1%
- Database CPU: <70%

---

## Deployment

### Environments

**Development**:
- Local Docker Compose setup
- Hot module replacement
- Debug logging
- Sample data seeded

**Staging**:
- Deployed to Vercel Preview
- PostgreSQL on Railway (staging DB)
- AI generation enabled (lower quality)
- Test data only

**Production**:
- Deployed to Vercel
- PostgreSQL on Railway (production DB)
- Cloudinary for image hosting
- Full AI generation (high quality)
- Analytics enabled
- Error tracking (Sentry)

### CI/CD Pipeline (GitHub Actions)

**On Pull Request**:
1. Lint (ESLint + Prettier)
2. Type check (TypeScript)
3. Unit tests (Vitest)
4. Integration tests (Playwright)
5. Build (Vite)
6. Deploy to Vercel Preview
7. Visual regression tests (Percy)

**On Merge to Main**:
1. All PR checks
2. Deploy to Vercel Production
3. Database migration (Prisma)
4. Smoke tests on production
5. Notify team (Slack)

### Database Migrations

**Prisma Migrate**:
- Schema defined in `prisma/schema.prisma`
- Migrations in `prisma/migrations/`
- Run on deploy: `prisma migrate deploy`
- Rollback strategy: Database backups + revert migration

**Backup Strategy**:
- Automated daily backups (Railway)
- Pre-deployment backup
- 30-day retention
- Test restore process monthly

### Monitoring

**Uptime Monitoring**:
- Pingdom: Check homepage every 1 minute
- Alerts: Email + Slack on downtime

**Error Tracking**:
- Sentry: Capture frontend and backend errors
- Grouping and deduplication
- Slack alerts for critical errors

**Performance Monitoring**:
- Vercel Analytics: Core Web Vitals
- Database monitoring: Railway metrics
- Custom metrics: API response times, AI generation success rate

**Logs**:
- Vercel logs for API functions
- Database query logs (slow queries)
- AI generation logs (success/failure, latency)

---

## Future Roadmap

### Phase 1 (MVP) - Q1 2026

**Core Features**:
- ✅ Furniture type selection (wardrobe, desk)
- ✅ Interactive design wizards
- ✅ 3D visualization (CSS-based)
- ✅ Cost calculator
- ✅ Build gallery (pre-designed builds)
- ✅ Material database
- ✅ AI image generation
- ✅ Export to HTML/CSV/JSON
- ✅ Mobile-responsive design

**Technical**:
- ✅ React + TypeScript + Vite
- ✅ PostgreSQL database
- ✅ Express API
- ✅ Deployed to Vercel

### Phase 2 - Q2 2026

**Enhanced Visualization**:
- Three.js realistic 3D rendering
- Multiple camera angles
- Material textures and lighting
- VR preview (optional)

**Cut List Optimization**:
- Advanced 2D bin packing algorithm
- Visual sheet layout editor
- Grain direction optimization
- Print-friendly cut diagrams

**Bookshelf Builder**:
- Bookshelf wizard (4 steps)
- Open vs closed shelving
- Adjustable shelf configurations

**User Accounts**:
- Optional sign-up/login
- Save unlimited builds
- Sync across devices
- Build history and versioning

### Phase 3 - Q3 2026

**Community Features**:
- Publish builds to community gallery
- User ratings and reviews
- Follow other builders
- Comment on builds

**Advanced AI**:
- Multiple image generations per build
- Style transfer (apply finishes to renders)
- Video walkthroughs (AI-generated)
- 360° product views

**Collaboration**:
- Share builds with edit access
- Real-time co-editing (like Figma)
- Comments and feedback on builds
- Version control (track changes)

### Phase 4 - Q4 2026

**Kitchen Cabinet Builder**:
- Base and wall cabinet wizard
- Appliance integration
- Corner solutions
- Island configurations

**Bathroom Vanity Builder**:
- Custom vanity wizard
- Sink cutout options
- Mirror and lighting integration

**Supplier Integration**:
- Real-time pricing from suppliers
- Stock availability checks
- Direct purchase links
- Affiliate partnerships

**Mobile App**:
- Native iOS and Android apps
- Augmented reality (AR) preview
- In-app camera for measurements
- Offline mode

### Phase 5 - 2027

**Professional Tier**:
- Advanced customization options
- White-label for contractors
- Client collaboration tools
- Project management features
- Invoice generation

**Manufacturing Integration**:
- Export to CNC machine formats
- Send cut lists to lumber yards
- Order pre-cut materials
- Partner with cabinet makers

**AI Assistant**:
- Chatbot for design guidance
- Voice commands
- Design suggestions based on room scan
- Accessibility improvements

---

## Success Metrics (KPIs)

### User Engagement

- **Monthly Active Users (MAU)**: 10,000 by end of Year 1
- **Wizard Completion Rate**: 70%+ of started designs completed
- **Average Session Duration**: 15+ minutes
- **Return User Rate**: 40%+ of users return within 30 days
- **Mobile Usage**: 40%+ of sessions on mobile devices

### Product Quality

- **User Satisfaction (CSAT)**: 4.5+ stars (out of 5)
- **AI Image Approval**: 85%+ of generated images rated "good" or better
- **Lighthouse Performance**: 90+ score
- **Lighthouse Accessibility**: 95+ score
- **Crash-Free Rate**: 99.5%+

### Business Metrics

- **Conversion to Export**: 50%+ of completed designs exported
- **Share Rate**: 20%+ of builds shared via link
- **Supplier Referrals**: 1000+ clicks to supplier links per month
- **Community Builds**: 500+ user-published builds by end of Year 1

### Technical Performance

- **Page Load Time (P95)**: <3 seconds
- **API Response Time (P95)**: <500ms
- **Uptime**: 99.9%
- **Error Rate**: <0.1%
- **AI Generation Success Rate**: 95%+

---

## Open Questions & Decisions Needed

### Design Decisions

1. **Should we support imperial units (inches/feet)?**
   - Recommendation: Yes, add unit toggle in settings (Phase 2)

2. **Dark mode support?**
   - Recommendation: Yes, but Phase 2 (CSS variable-based theming)

3. **Multiple language support?**
   - Recommendation: English only for MVP, add i18n in Phase 3

### Technical Decisions

4. **Three.js vs CSS 3D for visualization?**
   - Recommendation: CSS 3D for MVP (faster dev), Three.js in Phase 2

5. **Self-hosted AI models vs API?**
   - Recommendation: OpenRouter API for MVP (faster), evaluate self-hosting in Phase 3

6. **PostgreSQL vs MongoDB?**
   - Recommendation: PostgreSQL (relational data model fits better)

7. **Serverless (Vercel) vs traditional hosting?**
   - Recommendation: Vercel serverless (simpler, cheaper for MVP)

### Product Decisions

8. **Free forever or freemium model?**
   - Recommendation: Free for core features, premium tier in Phase 4 (white-label, advanced features)

9. **User accounts required or optional?**
   - Recommendation: Optional (localStorage for guests, database for accounts)

10. **Moderation for community builds?**
    - Recommendation: Manual review for first 100 builds, then automated + community reporting

---

## Appendix

### Glossary

- **Carcass**: The box structure of a cabinet (sides, top, bottom, back)
- **Face Frame**: Optional decorative frame on front of cabinet
- **Pocket Hole**: Angled screw hole for joining wood (Kreg jig)
- **Dado**: Groove cut in wood to accept shelf or panel
- **Rabbet**: Notch cut along edge of panel
- **Edge Banding**: Veneer tape applied to cover raw plywood edges
- **Grain Direction**: Orientation of wood fibers (important for appearance and strength)
- **Kerf**: Width of material removed by saw blade (typically 3mm)
- **MDF**: Medium Density Fiberboard (engineered wood)
- **Plywood**: Layered wood sheets glued together
- **Melamine**: MDF/particleboard with plastic laminate surface

### References

- WCAG 2.1 Guidelines: https://www.w3.org/WAI/WCAG21/quickref/
- React Three Fiber Docs: https://docs.pmnd.rs/react-three-fiber
- Prisma Docs: https://www.prisma.io/docs
- Tailwind CSS v4: https://tailwindcss.com/docs
- OpenRouter API: https://openrouter.ai/docs

---

## Document Approval

**Author**: Product Team
**Reviewers**: Engineering, Design, Business
**Status**: Draft - Awaiting Approval
**Version**: 1.0
**Last Updated**: November 11, 2025

**Sign-Off**:
- [ ] Product Manager
- [ ] Engineering Lead
- [ ] Design Lead
- [ ] Business Stakeholder

---

**END OF DOCUMENT**
