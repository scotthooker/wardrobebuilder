# SketchUp Export Guide 📐

## Overview

The Custom Furniture Builder now supports **SketchUp 3D model export**! Convert your wardrobe and desk designs into fully parametric SketchUp models with a single click.

### What You Get

- **Full 3D Model**: Your furniture design as a complete SketchUp model
- **Tag Organization**: Toggle visibility of doors, drawers, shelves, hardware, etc.
- **Accurate Dimensions**: All measurements match your configuration exactly
- **Materials Applied**: Colors and materials pre-applied
- **Professional Quality**: Ready for presentations, documentation, or construction

---

## Quick Start (3 Steps)

### Step 1: Design Your Furniture

Complete your wardrobe or desk design in the web app:
- Set dimensions
- Configure carcasses and sections
- Add interior features (shelves, rails, drawers)
- Choose door styles
- Save your build

### Step 2: Export to SketchUp

1. Open your build (from Build Gallery or after saving)
2. Click the **"Export"** button
3. Select **"Export to SketchUp"** (blue box icon)
4. A Ruby script file will download (e.g., `My_Wardrobe_build_123.rb`)

### Step 3: Run in SketchUp

1. **Open SketchUp** (Free, Make, or Pro version)
2. **Open Ruby Console**: `Window > Ruby Console`
3. **Load the script**: Copy and paste this entire script into the console
4. **Press Enter**
5. **Wait 2-15 seconds** - Your 3D model will appear!

**That's it!** 🎉

---

## Detailed Instructions

### Opening SketchUp Ruby Console

**Windows**:
- Open SketchUp
- Click `Window` → `Ruby Console`
- A small window will appear at the bottom

**Mac**:
- Open SketchUp
- Click `Window` → `Ruby Console`
- Console appears as a floating panel

### Loading the Script

**Method 1: Copy & Paste (Recommended)**

1. Open the downloaded `.rb` file in a text editor (Notepad, TextEdit, VS Code)
2. Select all text (Ctrl+A / Cmd+A)
3. Copy (Ctrl+C / Cmd+C)
4. Click inside the Ruby Console
5. Paste (Ctrl+V / Cmd+V)
6. Press Enter

**Method 2: Load File**

```ruby
# In Ruby Console, type:
load '/path/to/your/script.rb'
```

Replace `/path/to/your/script.rb` with the actual path to your downloaded file.

### What Happens

When the script runs, you'll see:
1. Console output showing progress
2. Tags created (check `Window > Tags`)
3. Your furniture model appears in the viewport
4. Success message in console

**Example Console Output**:
```
✓ Furniture created successfully!
  Name: Custom Wardrobe
  Type: wardrobe
  Dimensions: 2400mm × 2370mm × 600mm

Use the Tags panel (Window > Tags) to show/hide components!
```

---

## Using Tags (Visibility Control)

Tags allow you to show/hide different parts of your model.

### Opening the Tags Panel

`Window > Tags` (or `Tags` icon in the toolbar)

### Default Tag Visibility

When your model generates, these tags are created:

| Tag | Default | Purpose |
|-----|---------|---------|
| `{Name}_Body` | ✅ Visible | Carcass structure (always on) |
| `{Name}_Doors` | ❌ Hidden | Doors (hide to see inside!) |
| `{Name}_Drawers` | ✅ Visible | Drawer boxes |
| `{Name}_Shelves` | ✅ Visible | Shelving |
| `{Name}_Rails` | ✅ Visible | Hanging rails |
| `{Name}_Hardware` | ✅ Visible | Hinges, handles, etc. |
| `{Name}_Back` | ❌ Hidden | Back panel |

### How to Toggle Tags

1. Open Tags panel (`Window > Tags`)
2. Click the eye icon (👁️) next to any tag
3. The component will show or hide
4. **Tip**: Hide doors to see interior configuration!

---

## Exporting from SketchUp

Once you have your 3D model in SketchUp, you can export it to various formats:

### Export to .SKP (Native SketchUp)

`File > Save` or `File > Save As`

- **Use case**: Share with other SketchUp users, reopen later
- **Preserves**: All tags, materials, components

### Export to STL (3D Printing / CNC)

`File > Export > 3D Model > STL`

- **Use case**: 3D printing, CNC machining
- **Preserves**: Geometry only (no colors)
- **Settings**: Check "Export selected only" to export specific parts

### Export to Collada (.dae)

`File > Export > 3D Model > Collada (.dae)`

- **Use case**: Other 3D software (Blender, Maya, 3ds Max)
- **Preserves**: Geometry, materials, hierarchy

### Export to DWG/DXF (AutoCAD)

`File > Export > 3D Model > DWG/DXF`

- **Use case**: Contractors, architects, CAD software
- **Preserves**: Geometry, tags (as layers)

### Export to OBJ

`File > Export > 3D Model > OBJ`

- **Use case**: Unity, Unreal Engine, game engines
- **Preserves**: Geometry, materials (separate .mtl file)

---

## Modifying the Model

Your generated model is fully editable in SketchUp:

### Common Modifications

**Change Dimensions**:
1. Select a panel/component
2. Use the `Tape Measure` tool to verify size
3. Use `Scale` tool to resize (careful with proportions!)
4. Or use `Push/Pull` tool to adjust thickness

**Add Details**:
1. Double-click to enter a group/component
2. Use SketchUp drawing tools to add features
3. Examples: Add trim, decorative details, hardware

**Change Materials**:
1. Open Materials panel (`Window > Materials`)
2. Select a face
3. Click a material to apply
4. Or use Paint Bucket tool

**Rearrange Sections**:
1. Select a carcass or section group
2. Use `Move` tool (M key) to reposition
3. Hold Shift to constrain axis

### Best Practices

- **Always work inside groups/components** - Double-click to enter, Esc to exit
- **Don't explode groups** - Keep the organization intact
- **Save incremental versions** - `File > Save As` with version numbers
- **Use scenes** - Save different views (doors open/closed, etc.)

---

## Creating Scenes (Saved Views)

Scenes let you save different views of your model (e.g., with/without doors).

### How to Create a Scene

1. **Set up the view**:
   - Rotate/zoom to desired angle
   - Toggle tags (e.g., hide doors to show interior)

2. **Create the scene**:
   - `View > Animation > Add Scene` (or `+` icon in Scenes panel)
   - Name it (e.g., "Front View - Doors Closed", "Interior View")

3. **Switch between scenes**:
   - Click scene tabs at the top
   - Or use `View > Animation > Play` to animate between them

### Recommended Scenes

Create these scenes for comprehensive documentation:

1. **"Front View - Closed"**: Doors visible, front angle
2. **"Interior View"**: Doors hidden, front angle
3. **"Exploded View"**: All components slightly separated
4. **"Top View"**: Plan view showing layout
5. **"Perspective"**: 3/4 view showing depth

---

## Troubleshooting

### Script Doesn't Run

**Problem**: Nothing happens after pressing Enter

**Solutions**:
1. Check for error messages in Ruby Console (red text)
2. Ensure you copied the **entire** script (including first and last lines)
3. Try closing and reopening SketchUp
4. Make sure you're using SketchUp 2020 or later

### Geometry Looks Wrong

**Problem**: Panels missing, dimensions incorrect

**Solutions**:
1. Check that your original configuration is valid
2. Re-export from the web app
3. Verify units: The script uses millimeters internally
4. Check console for warnings about skipped components

### Tags Not Working

**Problem**: Can't find tags or eye icon doesn't work

**Solutions**:
1. Make sure you're looking at `Window > Tags` (not Layers in old versions)
2. Tags are called "Layers" in SketchUp versions before 2020
3. Try `Window > Layers` if you have an older version

### Script is Slow

**Problem**: Takes more than 30 seconds to generate

**Solutions**:
1. This is normal for complex builds (many carcasses, shelves, doors)
2. Be patient - let it complete
3. Consider simplifying the design if necessary

### Model is Too Large

**Problem**: Model file size is huge (>50MB)

**Solutions**:
1. Use `Window > Model Info > Statistics > Purge Unused`
2. This removes unused materials, components
3. Save as a new file

---

## Advanced Tips

### Measuring in SketchUp

1. Select the `Tape Measure` tool (T key)
2. Click two points to measure distance
3. Measurement displays in bottom-right corner
4. Use this to verify dimensions match your design

### Generating Cut Lists

SketchUp has plugins for generating cut lists:

1. **CutList Bridge** (free extension)
2. **OpenCutList** (free extension)
3. These extract dimensions for all panels

**Installation**:
1. `Window > Extension Warehouse`
2. Search for "CutList"
3. Install and follow plugin instructions

### Creating Exploded Views

Exploded views show how components fit together:

1. Select all groups/components
2. Use `Move` tool with Ctrl/Cmd held down (creates copy)
3. Move each component away from center
4. Or use "Explode View" plugin from Extension Warehouse

### Exporting 2D Plans (SketchUp Pro Only)

If you have SketchUp Pro:

1. Open your model
2. Go to `File > Export > PDF`
3. Choose view (Front, Side, Top)
4. Export to PDF for printing

### Animation

Create animated walkthroughs:

1. Create multiple scenes
2. `View > Animation > Play`
3. SketchUp transitions between scenes
4. Export animation: `File > Export > Animation > Video`

---

## Frequently Asked Questions

### Q: Do I need SketchUp Pro?

**A**: No! SketchUp Free (web version) and SketchUp Make work perfectly. You can download SketchUp Free at https://www.sketchup.com/

### Q: Can I edit the Ruby script?

**A**: Yes! The script is plain text. If you know Ruby, you can modify materials, dimensions, or add features. Just be careful with syntax.

### Q: Will this work on mobile?

**A**: No. SketchUp Free (web) doesn't support Ruby scripts. You need the desktop version.

### Q: Can I share the .skp file with contractors?

**A**: Yes! They can open it with SketchUp Free Viewer (no account needed) or any SketchUp version.

### Q: How do I get help with SketchUp?

**A**:
- **SketchUp Help**: https://help.sketchup.com/
- **Community Forum**: https://forums.sketchup.com/
- **YouTube Tutorials**: Search "SketchUp basics"

### Q: Can I import this into other software?

**A**: Yes! Export from SketchUp as:
- **.dae** (Collada) → Blender, Maya, 3ds Max
- **.obj** → Unity, Unreal, game engines
- **.dwg** → AutoCAD, Revit
- **.stl** → Fusion 360, Solidworks, 3D printers

### Q: What if I don't have SketchUp installed?

**A**:
1. Go to https://www.sketchup.com/
2. Click "Download" → "SketchUp Free" (web version, no install)
3. Or download "SketchUp for Desktop" (free trial, then $119/year for Pro)
4. Create a free Trimble account
5. Ruby Console is available in desktop versions only

### Q: Is the generated model accurate?

**A**: Yes! All dimensions are mathematically precise, matching your configuration exactly (±1mm tolerance due to SketchUp rendering).

---

## Example Workflow

Here's a complete workflow from design to cut list:

### 1. Design Phase
- Create wardrobe in web app
- Dimensions: 2400×2370×600mm
- 3 sections, 8 carcasses total
- Hinged doors, shelves, hanging rails
- Save: "Master Bedroom Wardrobe"

### 2. Export Phase
- Click Export → Export to SketchUp
- Download: `Master_Bedroom_Wardrobe_build_45.rb`

### 3. SketchUp Phase
- Open SketchUp
- Ruby Console → Paste script → Enter
- Model generates in 8 seconds
- Save as: `master_bedroom_wardrobe_v1.skp`

### 4. Review Phase
- Hide doors (toggle `Wardrobe_Doors` tag)
- Verify interior layout
- Check measurements with Tape Measure tool
- Create scenes: "Closed", "Open", "Interior"

### 5. Refinement Phase (Optional)
- Add decorative trim
- Adjust shelf spacing
- Add LED channel detail
- Change door material to wood texture
- Save as: `master_bedroom_wardrobe_v2.skp`

### 6. Documentation Phase
- Export to PDF (Pro only) or screenshot scenes
- Generate cut list with CutList plugin
- Export to .dwg for contractor

### 7. Construction Phase
- Print cut list
- Use SketchUp model on tablet in workshop
- Measure against model as you build
- Toggle tags to verify assembly steps

---

## Support

### Having Issues?

1. **Check the Troubleshooting section** above
2. **Re-export from the web app** (might have been a temporary glitch)
3. **Try a different SketchUp version** (Free vs Pro, different year)
4. **Report the issue**: Contact support with:
   - Build ID
   - Error messages (copy from Ruby Console)
   - SketchUp version
   - Operating system

### Feature Requests

Want something added to the export?
- Multi-color materials
- Hardware details (screws, hinges)
- Assembly animation
- More door styles

Let us know! We're actively developing this feature.

---

## What's Next?

### Coming Soon (Phase 2)

- ✅ **Sliding doors** - Currently generates hinged doors only
- ✅ **Drawer internals** - Drawer boxes, dividers
- ✅ **Hardware placement** - Exact hinge positions, handles
- ✅ **Material textures** - Wood grain, realistic finishes
- ✅ **Desk export** - Full desk support (Phase 3)
- ✅ **Bookshelf export** - Bookshelf support (Phase 4)
- ✅ **Scene generation** - Pre-configured views in .skp file
- ✅ **Assembly instructions** - Step-by-step animated assembly

### Future Features

- **Real-time sync**: Edit in SketchUp, updates web app
- **MCP integration**: Live SketchUp control from Claude
- **Parametric components**: Change dimensions in SketchUp, model updates
- **Bill of materials**: Auto-generated cut lists in SketchUp
- **CNC export**: G-code generation for CNC machines

---

## License & Credits

**SketchUp** is a trademark of Trimble Inc.

The Ruby scripts generated by this application use the official SketchUp Ruby API and are compatible with:
- SketchUp Free (Web)
- SketchUp Free (Desktop)
- SketchUp Pro
- SketchUp Make (legacy)

**Versions tested**:
- SketchUp 2024
- SketchUp 2023
- SketchUp 2022

---

**Happy Building!** 🔨

If you create something amazing with this export feature, share it with us! We'd love to see your designs.

---

**Version**: 1.0 (MVP - Phase 1)
**Last Updated**: November 11, 2025
**Supported Furniture Types**: Wardrobe (complete), Desk (coming Phase 3)
