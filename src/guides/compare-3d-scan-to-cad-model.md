---
layout: article.njk
title: "How to Compare a 3D Scan to a CAD Model | Deviation Map | 3DScanPost"
breadcrumb: "Compare a scan to CAD"
description: "Compare a 3D scan with its CAD model: export the model as STL, align the two, read the deviation color map and statistics, then apply a pass/fail tolerance. Free tool."
permalink: /guides/compare-3d-scan-to-cad-model/
tags:
  - indexable
  - guide
cta: download
ogType: article
parent:
  name: Guides
  url: /guides/
schema: article
ogImage: /assets/images/og/compare.jpg
ogImageAlt: "A deviation color map of a scanned part in 3D Mesh Compare, with tolerance statistics"
---

# How to compare a 3D scan to a CAD model

To compare a scanned mesh with a CAD model: export the CAD model as an STL (or a PLY as it's a smaller file), load it as the reference alongside the scan, align the two, and measure the distance from every point on the scan to the nearest point on the model. Color each point by that distance. The result is a **deviation map**, plus statistics such as the percentage of the surface within tolerance. A **pass/fail** result is those statistics held up against the rule you set beforehand.

This guide does it in **[3D Mesh Compare](/tools/3d-mesh-compare/)**, which is some free inspection software I wrote for comparing scans and CAD data.

{% shot "09-compare-deviation.png", "3D Mesh Compare showing a scan colored by its deviation from a CAD model, with statistics and a histogram", "The result: a color map, statistics and a histogram." %}

## What you need

- **The CAD model**, exported as an STL, PLY or OBJ (Step 1 below).
- **The scan**, as an STL, PLY or OBJ.
- **[3D Mesh Compare](/tools/3d-mesh-compare/)**, free for Windows, macOS and Linux. [Installation guide](/tools/install/).
- **A tolerance**, ideally written down before you scan. Deciding after you've seen the result is a good way to pass everything.

## Step 1: export the CAD model as an STL

The comparison happens between two meshes, so the CAD model has to become one. It helps if the CAD model has been built in the same orientation as the original scan. I use [3D Mesh Tools](/tools/3d-mesh-tools) to set the original orientation of the scan data. In SolidWorks, use **File → Save As** and choose STL, then open **Options**.

- Set the units to **millimeters** (or whatever the scan is in; both files must match).
- Choose **Fine** resolution, or set a custom deviation and angle. This matters: a coarse STL turns a smooth cylinder into a polygon, and the polygon will show up in the deviation map as an error that belongs to the export, not to the part.

As a rule, make the export tolerance at least ten times smaller than the tolerance you're checking.

## Step 2: load both files

Open 3D Mesh Compare. Load the reference (your CAD model) with **Ctrl+1** and the scan with **Ctrl+2**, or drag both files onto the window and choose which is the reference. The reference is shown in blue and the scan in orange, so you can see how far apart they start.

## Step 3: align the scan to the model

Alignment is the step that decides whether your answer means anything. It needs to be moved onto the model before any distance is meaningful.

- **Automatic best fit (Ctrl+B).** One click. The program tries several starting orientations and keeps the one where everything matches, so a nearly symmetric part does not end up upside down. The worst-fitting 10% of points (missing scan areas, fixtures, flash) are ignored so they can't drag the fit around.
- **Three point pairs (Ctrl+P).** For awkward or symmetric parts, right-click three points on the reference and the same three on the scan; a best fit then refines it. Pick a hole, a boss or a chamfered corner, whatever makes the orientation unambiguous.

{% shot "08-compare-aligning.png", "3D Mesh Compare running the automatic best fit", "Automatic best fit in progress." %}

One caution that applies to every inspection program. **A best fit spreads the error around.** If a part is bent or uniformly oversize, a best fit will move the scan to split the difference, and the map will understate the problem. Treat a best-fit result as a measure of shape, not of position. If position matters, because the part has to fit an assembly, align the scan to the model's datums before you compare (3D Mesh Tools can level, square and set the origin), and load both files with `--align asis` on the command line so nothing moves them again.

## Step 4: set the tolerance

Press **Ctrl+T** and type your tolerance and a color range. For example, a tolerance of **±0.1 mm** with a color range of **±0.5 mm**. Both can be dragged with sliders, and the colors and figures update as you go.

- **Green** is within tolerance.
- **Yellow to red** is extra material (the scan is outside the model).
- **Cyan to blue** is missing material (the scan is inside the model).

The tolerance you can usefully check is limited by the scan. Our laser mode is **±0.2mm**, so a ±0.05mm tolerance can't be proven with it, however good the map looks.

## Step 5: read the map

Hover over the part and a label follows the pointer with the deviation at that exact spot. Right-click to pin it. The window also gives you the statistics, weighted by surface area so that a densely triangulated corner doesn't count more than a big flat face:

| Statistic | What it tells you |
|---|---|
| Within tolerance (%) | The headline figure for most acceptance rules |
| Above / below (%) | Whether the part is oversize or undersize overall |
| Mean | A systematic offset. Close to zero is good. |
| Standard deviation, RMS | How scattered the errors are |
| 95% band | The range holding 95% of the surface |
| Largest + / − | The single worst points, labeled on the part |

Click the histogram to show only the areas below, within or above tolerance, or drag across it to show a range such as +0.1 to +0.3. Everything else turns gray, so you can see exactly where a problem sits.

## Step 6: Check areas

I find the section views great for matching complex surfaces and radii. When modeling parts in SolidWorks it's difficult to get a feel for how well the original scan matches what has been modeled. You can check sections, but as the scan is mesh data it can be messy and not want to section. Having a color coded view shows the deviation really well, and I will compare the scan to the model often during the process. 

## Step 7: decide pass or fail

3D Mesh Compare does not stamp PASS or FAIL on a part. It gives you the numbers, and you apply the rule. That is deliberate: the right rule depends on the part. Some examples of rules people use:

- **95% of the surface within ±0.1 mm.** Good for general shape.
- **Every point within ±0.3 mm.** Good where a single high spot would stop an assembly.
- **Critical faces within ±0.05 mm, the rest within ±0.5 mm.** Use the section view and the histogram range to check them separately.

These are examples, not standards. Take yours from the drawing or the customer.

For a feel of what a failure looks like, open the [demo report](/tools/demo-report/). It compares a model of a remote control with a scan. At ±0.1 mm only 27.6% of the surface is within tolerance, the mean is +0.137 mm, and 95% of the surface sits within ±0.43 mm. Under almost any rule that is a fail, and the colors show where.

## Step 8: check a section

A map shows the whole surface but not the shape of the gap. For a closer look, press **Ctrl+K** and cut across X, Y or Z, or through three points you pick. A panel shows the reference outline and the scan's outline colored by deviation, with magnified needles showing the gap, and the largest + and − on that section labeled.

<!-- SCREENSHOT: section view in 3D Mesh Compare, with the outline panel showing the magnified needles (a new screenshot is needed, none exists yet) -->

## Step 9: make a report

Press **Ctrl+E** to export a self-contained HTML report with your logo and company details, the job number, customer, part and inspector, the statistics, the histogram, the largest deviations and colored views from three directions. Set your branding once under *File → Report branding*. The [demo report](/tools/demo-report/) shows the result.

You can also save the aligned scan (with its 4×4 matrix) and every point's deviation as a CSV.

## Checking a batch from the command line

For a pile of parts, run it without the window:

```
python 3dmeshcompare.py bracket.stl bracket_scan.stl --tol 0.1 --report bracket_report.html
```

Add `--csv deviations.csv` for every point's deviation, or `--align asis` if the files already share coordinates. The [3D Mesh Compare page](/tools/3d-mesh-compare/) lists the rest of the options.

## What can make a comparison wrong

- **The alignment.** A bad fit is the largest source of error, and a wrong fit can look convincing. Check that holes and edges line up before you trust any number.
- **The CAD export.** A coarse STL puts error in the reference. See Step 1.
- **The scan.** Accuracy, noise and holes all go into the result. A deviation smaller than the scanner's accuracy is not a finding.
- **Shiny and dark surfaces.** Without a scanning spray they scan poorly, and the deviation there is the scan's, not the part's.
- **Differences by design.** Your model may have features the part doesn't, such as threads, cosmetic text or draft. Check the map for those before you call them errors.

## Related

- [3D Mesh Compare](/tools/3d-mesh-compare/) has the full list of features and shortcuts.
- [3D Mesh Tools](/tools/3d-mesh-tools/) tidies, levels and reduces the scan first.
- [How to use a 3D scan (STL) in SolidWorks](/guides/scan-to-solidworks/) takes you from scan to model, and ends with this comparison.
- [Reverse engineering with 3D scanning](/reverse-engineering-3d-scanning/) is our service for the whole job.
