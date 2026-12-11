import { AppOptions, DEVICETYPE_WEBGPU, createGraphicsDevice, featureLightsBasic } from 'playcanvas/webgpu';

import { run } from '../scene.js';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('app'));

// the WebGPU entry point: no WebGL device and no GLSL shader chunks in the bundle
const device = await createGraphicsDevice(canvas, {
    deviceTypes: [DEVICETYPE_WEBGPU],
    antialias: true
});

run(device, canvas, { AppOptions, features: [featureLightsBasic] });
