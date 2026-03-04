/**
 * AlvaAR Plane Placement Script (PlayCanvas ESM)
 *
 * Detects horizontal planes via AlvaAR and allows placing 3D objects
 * on them. Works in tandem with the AlvaArTracking script.
 *
 * Attach to any entity in the scene. Listens for user input (tap/click)
 * and uses AlvaAR's plane detection to anchor objects in the AR world.
 *
 * Usage:
 *   - Attach AlvaArTracking to the camera entity first
 *   - Attach this script to a root entity or the camera
 *   - Set objectTemplate to an entity you want to instantiate on planes
 */

import { Script, Entity, Vec3, Quat, Color } from 'playcanvas';
import { AlvaARConnectorPC } from '../assets/alva_ar_playcanvas.js';

export class AlvaArPlanePlacement extends Script {

    static scriptName = 'alvaArPlanePlacement';

    /**
     * @attribute
     * @type {Entity}
     * Template entity to clone and place on detected planes.
     * If null, a default debug box will be created.
     */
    objectTemplate = null;

    /**
     * @attribute
     * Scale factor for placed objects
     */
    objectScale = 1.0;

    /**
     * @attribute
     * Maximum number of placed objects before recycling oldest
     * @range [1, 100]
     */
    maxObjects = 20;

    // --- Private ---

    /** @type {Entity[]} Placed object instances */
    _placedObjects = [];

    /** @type {Function|null} Pose applicator */
    _applyPose = null;

    /** @type {object|null} Reference to AlvaAR instance (obtained from tracking script) */
    _alva = null;

    /**
     * Called once when the script starts.
     *
     * Pseudocode:
     *   - Get reference to the AlvaArTracking script (on the camera entity)
     *   - Initialize the PlayCanvas connector for plane poses
     *   - Register click/tap input handlers
     */
    initialize() {
        // --- Obtain the AlvaAR instance from the tracking script ---
        // const cameraEntity = this.app.root.findByName( 'Camera' );
        // const trackingScript = cameraEntity.script.alvaArTracking;
        // this._alva = trackingScript._alva;
        // this._applyPose = AlvaARConnectorPC.Initialize( pc );

        // --- Register tap/click to trigger plane detection ---
        // this.app.mouse.on( 'mousedown', this._onInput, this );
        // if ( this.app.touch )
        // {
        //     this.app.touch.on( 'touchstart', this._onInput, this );
        // }

        this.on( 'destroy', () => {
            // this.app.mouse.off( 'mousedown', this._onInput, this );
            // if ( this.app.touch )
            // {
            //     this.app.touch.off( 'touchstart', this._onInput, this );
            // }
        });
    }

    /**
     * Handles user tap/click by attempting to detect a plane
     * and placing an object on it.
     *
     * Pseudocode:
     *   - Check if tracking is active
     *   - Call alva.findPlane() to get a plane pose
     *   - If a plane is found, create/clone an object and position it
     *
     * @param {object} event - Mouse or touch event
     */
    _onInput( event ) {
        // if ( !this._alva ) return;

        // --- Attempt plane detection ---
        // const planePose = this._alva.findPlane();
        // if ( !planePose ) return;

        // --- Create or clone the object ---
        // let obj;
        // if ( this.objectTemplate )
        // {
        //     obj = this.objectTemplate.clone();
        // }
        // else
        // {
        //     obj = this._createDebugBox();
        // }

        // --- Apply the plane pose to position the object ---
        // this._applyPose( planePose, obj );
        // obj.setLocalScale( this.objectScale, this.objectScale, this.objectScale );

        // --- Add to scene ---
        // this.app.root.addChild( obj );
        // this._placedObjects.push( obj );

        // --- Recycle oldest if over limit ---
        // if ( this._placedObjects.length > this.maxObjects )
        // {
        //     const oldest = this._placedObjects.shift();
        //     oldest.destroy();
        // }

        // this.app.fire( 'alva:plane:placed', obj );
    }

    /**
     * Creates a simple debug box entity for testing placement.
     *
     * @returns {Entity} A box entity with a default material
     */
    _createDebugBox() {
        // const box = new Entity( 'ar-placed-box' );
        // box.addComponent( 'render', {
        //     type: 'box'
        // });
        //
        // // Apply a simple colored material
        // const material = new pc.StandardMaterial();
        // material.diffuse = new Color( 0.2, 0.6, 1.0 );
        // material.update();
        // box.render.meshInstances[0].material = material;
        //
        // return box;

        return new Entity( 'ar-placed-box' );
    }

    /**
     * Remove all placed objects from the scene.
     */
    clearPlacedObjects() {
        // for ( const obj of this._placedObjects )
        // {
        //     obj.destroy();
        // }
        // this._placedObjects = [];
        // this.app.fire( 'alva:plane:cleared' );
    }
}
