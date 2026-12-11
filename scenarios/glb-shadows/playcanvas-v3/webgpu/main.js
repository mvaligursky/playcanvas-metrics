import {
    AppOptions,
    DEVICETYPE_WEBGPU,
    createGraphicsDevice,
    featureClusteredLights,
    featureDirectionalPcf,
    featureLocalShadows
} from 'playcanvas/webgpu';

import { run } from '../scene.js';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('app'));

// the WebGPU entry point: no WebGL device and no GLSL shader chunks in the bundle
const device = await createGraphicsDevice(canvas, {
    deviceTypes: [DEVICETYPE_WEBGPU],
    antialias: true
});

// directional lights with PCF shadows, and clustered omni and spot lights with shadows
run(device, canvas, {
    AppOptions,
    features: [featureDirectionalPcf, featureClusteredLights, featureLocalShadows]
});
