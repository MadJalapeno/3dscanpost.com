---
layout: article.njk
title: "Replace a Broken Plastic Part with 3D Scanning | 3DScanPost"
breadcrumb: "Replace a broken plastic part"
description: "Replace a broken plastic part by 3D scanning it: what to scan, handling the break, mesh or CAD, which plastic to print in, and when it isn't worth it."
permalink: /guides/replace-broken-plastic-part/
tags:
  - indexable
  - guide
ogType: article
parent:
  name: Guides
  url: /guides/
schema: article
---

# How to replace a broken plastic part with 3D scanning

The handle on our dishwasher broke recently. The dishwasher is at least 20 years old and so there is no chance of getting a replacement part, and we're also in the process of redoing our kitchen. So we wanted something that would last a short while until we're ready to buy a new one.

I'm sure this happens a lot - a plastic clip snaps, a knob cracks, and the manufacturer stopped making it years ago. You can't buy the part, and nobody has a drawing. This is where a 3D scan earns its keep: it records the shape of the part you have, and from that you can print or machine a new one.

We scanned the old handle, reverse engineered it and then printed it in nylon as an HP Multi Jet Fusion (MJF) part. We now have a replacement part that will probably outlive the dishwasher!

It isn't always the right answer, so this guide starts with how to decide, then walks through the job from the broken pieces to a part that fits.

## First: do you need a scan?

Try the cheaper routes before you scan anything.

- **Buy the original.** There are lots of sites that do sell obscure parts for old machines. Search by the part number, or by the make and model of the thing it came from. 
- **Look for an existing file.** Someone may have already modeled it. Search sites like Printables and Thingiverse for the model of the machine, along with the word "replacement".
- **Measure and model it yourself.** For a flat or simple part, calipers and ten minutes in CAD is faster than any scanner. Parts that are mostly a flat outline with holes can often be traced from a photo, which our [FAQ](/#faq) covers.

A scan makes sense when the part has curves, angles or surfaces that mate with something else, and the dimensions would take hours to capture by hand. Think of a handle with a grip shape, a housing with ribs and bosses, or a clip with a hooked profile. If you're unsure, send us photos and we'll advise.

## What to scan

1. **A good one, if you have it.** If the same part is intact somewhere, such as the other side of a pair or a second unit, scan that. It has all the geometry the broken one lost.
2. **The broken pieces, if you don't.** A scan of the pieces still shows the surfaces on either side of the break. If they will stay together long enough to scan that's as good as a complete part, but if a piece is missing we can 'guestimate' the missing section if it's simple. 
3. **A mirror version.** If the part is one of a left and right pair, a scan of one side can be mirrored in CAD to make the other.

## Handling the break

A fracture surface is jagged and tells you nothing about the shape of the part. What you want from the scan is the geometry on either side of it, then to model across the gap.

- **If the pieces fit back together cleanly,** you can hold them in place with gravity and scan them as one. Avoid glue where you can, because it adds thickness and fills the detail you need unless it's a very light coating.
- **If they don't,** scan each piece separately and align them afterwards in CAD, using the surfaces that survived. 
- **If a piece is missing,** the scan will have a gap. Whoever builds the replacement has to infer what was there, from symmetry, from the mating part, or as a last resort a good photograph found online. Say so when you ask for a quote.

## Shiny, black or translucent plastic

Plastic parts are often black, glossy or translucent, which are the three things a laser scanner dislikes. A temporary scanning spray fixes it, and it evaporates after scanning. We ask what the part is made of before we quote for that reason. The [reverse engineering page](/reverse-engineering-3d-scanning/) lists what else scans badly.

## Mesh or CAD model?

The scan comes back as a mesh, usually an STL: a skin of triangles. You have two options from there.

- **Print the mesh directly.** For organic shapes with no critical dimensions, such as a knob, a grip or a decorative cover, a repaired mesh can go straight to a printer. Files we supply will be cleaned up and then aligned using our free [3D Mesh Tools](/tools/3d-mesh-tools/).
- **Rebuild it as a CAD model.** For anything with a snap fit, a screw boss, a bearing seat or a press fit, a mesh is the wrong starting point. A scan's accuracy is ±0.2mm in laser mode, and facets blur the sharp edges that make a fit work. A STEP file with real dimensions lets you adjust a hole by a tenth of a millimeter. See [3D scan to STEP file](/3d-scan-to-step-file/). 

Another nice thing about reverse engineering a part is that you can customize it. We added heat-set threaded inserts on the dishwasher handle instead of screwing directly into the plastic like the original part.

## Why it broke, and what to print it in

A part that failed once will fail again if you copy it exactly, in the same material, with the same sharp corner.

- **Old plastic gets brittle.** UV light, heat and time make many plastics less tough, so a clip that snapped after fifteen years may have been fine when it was new. A new one in a tougher material will outlast it.
- **Look at the break.** Cracks starting at a sharp internal corner point to a stress concentration. Adding a small fillet there costs nothing in CAD, and it can make a big difference.
- **Pick the material for the job.** PLA is easy to print but brittle, and softens at fairly low temperatures, so it is a poor choice for anything that lives in a hot car or near a motor. PETG, ASA and nylon are tougher and handle heat better. For load-bearing or high-wear parts, a machined part or a service that offers other processes may be better than a hobby printer. See [prototyping services](/prototyping/).
- **Mind the layer lines.** An FDM-printed part is weakest between its layers. Orient it so the main load runs along the layers instead of trying to pull them apart, or make it as a MJF part in nylon.

## Getting the fit right

A scan gives you the shape. Whether the new part fits depends on what happens after it.

- **Check the critical dimensions with calipers** on the original part or its mating part, and don't rely on the scan alone for them. This is also how we work on the [reverse engineering](/reverse-engineering-3d-scanning/) jobs.
- **Allow for the printer.** Printed holes tend to come out a little small and printed bosses a little large, so a snap or press fit often needs a clearance adjustment in CAD. Print a small test section of the critical feature before you print the whole part.
- **Compare the new part with the scan.** If you've had the replacement modeled or printed, you can check it against the original scan to see where it differs. See [how to compare a 3D scan to a CAD model](/guides/compare-3d-scan-to-cad-model/).

## When it isn't worth it

- **The part is cheap and available.** A scan and a rebuild cost more than a new clip from the supplier.
- **It is safety critical.** Do not use a printed replacement for anything where its failure could hurt someone, or be expensive if it fails. Our [service disclaimer](/quote/#disclaimer) covers what you should check before relying on any scan.
- **There's too little left.** If the part is mostly missing and there's no mating part or good example to work from, the scan can't recover geometry that isn't there.

## How we can help

We scan your part and deliver an STL (PLY on request for color), starting at **$55**. If you need an editable model, we can rebuild it as a STEP file, with the price agreed before work starts. We don't print or machine parts, but our [prototyping page](/prototyping/) lists services that do.

Fill in the [Quote Form](/quote/), or email some photos. Include any mating part you have, and both halves of a broken one. If you can't ship it, see [3D scanning in New Hampshire](/3d-scanning-new-hampshire/).

## Questions

**Can you scan a part that's in several pieces?** Yes. Send all the pieces, and tell us which parts matter most.

**Will the replacement be as strong as the original?** That depends on the material and how it's made, more than on the scan. A printed part can be weaker or stronger than the injection-molded original, and you should test it for your use. Nylon MJF parts can often be stronger than the original.

**Do I need the broken part, or will photos do?** Photos are enough to get a quote. A scan needs the physical part.

**What if I only have a drawing, or nothing at all?** Then a scan isn't the route. We scan physical parts.

Related: [3D scanning for 3D printing](/3d-scanning-for-3d-printing/) and [reverse engineering with 3D scanning](/reverse-engineering-3d-scanning/).
