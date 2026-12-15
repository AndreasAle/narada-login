'use strict';

/**
 * Builds a 3D model of the mascot from its 2D artwork:
 *  - the silhouette is "inflated" into a rounded body,
 *  - bright areas of the artwork are raised slightly so the carving catches light,
 *  - a mirrored back side closes the shape.
 * Lit with a warm studio environment so the gold reads as metal.
 */
const MascotModel = (() => {
  const GRID_WIDTH = 320;       // height-field resolution (vertices across)
  const BODY_DEPTH = 0.072;     // how far the body bulges out, in model units
  const CARVING_DEPTH = 0.022;  // extra relief from the artwork's brightness

  function supportsWebGL() {
    const canvas = document.createElement('canvas');
    return Boolean(window.THREE && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  }

  function loadImage(src) {
    const img = new Image();
    img.src = src;
    return img.decode().then(() => img);
  }

  /** Returns a Float32Array of heights, one per vertex, row by row from the top. */
  function buildHeightField(img, cols, rows) {
    const sample = (filter) => {
      const canvas = document.createElement('canvas');
      canvas.width = cols;
      canvas.height = rows;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.filter = filter;
      ctx.drawImage(img, 0, 0, cols, rows);
      return ctx.getImageData(0, 0, cols, rows).data;
    };

    const silhouette = (blur) => {
      const mask = document.createElement('canvas');
      mask.width = cols;
      mask.height = rows;
      const maskCtx = mask.getContext('2d');
      maskCtx.drawImage(img, 0, 0, cols, rows);
      maskCtx.globalCompositeOperation = 'source-in';
      maskCtx.fillStyle = '#fff';
      maskCtx.fillRect(0, 0, cols, rows);

      const canvas = document.createElement('canvas');
      canvas.width = cols;
      canvas.height = rows;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, cols, rows);
      ctx.filter = `blur(${blur}px)`;
      ctx.drawImage(mask, 0, 0);
      return ctx.getImageData(0, 0, cols, rows).data;
    };

    const color = sample('none');
    const soft = silhouette(8);    // falls off gradually from the edge inward
    const sharp = silhouette(1.2); // keeps carving away from the very edge

    let heights = new Float32Array(cols * rows);
    for (let i = 0; i < heights.length; i++) {
      const alpha = color[i * 4 + 3] / 255;
      if (alpha < 0.4) continue;

      const inside = Math.max(0, (soft[i * 4] / 255 - 0.42) / 0.58);
      const brightness = (color[i * 4] * 0.3 + color[i * 4 + 1] * 0.59 + color[i * 4 + 2] * 0.11) / 255;
      const edgeFade = sharp[i * 4] / 255;

      heights[i] = Math.pow(inside, 0.6) * BODY_DEPTH + brightness * CARVING_DEPTH * edgeFade + 0.004;
    }

    for (let pass = 0; pass < 3; pass++) heights = boxBlur(heights, cols, rows);

    for (let i = 0; i < heights.length; i++) {
      if (color[i * 4 + 3] < 40) heights[i] = 0;
    }
    return heights;
  }

  function boxBlur(values, cols, rows) {
    const out = new Float32Array(values.length);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        let sum = 0;
        let count = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
            sum += values[ny * cols + nx];
            count++;
          }
        }
        out[y * cols + x] = sum / count;
      }
    }
    return out;
  }

  /** A soft, warm "photo studio" used only for reflections. */
  function createEnvironment(renderer) {
    const studio = new THREE.Scene();
    studio.add(new THREE.Mesh(
      new THREE.BoxGeometry(8, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0x6b5135, side: THREE.BackSide }),
    ));

    const addLightPanel = (width, height, position, color, intensity) => {
      const panel = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(color).multiplyScalar(intensity),
          side: THREE.DoubleSide,
          toneMapped: false,
        }),
      );
      panel.position.set(...position);
      panel.lookAt(0, 0, 0);
      studio.add(panel);
    };
    addLightPanel(4, 2, [-2.5, 3, 2], 0xfff1d6, 6);   // key, top left
    addLightPanel(3, 3, [3, 1, 1], 0xffe2b0, 3);      // fill, right
    addLightPanel(6, 1, [0, -3.5, 1], 0xffd08a, 1.5); // floor bounce
    addLightPanel(2, 4, [0, 1, -3.5], 0xffffff, 4);   // rim, behind

    const pmrem = new THREE.PMREMGenerator(renderer);
    return pmrem.fromScene(studio, 0.03).texture;
  }

  async function mount(container, src, rotation) {
    if (!supportsWebGL()) return false;

    const img = await loadImage(src);
    const aspect = img.naturalHeight / img.naturalWidth;
    const cols = GRID_WIDTH;
    const rows = Math.round(GRID_WIDTH * aspect);

    const geometry = new THREE.PlaneGeometry(1, aspect, cols - 1, rows - 1);
    const heights = buildHeightField(img, cols, rows);
    const positions = geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) positions.setZ(i, heights[i]);
    geometry.computeVertexNormals();

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.className = 'mascot__canvas';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.environment = createEnvironment(renderer);
    scene.add(new THREE.HemisphereLight(0xfff6e6, 0x8a5a2a, 0.6));

    const keyLight = new THREE.DirectionalLight(0xfff0d8, 2.2);
    keyLight.position.set(-1.6, 2, 2.4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffc77a, 1.6);
    rimLight.position.set(2, 0.5, -2);
    scene.add(rimLight);

    const texture = new THREE.Texture(img);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texture.needsUpdate = true;

    const front = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
      map: texture,
      alphaTest: 0.45,
      metalness: 0.3,
      roughness: 0.4,
      envMapIntensity: 0.95,
    }));

    const back = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
      map: texture,
      alphaTest: 0.45,
      metalness: 0.55,
      roughness: 0.42,
      color: 0xcfa46a,
      envMapIntensity: 1.1,
    }));
    back.scale.z = -1;

    const model = new THREE.Group();
    model.add(front, back);
    scene.add(model);

    const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 20);

    // The canvas is larger than its box so the model isn't clipped while turning.
    const resize = () => {
      const box = container.getBoundingClientRect();
      const width = Math.max(1, box.width * 1.5);
      const height = Math.max(1, box.height * 1.25);
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = (aspect / 0.8) / 2 / Math.tan((camera.fov * Math.PI) / 360);
      camera.updateProjectionMatrix();
    };
    resize();
    new ResizeObserver(resize).observe(container);

    const render = () => {
      model.rotation.x = THREE.MathUtils.degToRad(rotation.x);
      model.rotation.y = THREE.MathUtils.degToRad(rotation.y);
      renderer.render(scene, camera);
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);

    return true;
  }

  return { mount };
})();
