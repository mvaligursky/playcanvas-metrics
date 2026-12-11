import {
    AppBase,
    Asset,
    Color,
    Entity,
    FILLMODE_NONE,
    LIGHTFALLOFF_INVERSESQUARED,
    Mesh,
    MeshInstance,
    PlaneGeometry,
    StandardMaterial,
    Vec3,
    featureGltfBasic,
    featureRender,
    featureTextureImage
} from 'playcanvas';

import modelUrl from '../assets/playcanvas-cube.glb?url';

const TARGET = new Vec3(0, 0.5, 0);

// shadow settings shared by the three lights; the default depth and normal biases suit the scene
const SHADOWS = { castShadows: true, shadowResolution: 1024 };

/**
 * Builds and starts the scene on an already created graphics device. The device, the AppOptions
 * and the device-specific features come from the variant's entry point ('playcanvas',
 * 'playcanvas/webgl' or 'playcanvas/webgpu'), so that each bundle only contains the devices it
 * supports.
 *
 * @param {import('playcanvas').GraphicsDevice} device - The graphics device.
 * @param {HTMLCanvasElement} canvas - The canvas.
 * @param {{ AppOptions: typeof import('playcanvas').AppOptions, features: object[] }} entry - The
 * AppOptions of the entry point, and the features from it the scene needs.
 */
export function run(device, canvas, entry) {
    const options = new entry.AppOptions();
    options.graphicsDevice = device;
    // glTF without compressed meshes, and the PNG and JPEG textures embedded in it; the lights
    // come from the entry point
    options.features = [featureRender, featureGltfBasic, featureTextureImage, ...entry.features];

    const app = new AppBase(canvas);
    app.init(options);
    app.setCanvasFillMode(FILLMODE_NONE);
    app.scene.ambientLight = new Color(0.2, 0.2, 0.2);
    // the omni and spot lights are clustered, with shadows; area lights and cookies are off by
    // default
    app.scene.lighting.shadowsEnabled = true;

    // frames only count once the model is on screen
    const metrics = { deviceType: device.deviceType, firstFrameMs: null, frames: 0 };
    window.__metrics = metrics;
    let model = null;
    app.on('frameend', () => {
        if (model) {
            metrics.firstFrameMs ??= performance.now();
            metrics.frames++;
        }
    });

    // a light shines down its -Y axis; this places it and points that axis at the target
    const addLight = (name, position, data) => {
        const light = new Entity(name);
        light.addComponent('light', { ...SHADOWS, ...data });
        light.setPosition(position);
        light.lookAt(TARGET);
        light.rotateLocal(90, 0, 0);
        app.root.addChild(light);
    };

    // every light has intensity 1 and is dimmed through its colour, as in the implementation for
    // older engines; v3 applies intensity in linear space, so either would now draw the same
    addLight('directional', new Vec3(3, 6, 4), {
        type: 'directional',
        color: new Color(0.7, 0.7, 0.7),
        shadowDistance: 20
    });
    addLight('omni', new Vec3(-2.5, 2, 1.5), {
        type: 'omni',
        color: new Color(0.5, 0.275, 0.1),
        range: 10,
        falloffMode: LIGHTFALLOFF_INVERSESQUARED
    });
    addLight('spot', new Vec3(2.5, 4, -1.5), {
        type: 'spot',
        color: new Color(0.3, 0.55, 1),
        range: 14,
        innerConeAngle: 20,
        outerConeAngle: 30,
        falloffMode: LIGHTFALLOFF_INVERSESQUARED
    });

    const groundMaterial = new StandardMaterial();
    groundMaterial.diffuse = new Color(0.6, 0.6, 0.6);
    groundMaterial.update();
    const ground = new Entity('ground');
    ground.addComponent('render', {
        meshInstances: [new MeshInstance(Mesh.fromGeometry(device, new PlaneGeometry()), groundMaterial)],
        castShadows: false
    });
    ground.setLocalScale(12, 1, 12);
    app.root.addChild(ground);

    const camera = new Entity('camera');
    camera.addComponent('camera', { fov: 45, clearColor: new Color(0.1, 0.12, 0.16) });
    camera.setPosition(0, 3, 6);
    camera.lookAt(TARGET);
    app.root.addChild(camera);

    // ?pose=<seconds> holds the model at that time, so a screenshot can be compared to the reference
    const pose = new URLSearchParams(location.search).get('pose');
    let time = pose === null ? 0 : Number(pose);
    app.on('update', (dt) => {
        if (pose === null) {
            time += dt;
        }
        model?.setEulerAngles(0, 20 * time, 0);
    });

    const asset = new Asset('playcanvas-cube', 'container', { url: modelUrl });
    asset.ready(() => {
        model = asset.resource.instantiateRenderEntity();
        model.setPosition(TARGET);
        app.root.addChild(model);
    });
    app.assets.add(asset);
    app.assets.load(asset);

    app.start();
}
