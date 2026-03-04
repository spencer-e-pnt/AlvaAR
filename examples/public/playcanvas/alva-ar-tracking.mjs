/**
 * AlvaAR Tracking Script (PlayCanvas ESM)
 *
 * Core SLAM tracking script that processes video frames through AlvaAR
 * and applies the resulting camera pose to the PlayCanvas camera entity.
 *
 * Attach this script to your camera entity. It manages the full pipeline:
 *   1. Capture video frames to an offscreen canvas
 *   2. Feed ImageData to AlvaAR for SLAM processing
 *   3. Apply the resulting pose to the entity's transform
 *   4. Fire events for tracking state changes
 *
 * Usage:
 *   - Add a camera component to an entity
 *   - Attach this script to the same entity
 *   - Set the videoElement attribute to a playing <video> or pass it at runtime
 */

import { Script, Entity, Color } from 'playcanvas';
import { AlvaARConnectorPC } from '../assets/alva_ar_playcanvas.js';

export class AlvaArTracking extends Script {

    static scriptName = 'alvaArTracking';

    /**
     * @attribute
     * Width of the processing canvas (should match video/camera resolution)
     */
    canvasWidth = 640;

    /**
     * @attribute
     * Height of the processing canvas
     */
    canvasHeight = 480;

    /**
     * @attribute
     * Field of view for AlvaAR camera intrinsics (degrees)
     */
    fov = 45;

    /**
     * @attribute
     * Target processing framerate — AlvaAR is CPU-intensive,
     * so throttling below the render loop can improve perf
     */
    processingFps = 30;

    // --- Private state (not exposed as attributes) ---

    /** @type {Function|null} Pose applicator from AlvaARConnectorPC */
    _applyPose = null;

    /** @type {object|null} AlvaAR instance */
    _alva = null;

    /** @type {HTMLVideoElement|null} */
    _videoElement = null;

    /** @type {HTMLCanvasElement|null} */
    _offscreenCanvas = null;

    /** @type {CanvasRenderingContext2D|null} */
    _ctx = null;

    /** @type {boolean} Whether we currently have a valid pose */
    _isTracking = false;

    /** @type {number} Timestamp of last processed frame */
    _lastFrameTime = 0;

    /**
     * Called once after attributes are assigned and the entity hierarchy is ready.
     *
     * Pseudocode:
     *   - Import AlvaAR dynamically (it ships as a standalone ES module + WASM)
     *   - Initialize the SLAM system with canvas dimensions and FOV
     *   - Create the PlayCanvas pose connector
     *   - Set up the offscreen canvas for frame capture
     */
    async initialize() {
        // --- Dynamic import of AlvaAR (WASM module) ---
        // const { AlvaAR } = await import( '../assets/alva_ar.js' );
        // this._alva = await AlvaAR.Initialize( this.canvasWidth, this.canvasHeight, this.fov );

        // --- Create PlayCanvas connector ---
        // import * as pc from 'playcanvas';
        // this._applyPose = AlvaARConnectorPC.Initialize( pc );

        // --- Offscreen canvas for video frame capture ---
        // this._offscreenCanvas = document.createElement( 'canvas' );
        // this._offscreenCanvas.width = this.canvasWidth;
        // this._offscreenCanvas.height = this.canvasHeight;
        // this._ctx = this._offscreenCanvas.getContext( '2d', { willReadFrequently: true } );

        // --- Subscribe to destroy for cleanup ---
        this.on( 'destroy', () => {
            this._alva = null;
            this._offscreenCanvas = null;
            this._ctx = null;
            this._videoElement = null;
        });
    }

    /**
     * Attach a video source at runtime (camera feed or video file).
     *
     * @param {HTMLVideoElement} videoEl - A playing video element
     */
    setVideoSource( videoEl ) {
        // this._videoElement = videoEl;
    }

    /**
     * Called every frame by the PlayCanvas engine.
     *
     * Pseudocode:
     *   - Throttle to processingFps
     *   - Draw current video frame to offscreen canvas
     *   - Extract ImageData
     *   - Call alva.findCameraPose( imageData )
     *   - If pose returned → apply to this.entity via connector
     *   - If no pose → fire 'tracking:lost' event, optionally render feature points
     *
     * @param {number} dt - Delta time in seconds
     */
    update( dt ) {
        // if ( !this._alva || !this._videoElement || this._videoElement.paused ) return;

        // --- Throttle processing ---
        // const now = performance.now();
        // const interval = 1000 / this.processingFps;
        // if ( now - this._lastFrameTime < interval ) return;
        // this._lastFrameTime = now;

        // --- Capture frame ---
        // this._ctx.drawImage(
        //     this._videoElement,
        //     0, 0,
        //     this._videoElement.videoWidth, this._videoElement.videoHeight,
        //     0, 0,
        //     this.canvasWidth, this.canvasHeight
        // );
        // const imageData = this._ctx.getImageData( 0, 0, this.canvasWidth, this.canvasHeight );

        // --- Run SLAM ---
        // const pose = this._alva.findCameraPose( imageData );

        // --- Apply result ---
        // if ( pose )
        // {
        //     this._applyPose( pose, this.entity );
        //     if ( !this._isTracking )
        //     {
        //         this._isTracking = true;
        //         this.app.fire( 'alva:tracking:found' );
        //     }
        // }
        // else
        // {
        //     if ( this._isTracking )
        //     {
        //         this._isTracking = false;
        //         this.app.fire( 'alva:tracking:lost' );
        //     }
        //
        //     // Optionally get feature points for debug visualization:
        //     // const points = this._alva.getFramePoints();
        //     // this.app.fire( 'alva:points', points );
        // }
    }

    /**
     * Reset the SLAM system. Clears all keyframes and map points.
     * Useful when the user wants to restart tracking or the scene has changed.
     */
    resetTracking() {
        // if ( this._alva ) this._alva.reset();
        // this._isTracking = false;
        // this.app.fire( 'alva:tracking:reset' );
    }
}
