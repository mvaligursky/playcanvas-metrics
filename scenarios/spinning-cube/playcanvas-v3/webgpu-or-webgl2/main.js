import { AppOptions, DEVICETYPE_WEBGL2, DEVICETYPE_WEBGPU, createGraphicsDevice, featureLightsBasic } from 'playcanvas';

import { run } from '../scene.js';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('app'));

// the root entry point: WebGPU when the browser has it, WebGL2 otherwise, so both devices ship
const device = await createGraphicsDevice(canvas, {
    deviceTypes: [DEVICETYPE_WEBGPU, DEVICETYPE_WEBGL2],
    antialias: true
});

run(device, canvas, { AppOptions, features: [featureLightsBasic] });
