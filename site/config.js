/* ─────────────────────────────────────────────────────────────────────
   Site Configuration
   Edit values here to change defaults without touching the source code.
   ───────────────────────────────────────────────────────────────────── */

window.SITE_CONFIG = {

  // ── Graph defaults (initial values before user interacts) ──────
  defaults: {
    nodeCount: 13,        // requested count, raised to include all linked destinations
    density: 0.3,       // edge density: 0 = sparse, 1 = dense
    zoom: 0.7,       // camera zoom multiplier
    speed: 1,       // idle spin speed multiplier
    layout: "distributed",  // "distributed" | "random" | "spring" | "spherical" | "kamada-kawai"
    curveStrength: 0,         // edge curvature toward center: 0 = straight, 1 = max curve
    mode: "light",   // color mode: "light" | "cream" | "dark"
    grain: 0,        // CSS page grain overlay opacity: 0–100 (0 = use in-render ISO 800 film grain)
    blogAsNodes: false,     // show blog posts as clickable graph nodes
  },

  // ── Fixed front focus and circular aperture ───────────────────
  dof: {
    focus: 540,            // distance from camera, everything closer stays sharp
    fStop: 1.4,            // smaller number = stronger background blur
    focalLength: 50,       // virtual lens in scene units, used to size the pupil
    maxBlur: 16,           // aperture radius limit in CSS pixels
    renderScale: 1.5,      // supersampling (1–2)
    vignette: 0.05,
    pageGrain: 0.06,        // texture on the reading panel (0–1)
    grain: 0.070,           // ISO 800 film grain intensity (H&D midtone-weighted; 0 = off)
    grainSize: 0.85,        // physical silver-halide clump size in CSS pixels
    grainChroma: 0,      // colour-film dye-cloud channel separation (0 = B&W, ~0.22 = colour 800)
    grainFps: 0,           // film-gate grain cadence in fps (0 = static still frame)
  },

  // ── Scene / camera ─────────────────────────────────────────────
  scene: {
    fogNear: 760,           // distance where fog begins (world units)
    fogFar: 1600,          // distance where fog is fully opaque
    fitPortrait: true,      // frame the graph by the shorter viewport dimension
    cameraZ: 800,           // camera distance from origin
    cameraFov: 45,            // base field-of-view in degrees (before zoom)
    cameraNear: 10,           // near clipping plane
    cameraFar: 3000,          // far clipping plane
    edgeFadeMin: 1,          // opacity-toward-fog of the farthest edges — atmospheric fade, separate from lens blur (0 = invisible, 1 = no fade)
  },

  // ── Node appearance ────────────────────────────────────────────
  nodes: {
    baseRadius: 64, // base node diameter in world units
    fillerScale: 0.78, // scale multiplier for filler (non-clickable) nodes
    meridians: 4,        // great circles through the poles (integer)
    parallels: 8,        // latitude divisions from pole to pole (integer)
    lineWidth: 1.0,     // grid stroke in CSS pixels
    gridOpacity: 0.68,   // grid contrast relative to the outline
    hoverTint: 0.15,     // accent wash inside selected sphere
    highlightLinks: true,
    shading: 0.95,       // tube highlight strength (0–1)
    edgeThickness: 4.4,  // edge tube radius (normal edges) — thin tubes dissolve under the frost blur
  },

  motion: {
    hoverMs: 55,        // hover tint easing time constant
    kickDistance: 10,   // world units, set to 0 to disable
    kickMs: 380,        // time for one damped bounce
    linkMs: 130,       // text hover transition
    linkLift: 1.5,      // CSS pixels
  },

  // ── Layout tuning ──────────────────────────────────────────────
  layout: {
    panelClearance: 245,   // desktop space for controls in CSS pixels (0 = centred)
    nodeGap: 14,          // projected spacing in world units at graph centre (-1 disables)
    radialVariation: 0.62, // pull some nodes into the interior (0 = shell, 1 = full depth)
    sphereRadius: 324,     // radius for distributed and spherical layouts
    springIdealDist: 200,     // ideal edge length for spring & Kamada-Kawai
    springIters: 220,     // iteration count for spring relaxation
    kkIters: 200,     // iteration count for Kamada-Kawai stress minimization
    randomSpread: 600,     // coordinate range for random layout (±spread/2)
  },

  // ── Idle rotation ──────────────────────────────────────────────
  idle: {
    spinRate: 0.0009,   // radians/frame when idle (full-screen graph)
    asideSpinRate: 0.0004,   // radians/frame when sidebar is open
    idleDelay: 800,      // ms of inactivity before idle spin starts
    asideIdleDelay: 1500,     // ms of inactivity before aside idle spin starts
  },
};
