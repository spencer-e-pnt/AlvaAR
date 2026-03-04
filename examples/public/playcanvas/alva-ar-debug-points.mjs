/**
 * AlvaAR Debug Points Script (PlayCanvas ESM)
 *
 * Visualizes AlvaAR's tracked feature points as a 2D overlay.
 * Useful for debugging — shows where SLAM is finding features in the video.
 *
 * When tracking is lost, AlvaAR still detects 2D feature points.
 * This script renders them as small dots on a canvas overlay so
 * users can see the system is actively searching for features.
 *
 * Attach to any entity. Listens for 'alva:points' events from
 * the AlvaArTracking script.
 */

import { Script } from 'playcanvas';

export class AlvaArDebugPoints extends Script {

    static scriptName = 'alvaArDebugPoints';

    /**
     * @attribute
     * Color of the feature point dots (CSS color string)
     */
    dotColor = 'rgba(255, 255, 255, 0.8)';

    /**
     * @attribute
     * Size of each feature point dot in pixels
     */
    dotSize = 2;

    /**
     * @attribute
     * Whether to show points only when tracking is lost (true)
     * or always (false)
     */
    showOnlyWhenLost = true;

    // --- Private ---

    /** @type {HTMLCanvasElement|null} Overlay canvas for drawing points */
    _overlayCanvas = null;

    /** @type {CanvasRenderingContext2D|null} */
    _ctx = null;

    /** @type {boolean} */
    _isTracking = false;

    /**
     * Called once on initialization.
     *
     * Pseudocode:
     *   - Create a transparent canvas overlay on top of the PlayCanvas canvas
     *   - Listen for tracking state events from AlvaArTracking
     *   - Listen for feature point data
     */
    initialize() {
        // --- Create overlay canvas ---
        // const pcCanvas = this.app.graphicsDevice.canvas;
        // this._overlayCanvas = document.createElement( 'canvas' );
        // this._overlayCanvas.width = pcCanvas.width;
        // this._overlayCanvas.height = pcCanvas.height;
        // this._overlayCanvas.style.cssText = `
        //     position: absolute;
        //     top: 0; left: 0;
        //     width: 100%; height: 100%;
        //     pointer-events: none;
        //     z-index: 10;
        // `;
        // pcCanvas.parentElement.style.position = 'relative';
        // pcCanvas.parentElement.appendChild( this._overlayCanvas );
        // this._ctx = this._overlayCanvas.getContext( '2d' );

        // --- Listen for tracking events ---
        // this.app.on( 'alva:tracking:found', () => { this._isTracking = true; } );
        // this.app.on( 'alva:tracking:lost', () => { this._isTracking = false; } );
        // this.app.on( 'alva:points', ( points ) => { this._drawPoints( points ); } );

        this.on( 'destroy', () => {
            // if ( this._overlayCanvas && this._overlayCanvas.parentElement )
            // {
            //     this._overlayCanvas.parentElement.removeChild( this._overlayCanvas );
            // }
        });
    }

    /**
     * Draws feature points on the overlay canvas.
     *
     * @param {Array<{x: number, y: number}>} points - 2D feature point positions
     */
    _drawPoints( points ) {
        // if ( !this._ctx ) return;
        // if ( this.showOnlyWhenLost && this._isTracking ) return;

        // this._ctx.clearRect( 0, 0, this._overlayCanvas.width, this._overlayCanvas.height );

        // this._ctx.fillStyle = this.dotColor;
        // for ( const p of points )
        // {
        //     this._ctx.fillRect( p.x, p.y, this.dotSize, this.dotSize );
        // }
    }

    /**
     * Clear the overlay every frame if tracking.
     *
     * @param {number} dt
     */
    update( dt ) {
        // if ( this._isTracking && this._ctx )
        // {
        //     this._ctx.clearRect( 0, 0, this._overlayCanvas.width, this._overlayCanvas.height );
        // }
    }
}
