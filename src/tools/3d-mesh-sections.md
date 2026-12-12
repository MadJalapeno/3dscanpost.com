---
layout: article.njk
title: "3D Mesh Sections | Free Scan to STEP Surfaces | 3DScanPost"
breadcrumb: "3D Mesh Sections"
description: "Free tool that cuts a 3D scan into sections and saves them as STEP surfaces for SolidWorks or any CAD: parallel sections, radial planes or rings."
permalink: /tools/3d-mesh-sections/
tags: indexable
cta: download
parent:
  name: Free Tools
  url: /tools/
schema: software
---

# 3D Mesh Sections

**3D Mesh Sections** cuts a 3D scan into sections and saves them as STEP surfaces you can import straight into CAD. Instead of tracing over a mesh by hand, you get clean flat or cylindrical surfaces with spline and line edges, one for every cut, to sketch on, convert edges from or loft between.

It comes in the same download as [3D Mesh Tools](/tools/3d-mesh-tools/) (check, repair, level and position a scan) and [3D Mesh Compare](/tools/3d-mesh-compare/) (check a scan against CAD).

[Download (zip)](https://github.com/madjalapeno/3dmeshtools/archive/refs/heads/main.zip) · [Install guide](/tools/install/) · [3D Mesh Tools →](/tools/3d-mesh-tools/)

*Current version: 2.5.3 · Windows, macOS and Linux · requires Python 3.11 or newer (the STEP export package needs it)*

## What it does

There are three ways to cut a scan. All of them work around an axis (X, Y or Z) that goes through the origin, the middle of the part, or any point you type in.

### Parallel sections

Flat sections square to the axis, every so many millimeters. Good for profiles along the length of a part, or for building up a shape from a stack of sketches.

{% shot "slice-parallel.webp", "Parallel sections every 5 mm through a scanned hub cap, shown in 3D Mesh Sections", "Parallel sections every 5 mm through a scanned hub cap." %}

### Rings

Cylinders around the axis, every so many millimeters of radius. Each ring comes out as a true cylindrical surface, not a faceted one. Good for round parts, where you want the profile at a set distance from the center.

{% shot "slice-rings.webp", "Rings every 5 mm of radius around the Z axis of a scanned hub cap", "Rings every 5 mm of radius around the Z axis." %}

### Radial planes

Flat planes that pass through the axis, every so many degrees, like slicing a cake. Each plane cuts both sides of the part, so 15° gives you 12 planes all the way round. Good for wheels, hub caps, fans and anything else with spokes or ribs.

{% shot "slice-radial.webp", "Radial planes every 15 degrees around the Z axis of a scanned hub cap", "Radial planes every 15 degrees around the Z axis." %}

### What you get

- **One STEP file**, in mm, that opens as a single part with every cut as a separate surface body.
- **Clean edges.** Each outline is split at its sharp corners. Straight runs become lines, and curved runs become smooth splines after a light smoothing to take out scan noise. If you'd rather have the raw outline, choose *Straight segments* instead.
- **Holes are kept.** Where a cut passes through a hole or opening in the part, the surface has a matching hole in it.
- **Preview first.** You see where every cut goes before anything is made, and then the actual surfaces before you save them.

Here's the radial cut above imported into SolidWorks: 12 planes, giving 25 surface bodies (some planes cross the part in more than one place).

{% shot "solidworks-import.webp", "The radial sections imported into SolidWorks as 25 surface bodies", "The radial sections imported into SolidWorks as 25 surface bodies." %}

## Installing

If you already use 3D Mesh Tools, just download the latest zip and unzip it over your old folder. The general steps are in the [installation guide](/tools/install/). 3D Mesh Sections needs two extra packages, which it offers to install the first time you run it.

### 1. Install Python

Download Python 3.11 or newer from [python.org](https://www.python.org/downloads/) and install it. On Windows, check **Add python.exe to PATH** on the first screen of the installer.

### 2. Download the zip

[Download the zip](https://github.com/madjalapeno/3dmeshtools/archive/refs/heads/main.zip) and unzip it somewhere handy. Keep everything in the folder together: the three programs (`3dmeshtools.py`, `3dmeshcompare.py` and `3dmeshsections.py`) need the `meshtools3d` folder next to them.

### 3. Run it

Double-click `3dmeshsections.py`, or from a command prompt in that folder:

```
python 3dmeshsections.py
```

The first time, it checks for the packages it needs. If any are missing it lists them and asks:

```
3D Mesh Sections needs some Python packages that aren't installed yet:

    shapely
    cadquery-ocp  (the CAD kernel for STEP files, about 60 MB)

Install them now? [Y/n]
```

Press Enter and it installs them, then opens. You only do this once.

If you'd rather install everything yourself:

```
python -m pip install numpy scipy pyvista pyvistaqt pyside6 shapely cadquery-ocp
```

## How to use it

### 1. Line the scan up first

The cuts are placed relative to the scan's own coordinates, so get the part sitting the way you want it first. For a round part, that means the center on the origin and the axis you want to cut around along Z. [3D Mesh Tools](/tools/3d-mesh-tools/) will level the part, square it up and center it, then save it as an STL.

### 2. Open the scan

*File › Open scan* (Ctrl+O), or drag an STL, PLY or OBJ file onto the window. The panel on the right shows its size and how far it extends in X, Y and Z.

### 3. Choose the cuts

On the right:

- **Cuts** - Parallel sections, Radial planes or Rings (cylinders).
- **Axis** - X, Y or Z.
- **Through** - the point the axis goes through: the origin, the middle of the part, or *This point* to type in your own X, Y and Z. Radial planes and rings turn around this point.
- **Spacing** - how far apart the cuts are: millimeters for parallel sections and rings, degrees for radial planes. *Cover the whole part* spreads the cuts across the whole scan, landing on round numbers. Uncheck it to set your own start and end.

The cutting planes or cylinders are drawn on the scan as you change the settings, with the outlines where they meet it, so you can see straight away what you'll get. The axis is shown as a red line. *View › Look along the axis* (Ctrl+L) is handy for checking the axis goes through the center of a round part.

### 4. Set up the surfaces

Under **Surfaces**:

- **Edges** - *Smooth curves* (lines and splines, split at sharp corners) or *Straight segments* (follows the outline exactly).
- **Smoothing** - how much scan noise to take out of the outlines before fitting. 2 suits most scans; 0 turns it off.
- **Point spacing** - leave it on *Automatic* unless you need finer or coarser outlines.

### 5. Preview

Click **Preview surfaces** (Ctrl+P). This builds the surfaces exactly as they'll be saved, with each cut in its own color. The list underneath shows each cut and how many surfaces and holes it made. Click a cut in the list to show just that one, and click it again to show them all.

Under **Show** you can change the scan's color, make it more or less see-through, and pick one color for all the sections instead of a color for each.

### 6. Export

Click **Export STEP** (Ctrl+E) and choose where to save it.

### 7. Use it in CAD

In SolidWorks, open the STEP file as a part. Every cut comes in as a surface body under *Surface Bodies*, sitting exactly where it was on the scan. From there you can:

- start a sketch on a flat section and use **Convert Entities** to pick up its edges;
- loft or boundary surface between a set of sections;
- use the rings and radial planes as guides when modeling round parts.

Other CAD programs that read STEP surfaces (Fusion, Onshape, FreeCAD, Rhino and so on) work the same way. For a worked example of building a part this way, see [how to turn a 3D scan into SolidWorks surfaces with 3D Mesh Sections](/guides/scan-to-solidworks-3d-mesh-sections/). The ScanRuler and Claude version of the same job is in [how to use a 3D scan (STL) in SolidWorks](/guides/scan-to-solidworks/).

## Tips

- **Open outlines.** Where a cut crosses a hole in the scan itself (a gap the scanner missed), its outline can't close, so it can't make a surface. It's saved as a curve instead, and the results list tells you. Filling holes in 3D Mesh Tools first avoids this.
- **Sections right on a face.** A section that lands exactly on a flat face of the part only grazes it. *Cover the whole part* stays just inside the part to avoid this. If you set your own range, keep the first and last cut slightly inside.
- **Lots of cuts.** Above 60 cuts, the outlines are only drawn in the full preview, to keep the window quick.
- **3D mouse.** A 3Dconnexion SpaceMouse or SpacePilot works in all three programs. Open *View › 3D mouse settings* and click *Install 3D mouse support* the first time.

## Command-line use

3D Mesh Sections can also run without the window, for batch jobs:

```
python 3dmeshsections.py scan.stl --mode rings --axis Z --spacing 5 --step rings.step
python 3dmeshsections.py scan.stl --mode radial --axis Z --center middle --angle 15 --step radial.step
python 3dmeshsections.py scan.stl --mode parallel --axis X --spacing 10 --step sections.step
python 3dmeshsections.py scan.stl --mode radial --angle 30 --list
```

| Option | What it does |
|---|---|
| `--mode` | `parallel`, `radial` or `rings` |
| `--axis` | `X`, `Y`, `Z` or a direction such as `0,1,1` |
| `--center` | `origin` (default), `middle`, or a point such as `0,0,6` |
| `--spacing` | mm between parallel sections or rings (default 5) |
| `--angle` | degrees between radial planes (default 30) |
| `--start`, `--end` | first and last section position or ring radius |
| `--edges` | `spline` (default) or `polyline` |
| `--smoothing` | noise smoothing, 0 to 5 (default 2) |
| `--step` | the STEP file to write |
| `--list` | just list the cuts |

`python 3dmeshsections.py --help` lists everything.

## Using it with Claude

3D Mesh Sections also runs as an MCP server, so Claude can cut sections for you. Claude shows you a preview of the cuts first, then writes the STEP file once you're happy. You'll need the `mcp` package:

```
python -m pip install mcp
```

Then in Claude Desktop, go to *Settings › Developer › Edit Config* and add the server, using your own paths:

```json
{
  "mcpServers": {
    "3dmeshtools": {
      "command": "C:\\Users\\you\\AppData\\Local\\Programs\\Python\\Python313\\python.exe",
      "args": ["C:\\Users\\you\\3dmeshtools\\3dmeshsections.py", "--mcp"]
    }
  }
}
```

Restart Claude Desktop, then ask something like *"Open my hub cap scan and cut radial planes every 15 degrees around Z, then save them as STEP."* The same server gives Claude the rest of 3D Mesh Tools too: checking, repairing, comparing and section views.

## Troubleshooting

**It asks to install packages every time.** You probably have more than one Python installed, and the program is starting with a different one from the one the packages went into. The message shows which Python it's using; run the install command it shows with that same Python.

**The install fails.** Check your internet connection. If you're on a very new version of Python, one of the packages may not support it yet; Python 3.11 to 3.13 are the safest.

**The STEP file opens as an assembly in SolidWorks.** That was fixed in version 2.5.2. Download the latest version and export the file again.

**A cut shows "failed" in the list.** Its outline couldn't be turned into a surface, usually because of damage in the scan at that spot. Try *Fill holes* in 3D Mesh Tools first, move the cut slightly, or choose *Straight segments*.

## Download

[Download the zip](https://github.com/madjalapeno/3dmeshtools/archive/refs/heads/main.zip) — includes 3D Mesh Tools, 3D Mesh Sections and 3D Mesh Compare. Free to use. See the [installation guide](/tools/install/), or browse the [source on GitHub](https://github.com/madjalapeno/3dmeshtools).
