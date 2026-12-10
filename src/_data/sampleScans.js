// Sample scans shown on /sample-scans/. Fill in the nulls as you scan each part.
//
// LINKS TO /sample-scans/ ARE CURRENTLY REMOVED from the site. When this page has real files, put them back in:
//   - src/_includes/navigation.njk: a "Sample Scans" <li> after "Examples", in the mobile menu and the desktop menu
//   - src/_includes/footer.njk: a "Sample Scans" link in the Explore list, after "Examples"
//   - src/3d-scan-to-step-file.md: the "Can I try it first?" question in the Questions section
//   - src/reverse-engineering-3d-scanning.md: the commented-out "Not sure the scan quality is enough" line
// Also delete `noindex: true` and add `tags: indexable` in src/sample-scans.njk.
//
// Anything left as null renders as a visible "TODO(spec)" / "TODO(scan)" marker on the page, so it is
// easy to see what is missing: search the built page for "TODO". Copy the whole object to add a part.
//
// Files: put STLs in src/assets/scans/samples/ and give the href as "/assets/scans/samples/<name>.stl".
//        Cloudflare Pages rejects any single file over 25 MiB, so keep each STL under that (or host it on R2).
// Viewer: optional. The in-browser viewer only reads GLB, so export a reduced GLB copy to
//        src/assets/scans/samples/ and set `viewer` (leave null to hide the viewer for that part).
// Shots: put the PNG in /screenshots/ (the `shot` shortcode resizes it) and set `file` to its name.
module.exports = [
  {
    id: "part-1",
    name: null, // e.g. "Cast aluminum bracket"
    summary: null, // one or two sentences: what the part is and why it makes a good test
    material: null, // e.g. "Anodized aluminum, 80 mm long" (say if scanning spray was used)
    viewer: null, // e.g. { src: "/assets/scans/samples/part-1.glb", scale: 1000, label: "Interactive 3D scan of ..." }
    files: [
      {
        kind: "Raw scan",
        href: null, // "/assets/scans/samples/part-1-raw.stl"
        scanMode: null, // "Laser" or "Infrared"
        pointSpacing: null, // e.g. "0.10 mm"
        triangles: null, // e.g. "1,240,000"
        fileSize: null, // e.g. "59 MB"
        accuracy: null, // e.g. "±0.2 mm (laser mode)"
        cleanup: null, // e.g. "None. Exactly as it came off the scanner."
      },
      {
        kind: "Processed scan",
        href: null, // "/assets/scans/samples/part-1-processed.stl"
        scanMode: null,
        pointSpacing: null,
        triangles: null,
        fileSize: null,
        accuracy: null,
        cleanup: null, // e.g. "Stray fragments removed, 3 small holes filled, reduced to 9 MB (surface moved 0.004 mm on average)."
      },
    ],
    shots: [
      // { file: "sample-part-1-closeup.png", alt: "Close-up of ...", caption: "Close-up of the ... at 100% zoom." },
      // Leave empty to show a "TODO(scan)" placeholder.
    ],
  },
];
