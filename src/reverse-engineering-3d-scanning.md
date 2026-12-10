---
layout: article.njk
title: "Reverse Engineering from 3D Scans | STEP & STL | 3DScanPost"
breadcrumb: "Reverse Engineering"
description: "Reverse engineer a part from a 3D laser scan. ±0.2mm scanning, STL and PLY meshes, and a SolidWorks rebuild delivered as a STEP file. Mail-in service from $55."
permalink: /reverse-engineering-3d-scanning/
tags: indexable
---

# Reverse Engineering with 3D Scanning

When the drawings are lost, the supplier is gone, or the part was never modeled, a 3D scan captures its geometry so you can measure it, inspect it or rebuild it.

Reverse engineering with a 3D laser scanner is really two jobs. The first is capturing the shape, which a scanner does well. The second is turning that shape into a CAD model someone can edit and machine from, which a scanner does not do at all. This page covers both, including where the second one gets difficult.

## Step 1: a precise scan

Our laser scanning mode delivers **±0.2mm accuracy** and works best on mechanical parts and hard surfaces with defined edges. You receive the scan as **<a href="https://en.wikipedia.org/wiki/STL_(file_format)" target="_blank" rel="noopener">STL<span class="sr-only"> (Wikipedia, opens in a new tab)</span><span aria-hidden="true" title="External link, opens in a new tab"> ↗</span></a> and <a href="https://en.wikipedia.org/wiki/PLY_(file_format)" target="_blank" rel="noopener">PLY<span class="sr-only"> (Wikipedia, opens in a new tab)</span><span aria-hidden="true" title="External link, opens in a new tab"> ↗</span></a>** meshes. Before you pay we send screenshots so you can see what was captured.

If you only need the mesh, that is the whole job, and it starts at $55. See [3D scanning for 3D printing](/3d-scanning-for-3d-printing/) for what to do with it.

## A mesh is not a CAD model

This is the part that surprises people. An STL is a skin made of a few hundred thousand tiny triangles. It records where the surface is, and nothing else. It does not know that one surface is a 10mm bore, that two faces are parallel, or that a fillet is meant to be a constant 2mm radius.

A **<a href="https://en.wikipedia.org/wiki/ISO_10303-21" target="_blank" rel="noopener">STEP<span class="sr-only"> (Wikipedia, opens in a new tab)</span><span aria-hidden="true" title="External link, opens in a new tab"> ↗</span></a> file** holds exactly that: planes, cylinders, cones and blended surfaces with real dimensions that a CAD program can edit and a CNC machine can cut. Going from one to the other is not a file conversion. Somebody has to decide that those 4,000 triangles are a cylinder, and what its diameter really is.

| | Mesh (STL / PLY) | Solid (STEP) |
|---|---|---|
| Made of | Triangles | Exact surfaces: planes, cylinders, splines |
| Editable in CAD | No | Yes |
| Good for | 3D printing, inspection, visualizing | Machining, modifying, assemblies |
| Smooth curve | Approximated by facets | Exact |
| How it's made | Scanner | Someone builds it, using the mesh as a guide |

## Step 2 (optional): CAD conversion

Turning a mesh into parametric CAD requires understanding design intent, which differs for every application. Without knowing that intent, the best we can do is recreate your part in **SolidWorks** and provide a STEP file suitable for manufacturing.

While there are automatic services that claim to make a STEP file from a 3D scan we've yet to find one that works well with anything beyond simple geometry. When we convert a part to a CAD file we will measure the original part as we build a model in SolidWorks, using the scan as an underlay. We have a granite table, various calibrated measuring tools and 20+ years experience building complex models.

If you want the details of that deliverable on its own, see [3D scan to STEP file](/3d-scan-to-step-file/).

## A worked example: scan, mesh, STEP

The hub cap in our [guide to using a scan in SolidWorks](/guides/scan-to-solidworks/) is a fair picture of how a job goes. It is a thin, curved, four-armed part with no drawing.

1. **Scan.** The part is scanned in laser mode. The scan we used had a surface noise of about 0.012 mm, so a ±0.1 mm tolerance on the front face was realistic. (Remember a typical tolerance on an injection molded part is ±0.1 mm!)
2. **Align.** The mesh is leveled and centered on the part's axis in [3D Mesh Tools](/tools/3d-mesh-tools/). Everything after this is measured from that axis.
3. **Find the symmetry.** The hub cap repeats every 90°, and each quarter mirrors itself, so one eighth of the part holds all the information. We model that wedge and let the CAD program copy it round.
4. **Slice.** Cross-sections are cut through the scan at angles across the wedge. Each one is a clean outline of the real shape, and the model is built on those outlines instead of on the raw triangles.
5. **Build.** The simple features come first: the revolved middle, then lofted surfaces between the sections, then the mirror and pattern. Anything we can reach with a caliper or micrometer is measured on the part itself.
6. **Check.** The model is exported as a mesh and compared with the scan in [3D Mesh Compare](/tools/3d-mesh-compare/). On the first pass the dish and arm centers matched well while the step ring and the ear tops were off, which told us where to work next. See [how to compare a scan to a CAD model](/guides/compare-3d-scan-to-cad-model/).
7. **Deliver.** The STEP file, along with the scan.

<!-- TODO(spec): add the final hub cap numbers once known: % of surface within tolerance after the last pass, hours of CAD work, and the price charged. Add a "scan vs finished model" deviation screenshot here. -->

## Accuracy in practice

Three different numbers get called "accuracy", and they are not the same thing:

- **The scanner's accuracy**, ±0.2mm in laser mode. This is how far a point on the mesh can be from the true surface.
- **Surface noise**, how rough the mesh is at a small scale. It can be much smaller than the accuracy figure, which is why a scan can look smooth and still sit 0.1mm off.
- **The accuracy of the finished model**, which depends on how it was built. A bore we measure with a gauge is as good as the gauge. A freeform curve that only exists in the scan is no better than the scan. 

So a STEP file made this way can be tighter than the scan on the features we can reach with a tool, and no tighter on the ones we can't. We'll tell you which is which when we quote.

One more thing to bear in mind: we're working from a **single physical part**. Every part is made within a tolerance, so yours may sit at the upper or lower limit. A model built from it matches that part, which isn't necessarily the nominal design dimension. For example, a part is designed with a 10.0mm hole in it, but the drill was blunt on the part you supply for scanning and conversion. When I measure the hole it measures 9.8mm, so that is what I model, as I don't know that the hole is meant to be 10.0mm. The hole could be made at 9.7mm on parts made from my STEP file, and so be in tolerance but not work as it now out of the original tolerance.


## Materials, and what scans badly

- **Matte, hard surfaces** scan best.
- **Shiny, transparent or very dark parts** can be prepared with a temporary scanning spray that evaporates after scanning. The spray goes on very thin, but it is the reason we ask what the part is made of before we quote.
- **Deep holes and blind pockets** are hard for a scanner to see into. We can measure those by hand.
- **Threads** are not resolved by a scan. We identify them with thread gauges and model the tapping size from the gauge.
- **Soft or flexible parts** move under their own weight, so the scan captures them in one shape, which may not be the shape they have in use.
- **Anything hidden** inside an assembly or behind another surface has to be taken apart first, or it isn't there.

## Pricing

Scanning starts at **$55**, with a 30% premium for 24-hour express. CAD conversion also starts at **$55**, and the price depends on part geometry. It is agreed with you before work starts. What moves the price:

- **A simple bracket**, mostly flats, holes and a few fillets, sits near the minimum.
- **A part with compound curves**, like the hub cap, costs more, because each curved surface has to be built from sections instead of dimensioned.
- **A part with many small features**, like ribs, text or fine teeth, costs more because every one has to be decided on and checked.

<!-- TODO(price): replace the three descriptions above with 2-3 real jobs and the dollar figures charged, e.g. "bracket with four holes: $__". -->

See [pricing](/#pricing) for the full table.

## Using AI to speed up the rebuild

Part of the rebuild can be handed to an AI assistant. In the [scan to SolidWorks guide](/guides/scan-to-solidworks/), Claude drives ScanRuler to cut the sections and writes them out as a STEP file, and we then build the part on top of them. It saves a lot of clicking. It does not change the answer to the main question, which is what the designer meant, so a person still decides every dimension that matters.

<!-- TODO(draft): src/ai-assisted-reverse-engineering.md was named as an unpublished draft to fold in here, but it is not in the repo, any branch, or the stash. Merge its content into this section once the file turns up. -->

## Verify before you rely on it

Scans are provided on a best-effort basis. Check the scan and any recreated model against the physical part before using it for critical applications. Our [service disclaimer](/quote/#disclaimer) has the details.

## Questions

**Can you make a STEP file from any scan?** Not automatically. Simple geometry converts well. Organic shapes can be rebuilt as surfaces, but not as a parametric model with design intent.

**Do I get the STL as well as the STEP?** Yes. The STL comes with every scan (PLY on request).

**How do I know the STEP is right?** We compare the model against the scan as we build it, as in the example above. You should still check critical dimensions on the part, which is what the disclaimer is for.

<!-- TODO(confirm): decide whether to offer the deviation report (3D Mesh Compare HTML report) to customers with a STEP file. If yes, say so here and in the 3d-scan-to-step-file page. -->

**Can you scan something I can't ship?** Yes, see [3D scanning in New Hampshire](/3d-scanning-new-hampshire/) for local and on-site options.

## How to start

[Request a quote](/quote/) with photos of the part from several angles, approximate dimensions and material, and mention that you're interested in CAD conversion. We'll recommend the right scan type and send a quote. The [process](/#how-it-works) is: photos and quote, ship with a return label, scan, approve and pay, receive files and your part.

<!-- TODO Not sure the scan quality is enough for your part? Download the [sample scans](/sample-scans/) first. -->

Once you have your STEP file, see [prototyping services](/prototyping/) for where to get it machined or printed.

Related: [3D scan to STEP file](/3d-scan-to-step-file/), [3D scanning for 3D printing](/3d-scanning-for-3d-printing/) and [3D scanning in New Hampshire](/3d-scanning-new-hampshire/).
