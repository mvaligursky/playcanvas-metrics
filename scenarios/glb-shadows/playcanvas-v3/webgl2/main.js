import {
    AppOptions,
    DEVICETYPE_WEBGL2,
    createGraphicsDevice,
    featureClusteredLights,
    featureDirectionalPcf,
    featureLocalShadows
} from 'playcanvas/webgl';

import { run } from '../scene.js';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('app'));

// the WebGL entry point: no WebGPU device and no WGSL shader chunks in the bundle
const device = await createGraphicsDevice(canvas, {
    deviceTypes: [DEVICETYPE_WEBGL2],
    antialias: true
});

// directional lights with PCF shadows, and clustered omni and spot lights with shadows
run(device, canvas, {
    AppOptions,
    features: [featureDirectionalPcf, featureClusteredLights, featureLocalShadows]
});
