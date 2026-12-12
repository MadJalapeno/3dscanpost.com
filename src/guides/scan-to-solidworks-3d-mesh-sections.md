---
layout: article.njk
title: "Scan to SolidWorks with 3D Mesh Sections | 3DScanPost"
breadcrumb: "Scan to SolidWorks with 3D Mesh Sections"
description: "Cut a 3D scan into STEP surfaces with the free 3D Mesh Sections, import them into SolidWorks, build the part on top, then check it against the scan."
permalink: /guides/scan-to-solidworks-3d-mesh-sections/
tags:
  - indexable
  - guide
cta: download
ogType: article
parent:
  name: Guides
  url: /guides/
schema: article
---

# How to turn a 3D scan into SolidWorks surfaces with 3D Mesh Sections

A scanned STL is a mesh of triangles. SolidWorks can open it, but you can't sketch on it or dimension it. This guide shows a way round that: cut the scan into sections with **[3D Mesh Sections](/tools/3d-mesh-sections/)**, save them as a **STEP file**, and open that in SolidWorks as a set of clean surfaces. You then build the part on top of them.

The worked example is the same scanned car hub cap used in our [ScanRuler and Claude guide](/guides/scan-to-solidworks/). That guide does the slicing by asking Claude to drive ScanRuler. This one does it with a program you run yourself, with a window and a preview, and no prompts to write. Both end in the same place, so use whichever suits you. For the other ways of using a scan in SolidWorks, see the options at the top of that guide.

## What you need

- **A scan of your part** as an STL, PLY or OBJ file.
- **[3D Mesh Tools](/tools/3d-mesh-tools/)** (free) to level and center the scan first.
- **[3D Mesh Sections](/tools/3d-mesh-sections/)** (free). It comes in the same download as 3D Mesh Tools. See the [installation guide](/tools/install/).
- **SolidWorks**, or any CAD program that reads STEP surfaces.

## What you end up with

One **STEP file**, in millimeters, that opens as a single part. Every cut is its own surface body, sitting exactly where it was on the scan. Straight runs of an outline become lines, curved runs become smooth splines, and holes in the part are kept as holes in the surface.

## Step 1: align the scan

The cuts are placed relative to the scan's own coordinates, so get the part sitting the way you want it first. For a round part like the hub cap, that means the center on the origin and the axis you want to cut around along Z.

Open the scan in [3D Mesh Tools](/tools/3d-mesh-tools/), level it, square it up, center it and save it as an STL. If you're not sure how, the [3D Mesh Tools page](/tools/3d-mesh-tools/) has a step-by-step session.

## Step 2: open the scan in 3D Mesh Sections

Run `3dmeshsections.py`, then choose *File › Open scan* (Ctrl+O) or drag the STL onto the window. The panel on the right shows the scan's size and how far it extends in X, Y and Z.

A useful check before you go on: choose *View › Look along the axis* (Ctrl+L). For a round part the axis, shown as a red line, should go through the center.

## Step 3: choose the cuts

There are three ways to cut a scan, and the part decides which to use.

| Cut | What it makes | Good for |
|---|---|---|
| **Parallel sections** | Flat sections square to an axis, every so many millimeters | Profiles along the length of a part, or a stack of sketches |
| **Radial planes** | Flat planes through the axis, every so many degrees | Wheels, hub caps, fans, anything with spokes or ribs |
| **Rings** | True cylindrical surfaces around the axis, every so many millimeters of radius | Round parts, where you want the profile at a set distance from the center |

The hub cap has four arms around a round dish, so radial planes suit it. Choose **Radial planes**, set the **Axis** to Z, and the **Spacing** to 15°. Each plane cuts both sides of the part, so 15° gives 12 planes all the way round.

{% shot "slice-radial.webp", "Radial planes every 15 degrees around the Z axis of a scanned hub cap in 3D Mesh Sections", "Radial planes every 15 degrees around the Z axis." %}

As in the other guide, pick the spacing to suit the part. Put cuts where the shape changes, and use more of them where it changes quickly. *Cover the whole part* spreads the cuts across the whole scan, landing on round numbers. Uncheck it if you want to set your own start and end.

The cutting planes are drawn on the scan as you change the settings, with the outlines where they meet it, so you can see what you'll get before anything is made.

## Step 4: set up the surfaces

Under **Surfaces**:

- **Edges.** *Smooth curves* gives lines and splines, split at sharp corners. *Straight segments* follows the outline exactly. Smooth curves is the one to start with for building on.
- **Smoothing.** How much scan noise to take out of the outlines before fitting. 2 suits most scans, and 0 turns it off.
- **Point spacing.** Leave it on *Automatic* unless you need finer or coarser outlines.

## Step 5: preview

Click **Preview surfaces** (Ctrl+P). This builds the surfaces exactly as they'll be saved, with each cut in its own color. The list underneath shows each cut and how many surfaces and holes it made. Click a cut in the list to show just that one, and click it again to show them all.

Check that every cut has made a surface. If one shows as "failed", or has been saved as a curve, its outline couldn't close. That usually means the cut crossed a gap the scanner missed. Fill the holes in 3D Mesh Tools and try again, move the cut slightly, or choose *Straight segments*.

## Step 6: export the STEP file

Click **Export STEP** (Ctrl+E) and choose where to save it.

## Step 7: import into SolidWorks

In SolidWorks, open the STEP file as a part. Every cut comes in as a surface body under *Surface Bodies*, sitting exactly where it was on the scan. Here are the hub cap's 12 radial planes, which came in as 25 surface bodies (some planes cross the part in more than one place):

{% shot "solidworks-import.webp", "The radial sections imported into SolidWorks as 25 surface bodies", "The radial sections in SolidWorks: 12 planes, 25 surface bodies." %}

You don't have to use every body. The hub cap repeats every 90°, and each quarter mirrors itself, so one eighth of the part holds all the information. You only need the planes inside that wedge, and you can mirror and pattern the rest.

## Step 8: build the part

From here you build on the surfaces:

- Start a sketch on a flat section and use **Convert Entities** to pick up its edges.
- Loft or boundary surface between a set of sections.
- Use rings and radial planes as guides when modeling round parts.

The usual order for a part like the hub cap is the simple revolved features first, then lofts between the sections, then the symmetry: the mirror and circular pattern of the one-eighth wedge go last.

## Step 9 (optional): check your model against the scan

When you've built a first version, export it from SolidWorks as an STL and compare it with the scan in [3D Mesh Compare](/tools/3d-mesh-compare/). It colors every point of the scan by its distance from the model, so you can see where the model is off before you spend more time on it. Our guide to [comparing a scan to a CAD model](/guides/compare-3d-scan-to-cad-model/) walks through it.

## Tips

- **Check the axis.** Radial planes and rings turn around the point the axis goes through, so for a round part make sure that's the center before you cut.
- **Fill holes first.** Where a cut crosses a hole in the scan itself, its outline can't close. Filling holes in 3D Mesh Tools first avoids this.
- **Sections right on a face.** A section that lands exactly on a flat face of the part only grazes it. *Cover the whole part* stays just inside the part to avoid this. If you set your own range, keep the first and last cut slightly inside.
- **Lots of cuts.** Above 60 cuts, the outlines are only drawn in the full preview, to keep the window quick.
- **Fewer cuts are easier to check.** Start with a handful and add more where you need them.
- **It can be scripted.** 3D Mesh Sections also runs from the command line for batches, and as an MCP server so Claude can drive it. See the [3D Mesh Sections page](/tools/3d-mesh-sections/).

## Related

- [3D Mesh Sections](/tools/3d-mesh-sections/) has the full list of options, the command line and troubleshooting.
- [How to use a 3D scan (STL) in SolidWorks](/guides/scan-to-solidworks/) does the same job with ScanRuler and Claude, and covers the other options.
- [How to compare a 3D scan to a CAD model](/guides/compare-3d-scan-to-cad-model/) checks the finished model.
- [3D scan to STEP file](/3d-scan-to-step-file/) is our service if you'd rather have us build the model.
