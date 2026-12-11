import { AppOptions, DEVICETYPE_WEBGL2, createGraphicsDevice, featureLightsBasic } from 'playcanvas/webgl';

import { run } from '../scene.js';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('app'));

// the WebGL entry point: no WebGPU device and no WGSL shader chunks in the bundle
const device = await createGraphicsDevice(canvas, {
    deviceTypes: [DEVICETYPE_WEBGL2],
    antialias: true
});

run(device, canvas, { AppOptions, features: [featureLightsBasic] });
