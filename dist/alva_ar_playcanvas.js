/**
 * AlvaAR PlayCanvas Connector
 *
 * Bridges AlvaAR's SLAM pose output (4x4 matrix) to PlayCanvas entities.
 *
 * Example usage:
 *      import * as pc from 'playcanvas';
 *      import { AlvaAR } from './alva_ar.js';
 *      import { AlvaARConnectorPC } from './alva_ar_playcanvas.js';
 *
 *      const alva = await AlvaAR.Initialize( width, height );
 *      const applyPose = AlvaARConnectorPC.Initialize( pc );
 *
 *      // In your update loop:
 *      const pose = alva.findCameraPose( imageData );
 *
 *      if ( pose )
 *      {
 *          applyPose( pose, cameraEntity );
 *      }
 */

class AlvaARConnectorPC
{
    /**
     * Creates a pose applicator function bound to the PlayCanvas math library.
     *
     * @param {object} pc - The PlayCanvas module (import * as pc from 'playcanvas')
     * @returns {Function} A function (pose, entity) that applies a 4x4 SLAM pose to a PlayCanvas entity
     */
    static Initialize( pc )
    {
        return ( pose, entity ) =>
        {
            // AlvaAR returns a 16-element Float32Array representing a 4x4 column-major matrix.
            // PlayCanvas Mat4 also uses column-major order, so we can set it directly.
            const m = new pc.Mat4();
            m.set( pose );

            // Extract rotation as quaternion
            const r = new pc.Quat();
            r.setFromMat4( m );

            // Extract translation from the matrix (elements 12, 13, 14 in column-major)
            const tx = pose[12];
            const ty = pose[13];
            const tz = pose[14];

            // Apply coordinate system conversion:
            // AlvaAR uses OpenCV convention (Y-down, Z-forward)
            // PlayCanvas uses Y-up, Z-backward (right-handed)
            // Negate X rotation component and Y/Z translation to convert
            entity.setRotation( -r.x, r.y, r.z, r.w );
            entity.setPosition( tx, -ty, -tz );
        };
    }

    /**
     * Creates a pose applicator that returns raw position/rotation values
     * without applying them to an entity. Useful for custom interpolation
     * or when working inside ESM script update loops.
     *
     * @param {object} pc - The PlayCanvas module
     * @returns {Function} A function (pose) => { position: Vec3, rotation: Quat }
     */
    static CreatePoseExtractor( pc )
    {
        return ( pose ) =>
        {
            const m = new pc.Mat4();
            m.set( pose );

            const r = new pc.Quat();
            r.setFromMat4( m );

            return {
                position: new pc.Vec3( pose[12], -pose[13], -pose[14] ),
                rotation: new pc.Quat( -r.x, r.y, r.z, r.w )
            };
        };
    }
}

export { AlvaARConnectorPC };
