/**
 * AlvaAR Video Feed Script (PlayCanvas ESM)
 *
 * Renders the camera/video feed as a background layer behind the 3D scene.
 * In AR, the real-world video must appear behind the virtual objects.
 *
 * PlayCanvas doesn't have a built-in "AR camera passthrough" so this script
 * creates a full-screen quad textured with the video feed, rendered with a
 * separate camera at a lower priority/layer.
 *
 * Attach to a dedicated entity (e.g., "VideoFeed"). This script creates
 * its own camera + quad to render the background.
 *
 * Usage:
 *   - Create an entity and attach this script
 *   - Call setVideoSource() with a <video> element (camera or file)
 *   - The video will render as the background of the scene
 */

import { Script, Entity, Layer, Color, LAYERID_UI } from 'playcanvas';

export class AlvaArVideoFeed extends Script {

    static scriptName = 'alvaArVideoFeed';

    /**
     * @attribute
     * Name of the layer to render the video background on.
     * A custom layer is created if it doesn't exist.
     */
    layerName = 'AlvaVideoBackground';

    /**
     * @attribute
     * Camera priority — should be lower than the main AR camera so
     * the video renders first (behind 3D content).
     */
    cameraPriority = -1;

    // --- Private ---

    /** @type {HTMLVideoElement|null} */
    _videoElement = null;

    /** @type {pc.Texture|null} Video texture updated each frame */
    _videoTexture = null;

    /** @type {Entity|null} Background camera entity */
    _bgCamera = null;

    /** @type {Entity|null} Full-screen quad entity */
    _bgQuad = null;

    /** @type {pc.Layer|null} Custom layer for the background */
    _bgLayer = null;

    /**
     * Called once on initialization.
     *
     * Pseudocode:
     *   - Create a custom layer for the video background
     *   - Create a camera entity that only renders this layer
     *   - Create a screen-space quad textured with the video
     *   - Set camera priority lower than the main scene camera
     */
    initialize() {
        // --- Create background layer ---
        // this._bgLayer = new Layer( { name: this.layerName } );
        // this.app.scene.layers.push( this._bgLayer );

        // --- Create background camera ---
        // this._bgCamera = new Entity( 'AlvaAR-BG-Camera' );
        // this._bgCamera.addComponent( 'camera', {
        //     clearColorBuffer: true,
        //     clearDepthBuffer: true,
        //     clearColor: new Color( 0, 0, 0 ),
        //     priority: this.cameraPriority,
        //     layers: [ this._bgLayer.id ],
        //     farClip: 2,
        //     nearClip: 0.1,
        //     projection: pc.PROJECTION_ORTHOGRAPHIC,
        //     orthoHeight: 0.5
        // });
        // this._bgCamera.setPosition( 0, 0, 1 );
        // this.app.root.addChild( this._bgCamera );

        // --- Create full-screen quad ---
        // this._bgQuad = new Entity( 'AlvaAR-BG-Quad' );
        // this._bgQuad.addComponent( 'render', { type: 'plane' } );
        // this._bgQuad.setLocalEulerAngles( 90, 0, 0 );
        // this._bgQuad.setLocalScale( 1, 1, 1 );  // Adjust aspect ratio
        // this._bgLayer && ( this._bgQuad.render.layers = [ this._bgLayer.id ] );
        // this.app.root.addChild( this._bgQuad );

        this.on( 'destroy', () => {
            // if ( this._bgCamera ) this._bgCamera.destroy();
            // if ( this._bgQuad ) this._bgQuad.destroy();
            // if ( this._videoTexture ) this._videoTexture.destroy();
        });
    }

    /**
     * Attach a video source (camera stream or video file).
     * Creates a PlayCanvas Texture from the video element.
     *
     * @param {HTMLVideoElement} videoEl - A playing <video> element
     */
    setVideoSource( videoEl ) {
        // this._videoElement = videoEl;

        // --- Create a dynamic texture from the video ---
        // this._videoTexture = new pc.Texture( this.app.graphicsDevice, {
        //     format: pc.PIXELFORMAT_RGB8,
        //     width: videoEl.videoWidth,
        //     height: videoEl.videoHeight,
        //     mipmaps: false,
        //     minFilter: pc.FILTER_LINEAR,
        //     magFilter: pc.FILTER_LINEAR,
        //     addressU: pc.ADDRESS_CLAMP_TO_EDGE,
        //     addressV: pc.ADDRESS_CLAMP_TO_EDGE
        // });

        // --- Assign to the background quad's material ---
        // const material = new pc.StandardMaterial();
        // material.diffuseMap = this._videoTexture;
        // material.emissiveMap = this._videoTexture;
        // material.useLighting = false;
        // material.update();
        // this._bgQuad.render.meshInstances[0].material = material;

        // --- Adjust quad aspect ratio to match video ---
        // const aspect = videoEl.videoWidth / videoEl.videoHeight;
        // this._bgQuad.setLocalScale( aspect, 1, 1 );
    }

    /**
     * Called every frame. Uploads the latest video frame to the GPU texture.
     *
     * @param {number} dt - Delta time
     */
    update( dt ) {
        // if ( !this._videoElement || !this._videoTexture ) return;
        // if ( this._videoElement.readyState < this._videoElement.HAVE_CURRENT_DATA ) return;

        // --- Transfer video frame to texture ---
        // const source = this._videoTexture.lock();
        // const ctx = source.getContext( '2d' );
        // ctx.drawImage( this._videoElement, 0, 0 );
        // this._videoTexture.unlock();
        //
        // --- Alternative: use setSource for direct video upload ---
        // this._videoTexture.setSource( this._videoElement );
    }
}
