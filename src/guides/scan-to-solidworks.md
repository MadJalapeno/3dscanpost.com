---
layout: article.njk
title: "How to Import a 3D Scan (STL) in SolidWorks with Claude AI | 3DScanPost"
breadcrumb: "Use a 3D scan in SolidWorks"
description: Your options for working with a 3D scan or STL file in SolidWorks, and one worked method in full - flat section faces as a STEP file, using Claude AI and ScanRuler.
permalink: /guides/scan-to-solidworks/
tags:
  - indexable
  - guide
cta: download
ogType: article
parent:
  name: Guides
  url: /guides/
schema: article
ogImage: /assets/images/og/solidworks-guide.jpg
ogImageAlt: "Five section lines cut through a scanned hub cap, ready to export as flat faces in a STEP file"
---

# How to use a 3D scan (STL) in SolidWorks

A 3D scan arrives as a mesh, usually an STL: thousands or millions of tiny triangles. SolidWorks can open it, but you can't sketch on it, dimension it or put a feature on it. What you do next depends on what you need.

## Your options

- **Open it as a reference only.** In *File → Open*, pick the STL, click *Options* and import it as a **graphics body**. It displays and you can orbit it, but it is not geometry you can use. Good for checking sizes by eye.
- **Import it as a solid or surface body.** The same dialog lets you bring the mesh in as a solid or a surface body. You can then measure from it, mate to it and cut with it. Every triangle becomes a face, so a big scan makes SolidWorks slow, and you still can't edit it like a feature. Reduce the file first with [3D Mesh Tools](/tools/3d-mesh-tools/).
- **Use SolidWorks's own scan tools.** Some editions include the ScanTo3D add-in, which fits surfaces to a mesh automatically. It works best on smooth, organic shapes but I've never found it to work that well (I'm using SW2019 - later versions might be better).
- **Rebuild it by hand on section faces.** Slice the scan into cross-sections, import them as flat profiles and build real features on them. It suits mechanical parts with a lot of curved surface, and it is the method this guide covers in full.
- **Have someone do it for you.** We rebuild scanned parts in SolidWorks and send a STEP file. See [3D scan to STEP file](/3d-scan-to-step-file/).

<!-- TODO(verify): check the STL import options (graphics / solid / surface body) and which editions include ScanTo3D against your own SolidWorks version, and add a screenshot of the STL import Options dialog. -->

Whichever route you take, check the result against the scan afterwards. The last step of this guide, and our guide to [comparing a scan to a CAD model](/guides/compare-3d-scan-to-cad-model/), show how.

## The method in this guide: section faces

SolidWorks can open an STL, but you can't do much with it. This tutorial shows a better route for a part you want to rebuild. (If you'd rather not use Claude, [3D Mesh Sections](/guides/scan-to-solidworks-3d-mesh-sections/) does the slicing for you in a window, and ends in the same place.) You ask Claude to slice the scan into cross-sections and hand them to you as a **STEP file**. SolidWorks opens that as a series of flat surfaces, one per cross-section, each with the section outline as its outer edge, and you build the part on top of them.

The worked example is a scanned car hub cap. The method suits any part you want to rebuild from a scan, especially a part with a lot of curved surface.

You don't need to write or run any code. Everything below is a prompt you paste into Claude and adjust. Anything in **[square brackets]** is the part to change for your own scan.

## What you need

- **A scan of your part** as an STL file.
- **[ScanRuler](https://scanruler.com/)**, a measuring app for 3D scans that runs in your browser.
- **Claude with the ScanRuler MCP connected.** The MCP is what lets Claude drive ScanRuler: cut sections, measure and compare. ScanRuler's *Settings → Agents* page explains how to connect it.
- **[3D Mesh Tools](/tools/3d-mesh-tools/)** (free) to level and center the scan first. See *Before you start* below.
- **SolidWorks.**

## What you end up with

| File | What it holds |
|---|---|
| `sections.step` | The cross-sections as flat faces, in their true positions. The outer edge of each face is the section outline. |
| `projected_circles.step` | (optional) Circles of chosen diameters projected onto the top surface (optional). |

Both are in millimeters.

## Before you start: align the scan

Every section is cut through an axis, so the scan needs to be sitting square to it. We aligned the hub cap first in [3D Mesh Tools](/tools/3d-mesh-tools/), then loaded the aligned STL into ScanRuler.

## Step 1: Connect Claude to ScanRuler

Start Claude and ask it to connect:

```
Connect to ScanRuler.
```

Claude opens ScanRuler in your browser and pairs with it. You watch every step in the viewport, and you can undo anything there.

## Step 2: Load the scan and brief Claude

Load your STL in ScanRuler yourself (drag it in, or use the open button). Then tell Claude what the part is and what you want from it. Mention three things: any **symmetry**, what to **ignore**, and your **tolerance**.

```
I've loaded a scan of [a car hub cap]. It has [4-fold] rotational symmetry
about the [Z] axis, so I only need [one eighth of it: the wedge from 0° to 45°].

I'll build the model myself in SolidWorks, so don't try to model it. I only
want the sections out of ScanRuler. Ignore [the lettering, the cross in the
middle and the underside]. I want a tighter tolerance of [±0.1 mm] on [the
front surface].

Before you do anything: read ScanRuler's guides, check the scan quality, and
tell me what you see and what your plan is.
```

Claude reads the scan-to-CAD guide, checks the noise level and holes in the scan, and posts a plan. This is the moment to correct it. In our example it found a clean scan with a noise level of about 0.012 mm, which is why a ±0.1 mm tolerance on the front was realistic.

{% shot "step2-scan-loaded.png", "The hub cap scan loaded in ScanRuler, shown in an isometric view and from above. The top view shows four sloped arms around a round dish with a pinwheel-shaped opening.", "The scan loaded in ScanRuler, from an angle and from above. The four-fold symmetry is easy to see in the top view." %}

**Why symmetry matters.** The hub cap repeats every 90°, and each quarter mirrors itself, so one eighth is all the information there is. You get the other seven in SolidWorks with a mirror and a circular pattern. Fewer sections means less to check. (For more complex parts the command can change. It's better to have too much input data, so sometimes I'll ask for a cross section every 5 degrees.)

## Step 3: Cut the sections

```
Cut radial sections through the [Z] axis at [0, 11.25, 22.5, 33.75 and 45]
degrees. Name them S0, S11_25, S22_5, S33_75 and S45. Render each one so I can
see it, and tell me if any outline looks broken: gaps, open loops or noisy
edges.
```

Pick the angles to suit the part. Put sections where the shape changes: at the ends of the wedge (the mirror lines) and in between. For a part that changes quickly, use more sections. Five sections across a 45° wedge was enough for the hub cap.

Each cut is a flat plane through the Z axis, turned to the angle you ask for. Claude lays the five planes on the scan, and ScanRuler draws each one in its own color:

{% shot "step3-section-lines.png", "The scan seen from above and at an angle, with five colored lines running through the center. Each line is one section, at 0, 11.25, 22.5, 33.75 and 45 degrees.", "The five section cuts on the scan. Each colored line is one slice through the middle of the part." %}

Then Claude draws each slice as a flat outline, so you can check it. This is what a good section looks like: a clean closed outline with no gaps or stray points. The part is a thin shell, so the outline follows both the top and the underside of the wall.

{% shot "step3-section-S0.png", "The S0 section: a flat cross-section drawn against a millimeter grid, showing the thin wall of the hub cap, with a flat rim at each side and a shallow dish in the middle.", "Section S0 (0°), drawn on ScanRuler's millimeter grid." %}

{% shot "step3-section-S45.png", "The S45 section: the same kind of cross-section at 45 degrees, where the wall slopes steeply from the rim down to a step near the center.", "Section S45 (45°). The shape changes a lot between S0 and S45, which is why the angles in between are worth cutting." %}

If Claude reports a broken outline, ask it to re-cut at a slightly different angle.

## Step 4: Export the sections as flat faces in a STEP file

```
Export all the sections as ONE STEP file, in millimeters. Make each section a
flat planar face whose outer edge is the section outline. Put each face in its
true 3D position, rotated around the [Z] axis to its section angle, and label
it with its angle. Where an outline sits inside another, make it a hole.
Simplify each outline to within [0.02 mm].

Then check the file: it reads back without errors, every face is closed and
every section is in the right place. Save it as
[~/scan_sections/sections.step] and tell me the path.
```

This is what the file holds: a series of flat surfaces, one per section, each in its true position around the axis. The outer edge of each surface is the outline of the cross-section, and the scan itself is taken away.

{% shot "step4-sections-3d.png", "The five section outlines floating in 3D space, each in a different color, fanned out around the vertical axis.", "The sections on their own, in 3D. Each outline is the outer edge of a flat face in the STEP file." %}

<!-- TODO(scan): this screenshot was taken of the old IGES curve file, so it shows bare outlines. Replace it with a view of the STEP faces in SolidWorks or ScanRuler. -->

Two things to know:

- **ScanRuler makes the file, and Claude drives it.** You ask for it in the prompt, and Claude checks the result. That's why the prompt asks for the check.
- **STEP, not Parasolid or a SolidWorks part.** Claude can't create a native `.sldprt`, and it can't write Parasolid reliably without a way to test it. STEP is plain text, an open standard, and SolidWorks opens it well.

You can ask for edges that really are circles, such as the walls of a round skirt. Add this to the prompt:

```
Also fit true circles to [the skirt's outer and inner walls and the rim], and
use them as proper circular edges rather than many short straight segments.
```

<!-- TODO(verify): check that the circle prompt above (and the projected circles in Step 5) work with the STEP faces route, and what the projected circles come out as (curves or something else). -->

Faces are enough to build on, and you can still use the outlines as curves when you want them: in SolidWorks, select the face edges and use **Convert Entities** in a sketch, although I prefer to use the edges as an underlay and create the sketch using lines and arcs.

## Step 5 (optional): Project circles onto the surface

Circles projected onto a curved top surface give you guide curves that follow the skin. They're useful for lofts and for checking a shape as it grows.

```
Take circles of diameter [35, 45, 55, 65, 75, 85, 95, 105, 115, 125 and 135]
mm, centered on the [Z] axis. Project each one straight down onto the top
surface of the scan, so that each becomes a 3D curve following the surface
height. Use only the points on the scan that face up.

Write each curve as a cubic B-spline, labeled with its diameter, in ONE STEP
file. Tell me how well each curve fits the scan, and flag any that fit
loosely. Save it as [~/scan_sections/projected_circles.step].
```

Expect a few loose ones. Where a circle crosses a steep wall, such as the flank of a step, the surface is almost vertical, so the scan points don't pin the curve down. In our example Ø65 and Ø75 were loose and the rest were within about 0.06 mm. Claude should tell you; if it doesn't, ask.

## Step 6: Import into SolidWorks

1. In SolidWorks, choose **File → Open** and set the file type to STEP (`*.step`, `*.stp`).
2. Before you open it, click **Options** and make sure the surfaces are brought in as surface bodies.
3. Set the units to **millimeters** and open the file into a new part.
4. The flat faces sit around the Z axis in their true positions, each outlined by its section.

From here you build the part. For the hub cap we revolved the middle, lofted between the sections for the low areas, lofted again for the rest, then mirrored and patterned the one-eighth wedge into the full part. That's the usual order for a part like this: the simple revolved features first, then lofts between the sections, then the symmetry.

<!-- SCREENSHOT: SolidWorks STEP import options dialog (also TODO(verify): exact option names for importing curves from STEP) -->
<!-- SCREENSHOT: imported section faces around the Z axis -->
<!-- SCREENSHOT: lofted surfaces on the one-eighth wedge, and after mirror/pattern -->

## Step 7 (optional): Check your model against the scan

When you've built a first version, export it from SolidWorks as a mesh (PLY or STL) and ask Claude to compare it with the scan. This tells you where the model is off before you spend more time on it. This is when making your sketches from lines and arcs is better as it's easier to adjust. I like to have fully defined sketches so moving something is easy without the whole sketch becoming overdefined.

```
I've saved my SolidWorks mesh as [model.ply] in [~/scan_sections/]. Load it as
the reference in ScanRuler's Deviation workspace and align it to the scan.
Check the alignment before you trust any numbers, because the automatic
alignment can come out turned 180°. Use a tolerance of [±0.1 mm] with a
color range of [±0.3 mm].

Then compare [the front surface only], because I haven't modeled the
underside. Tell me what percentage of the points are within tolerance, and
where the biggest errors are.
```

{% shot "scan-vs-model-overlay.png", "Scan and SolidWorks model overlaid in three views. The model sits close to the scan, with the modeled front surface in tan and the scan showing blue where the model stops short.", "The scan (blue) with the SolidWorks model (tan) overlaid, in ScanRuler." %}

{% shot "scan-vs-model-deviation.png", "A deviation map of the model against the scan. Most of the front surface is green and blue, which are close to the scan. Red bands mark the step ring where the model is further off.", "The deviation map. Green and blue are within tolerance; red bands show where the model is off." %}

In our example the dish and arm centers matched well, while the step ring and the tops of the ears were off, and the model stopped short of the rim. That told us exactly where to work next.

## Tips

- **Say what to ignore.** Text, logos and interior detail you'll model by hand just add noise to the sections.
- **Always ask Claude to check the file.** A STEP file that fails to open wastes more time than the check takes.
- **Check the frame.** Claude's section positions come from ScanRuler's coordinates. If your scan isn't aligned to a useful axis, ask Claude to align it first (for example, level the base and center it on the axis).
- **Let Claude say it's unsure.** If a fit is loose or an outline is broken, the right answer is "re-cut it", not a smoother file.
- **Keep the prompts.** Save the ones that worked. Next time you scan a similar part, you change the brackets and paste.

## Related

- [3D Mesh Tools](/tools/3d-mesh-tools/) tidies, levels and reduces STL scans before you start.
- [3D Mesh Sections](/tools/3d-mesh-sections/) cuts a scan into STEP surfaces without Claude, using flat sections, radial planes or rings.
- [3D Mesh Compare](/tools/3d-mesh-compare/) compares two meshes and reports the deviation. For a step-by-step version, see [how to compare a 3D scan to a CAD model](/guides/compare-3d-scan-to-cad-model/).
- [Reverse engineering with 3D scanning](/reverse-engineering-3d-scanning/) is our service for the whole job, delivered as a STEP file.
- [Installation guide](/tools/install/)
