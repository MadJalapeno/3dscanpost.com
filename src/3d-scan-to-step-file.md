---
layout: article.njk
title: "3D Scan to STEP File | Scan to CAD Service | 3DScanPost"
breadcrumb: "3D Scan to STEP File"
description: "Need a STEP file from a 3D scan? We scan your part and rebuild it in SolidWorks as an editable CAD model, checked against the scan. Mail-in service from $55."
permalink: /3d-scan-to-step-file/
tags: indexable
---

# 3D Scan to STEP File (Scan to CAD)

If you have a 3D scan and need a STEP file, the short version is this: there is no button that does it properly unless it's very simple geometry. A STEP file has to be built. This page explains why, what we deliver, and what to send us.

## Why you can't just convert an STL to STEP

An STL is a mesh of triangles. A STEP file is a solid made of exact surfaces. Converting between them is the difference between a photograph of a building and the architect's drawings of it.

Free converters and "mesh to solid" commands do exist. What they typically produce is one of two things:

- **A STEP file full of triangles.** Every facet becomes a tiny planar face. It opens in CAD, but it is still a mesh wearing a STEP extension: tens or hundreds of thousands of faces, nothing you can dimension, edit or machine cleanly.
- **A smoothed surface model.** Fine for a sculpture or a handle. Not fine for a part where a bore has to be 10.00mm and two faces have to be square.

Neither gives you a model with a cylinder where there is a cylinder. That needs someone to look at the scan and decide what each region of triangles is meant to be.

Additionally to get something machined you will need a real STEP file, not a STL file.

## What we do

We build the part again in **SolidWorks**, using the scan as an underlay:

1. **Scan** the part in laser mode (±0.2mm), or work from a scan you already have.
2. **Align** the mesh to the part's natural axes and datums.
3. **Build** the model feature by feature: flats, bores, bosses, fillets, and sections for the freeform surfaces.
4. **Measure** the original part where a gauge beats a scanner: bores, hole spacing, thread pitch, wall thickness.
5. **Check** the finished model against the scan and correct it where it drifts.
6. **Deliver** a STEP file, plus the scan.

We have a granite table, calibrated measuring tools and 20+ years of experience building complex models. See [reverse engineering with 3D scanning](/reverse-engineering-3d-scanning/) for a worked example from scan to model.

## What you get

| File | What it is |
|---|---|
| `.step` | The rebuilt part, readable by SolidWorks, Fusion, Inventor, FreeCAD, Onshape and CAM software. |
| `.stl` | The scan mesh, for printing or for your own comparison. (PLY on request.) |

## What affects the price

CAD conversion starts at **$55**. The price depends on part geometry and is agreed with you before work starts.

- Mostly flat parts with holes and a few fillets are quick.
- Compound curves take longer, because they are built from sections.
- Many small features, such as ribs, text and teeth, add time.
- Threaded holes will be modeled to their tapping dimension, without a thread.

<!-- TODO(price): add 2-3 real examples with dollar figures, as on the reverse engineering page. -->

## What can go wrong

- **It's a model of your part, not of the design.** Every part is made within a tolerance. Ours matches the one we measured, which may not be the nominal dimension and may be at the upper or lower limits of an acceptable part.
- **Hidden features are guesses.** Internal cavities and the inside of blind holes can't be scanned. They will be manually measured when making the CAD model.
- **Organic shapes become surfaces, not features.** A sculpted handle can be rebuilt accurately, but there will be some minor variations.

Check the model against the physical part before you rely on it. Our [service disclaimer](/quote/#disclaimer) has the details.

## Questions

**What's the difference between STEP and IGES?** Both carry exact geometry. STEP is the newer, more complete and more widely supported format, and is what we deliver by default. STEP files are used by most Slicers and [prototyping](/prototyping/) companies.

**Can you make it parametric?** We can structure the model with sensible dimensions and features. Without your design intent we can't know which dimension drives which.

**Can I try it first?** Look at the [sample scans](/sample-scans/) to see what the scan quality is like before you commit.

## How to start

[Request a quote](/quote/) with photos of the part from several angles, approximate dimensions and material, and mention that you want a STEP file. We'll recommend the right scan type and send a price.

Once you have your STEP file, see [prototyping services](/prototyping/) for where to get it machined or printed.
