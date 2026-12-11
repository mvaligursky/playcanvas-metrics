import {
    AppOptions,
    DEVICETYPE_WEBGL2,
    DEVICETYPE_WEBGPU,
    createGraphicsDevice,
    featureClusteredLights,
    featureDirectionalPcf,
    featureLocalShadows
} from 'playcanvas';

import { run } from '../scene.js';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('app'));

// the root entry point: WebGPU when the browser has it, WebGL2 otherwise, so both devices ship
const device = await createGraphicsDevice(canvas, {
    deviceTypes: [DEVICETYPE_WEBGPU, DEVICETYPE_WEBGL2],
    antialias: true
});

// directional lights with PCF shadows, and clustered omni and spot lights with shadows
run(device, canvas, {
    AppOptions,
    features: [featureDirectionalPcf, featureClusteredLights, featureLocalShadows]
});
