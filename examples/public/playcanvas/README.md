# AlvaAR + PlayCanvas Integration Plan

## Overview

This directory contains a proposed integration of [AlvaAR](https://github.com/nicolo-mn/AlvaAR) (browser-based visual SLAM) with [PlayCanvas](https://playcanvas.com/) using PlayCanvas's modern **ESM Script** system (`.mjs` files extending `Script`).

AlvaAR already ships a Three.js connector (`alva_ar_three.js`). This plan mirrors that pattern for PlayCanvas, providing an equivalent connector plus a set of modular ESM scripts that handle the full AR pipeline.

## Architecture

### How AlvaAR Works (Engine-Agnostic)

```
Video/Camera Frame
    ↓
Canvas 2D Context → ImageData (RGBA)
    ↓
AlvaAR WASM Module (findCameraPose)
    ↓
4x4 Pose Matrix (Float32Array, 16 elements, column-major)
    ↓
Engine-Specific Connector (decompose → rotation + translation)
    ↓
3D Engine Camera Transform
```

AlvaAR's core output is a **4x4 transformation matrix**. It is completely engine-agnostic — the only engine-specific piece is the connector that converts this matrix into the target engine's coordinate system and applies it to a camera.

### Three.js Connector (Existing — 40 lines)

```js
// dist/alva_ar_three.js
class AlvaARConnectorTHREE {
    static Initialize(THREE) {
        return (pose, quaternion, position) => {
            const m = new THREE.Matrix4().fromArray(pose);
            const r = new THREE.Quaternion().setFromRotationMatrix(m);
            const t = new THREE.Vector3(pose[12], pose[13], pose[14]);
            quaternion.set(-r.x, r.y, r.z, r.w);
            position.set(t.x, -t.y, -t.z);
        };
    }
}
```

### PlayCanvas Connector (New — `alva_ar_playcanvas.js`)

The PlayCanvas connector follows the same pattern:

```js
// dist/alva_ar_playcanvas.js
class AlvaARConnectorPC {
    static Initialize(pc) {
        return (pose, entity) => {
            const m = new pc.Mat4(); m.set(pose);
            const r = new pc.Quat(); r.setFromMat4(m);
            entity.setRotation(-r.x, r.y, r.z, r.w);
            entity.setPosition(pose[12], -pose[13], -pose[14]);
        };
    }
}
```

Key differences from Three.js:
- PlayCanvas uses `entity.setPosition()` / `entity.setRotation()` instead of directly setting quaternion/position objects
- `Mat4.set()` accepts a flat array (same column-major order as AlvaAR output)
- Same coordinate system conversion (negate rotation X, negate position Y/Z)

## File Structure

```
dist/
├── alva_ar.js                  # Core WASM module (unchanged)
├── alva_ar_three.js            # Existing Three.js connector
└── alva_ar_playcanvas.js       # NEW: PlayCanvas connector

examples/public/playcanvas/
├── README.md                   # This file
├── example-camera.html         # Full example: camera → SLAM → PlayCanvas
├── alva-ar-tracking.mjs        # ESM Script: core SLAM tracking loop
├── alva-ar-video-feed.mjs      # ESM Script: video background rendering
├── alva-ar-plane-placement.mjs # ESM Script: tap-to-place on detected planes
└── alva-ar-debug-points.mjs    # ESM Script: feature point visualization
```

## ESM Scripts

All scripts use PlayCanvas's modern ESM pattern:

```js
import { Script } from 'playcanvas';

export class MyScript extends Script {
    static scriptName = 'myScript';

    /** @attribute */
    someConfig = 10;

    initialize() { /* setup */ }
    update(dt)   { /* per-frame */ }
}
```

### 1. `alva-ar-tracking.mjs` — Core Tracking

**Purpose:** The main script. Attach to the camera entity. Processes video frames through AlvaAR and applies the SLAM pose to the camera.

**Responsibilities:**
- Dynamically imports AlvaAR (WASM module)
- Creates an offscreen canvas for frame capture
- Throttles SLAM processing to a configurable FPS (default 30)
- Fires app-level events: `alva:tracking:found`, `alva:tracking:lost`, `alva:points`
- Exposes `resetTracking()` for manual SLAM reset

**Attributes:**
| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `canvasWidth` | number | 640 | Processing resolution width |
| `canvasHeight` | number | 480 | Processing resolution height |
| `fov` | number | 45 | Camera FOV for intrinsics |
| `processingFps` | number | 30 | SLAM throttle rate |

### 2. `alva-ar-video-feed.mjs` — Video Background

**Purpose:** Renders the live camera feed behind the 3D scene. PlayCanvas doesn't have a built-in AR passthrough, so this creates a dedicated layer with a lower-priority camera and a full-screen quad textured with the video.

**Approach:**
- Creates a custom `Layer` for isolation
- Adds an orthographic camera rendering only that layer (priority -1)
- Creates a `plane` entity textured with a dynamic `pc.Texture`
- Updates the texture source each frame from the `<video>` element

**Attributes:**
| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `layerName` | string | `'AlvaVideoBackground'` | Custom layer name |
| `cameraPriority` | number | -1 | Render order (lower = earlier) |

### 3. `alva-ar-plane-placement.mjs` — Object Placement

**Purpose:** Lets users tap/click to detect a horizontal plane and place a 3D object on it. Uses `alva.findPlane()` which returns a 4x4 pose for the detected plane.

**Approach:**
- Listens for mouse/touch input
- Calls `alva.findPlane()` on tap
- Clones a template entity (or creates a debug box) and positions it with the plane pose
- Manages a pool of placed objects (recycling oldest when limit reached)

**Attributes:**
| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `objectTemplate` | Entity | null | Entity to clone on placement |
| `objectScale` | number | 1.0 | Scale of placed objects |
| `maxObjects` | number | 20 | Max placed objects |

### 4. `alva-ar-debug-points.mjs` — Feature Point Overlay

**Purpose:** Debug visualization. Draws AlvaAR's tracked 2D feature points as dots on a transparent canvas overlay. Helps users see where SLAM is detecting features.

**Approach:**
- Creates an HTML canvas overlay on top of the PlayCanvas canvas
- Listens for `alva:points` events
- Draws small rectangles at each point position
- Auto-clears when tracking is active

**Attributes:**
| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `dotColor` | string | `'rgba(255,255,255,0.8)'` | Point color |
| `dotSize` | number | 2 | Point size in pixels |
| `showOnlyWhenLost` | boolean | true | Hide points during tracking |

## Implementation Roadmap

### Phase 1: Core Connector (Current — Stubbed)
- [x] Create `AlvaARConnectorPC` with pose decomposition
- [x] Create `AlvaARConnectorPC.CreatePoseExtractor` for script-level use
- [x] Stub all four ESM scripts with documented pseudocode
- [x] Create example HTML with full pipeline outline

### Phase 2: Video Feed & Tracking (Next)
- [ ] Uncomment and test `alva-ar-video-feed.mjs` — verify video renders as background
- [ ] Uncomment and test `alva-ar-tracking.mjs` — verify SLAM runs and poses apply
- [ ] Validate coordinate system conversion matches Three.js behavior
- [ ] Test with both camera (`getUserMedia`) and video file inputs

### Phase 3: Plane Placement & Polish
- [ ] Uncomment and test `alva-ar-plane-placement.mjs`
- [ ] Uncomment and test `alva-ar-debug-points.mjs`
- [ ] Add equivalent video file example (`example-video.html`)
- [ ] Performance profiling: compare CPU overhead vs Three.js example

### Phase 4: Production Readiness
- [ ] Add PlayCanvas connector to the build system (`src/slam/CMakeLists.txt` post-js)
- [ ] Copy connector to `examples/public/assets/` alongside the Three.js one
- [ ] Add to project README alongside Three.js usage docs
- [ ] Consider npm package export (`playcanvas` as optional peer dependency)

## Key Technical Considerations

### Coordinate Systems
AlvaAR outputs poses in an OpenCV-style convention (Y-down, Z-forward). Both the Three.js and PlayCanvas connectors apply the same conversion:
- Negate the X component of the rotation quaternion
- Negate the Y and Z components of the translation vector

### Video Texture Performance
PlayCanvas's `pc.Texture.setSource(videoElement)` can upload video frames directly to the GPU. This avoids the intermediate canvas copy used in the Three.js example's 2D context approach. This should be benchmarked — it may provide better performance for the background feed.

### WASM Module Loading
AlvaAR's WASM module (`alva_ar.js`) is ~4.2MB. It uses dynamic `import()` in the tracking script so it doesn't block the PlayCanvas application startup. The WASM binary is embedded as base64 in single-file mode.

### Layer Isolation
The video background uses a separate PlayCanvas `Layer` and orthographic camera. This ensures the video quad doesn't interfere with depth testing, lighting, or shadow casting in the main 3D scene.

### ESM Script Registration
PlayCanvas ESM scripts auto-register when imported. Each script file uses `static scriptName = '...'` which PlayCanvas uses to map the class to a string identifier for `entity.script.create()`.

## Quick Start (Once Implemented)

```html
<script type="importmap">
{ "imports": { "playcanvas": "https://cdn.jsdelivr.net/npm/playcanvas/+esm" } }
</script>
<script type="module">
    import * as pc from 'playcanvas';
    import { AlvaAR } from './assets/alva_ar.js';
    import { AlvaARConnectorPC } from './assets/alva_ar_playcanvas.js';

    // 1. Create PlayCanvas app
    const app = new pc.Application(canvas);
    app.start();

    // 2. Initialize AlvaAR
    const alva = await AlvaAR.Initialize(640, 480);
    const applyPose = AlvaARConnectorPC.Initialize(pc);

    // 3. Create camera
    const camera = new pc.Entity('Camera');
    camera.addComponent('camera');
    app.root.addChild(camera);

    // 4. In your loop:
    app.on('update', () => {
        const imageData = getFrameFromVideo(); // your video capture logic
        const pose = alva.findCameraPose(imageData);
        if (pose) applyPose(pose, camera);
    });
</script>
```
