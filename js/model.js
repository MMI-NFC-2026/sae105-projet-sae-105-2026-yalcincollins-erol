const viewer = document.querySelector("[data-model]");
const modelName = viewer.dataset.model;
const preview = viewer.querySelector("img");
const still = preview.getAttribute("src");
const animation = still.replace(".webp", "-tour.webp");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const canvas = document.createElement("canvas");
canvas.setAttribute("aria-hidden", "true");
let visible = false;
let loading = false;
let usePreview = location.protocol === "file:";
let draw;
let frame;
let lastTime;
let angle = 32 * Math.PI / 180;

// Chaque pilule tourne sur son axe et reste de son côté du cadre.
function moveCapsules(model, rotation) {
  model.children.forEach((pill, index) => {
    const side = index === 0 ? -1 : 1;
    const phase = rotation + side;
    pill.position.set(side * 1.48, side * .32 * (1 + Math.sin(rotation)), 0);
    pill.rotation.set(.16 + .4 * Math.sin(phase), side * rotation, .54 + .16 * Math.cos(phase), "ZXY");
  });
}

// Seul le modèle de la page en cours est chargé.
async function prepareModel() {
  const context = canvas.getContext("webgl2", {
    alpha: true, antialias: true, powerPreference: "low-power"
  });
  if (!context) throw new Error("WebGL 2 indisponible");

  const T = await import("./vendor/three.min.js");
  const loader = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder);
  const { scene: model } = await loader.loadAsync(`../assets/models/${modelName}.glb`);
  const capsules = modelName === "capsules";
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true });
  const size = capsules ? 80 : 120;
  renderer.setSize(7 * size, 6 * size, false);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = capsules ? .78 : .98;

  const camera = new T.PerspectiveCamera(22.1, 7 / 6, .1, 24);
  const scene = new T.Scene();
  const room = new T.RoomEnvironment();
  const environment = new T.PMREMGenerator(renderer);
  scene.environment = environment.fromScene(room, .04).texture;
  scene.environmentIntensity = capsules ? .3 : .38;
  environment.dispose();
  room.dispose();

  function light(color, power, x, y, z) {
    const source = new T.DirectionalLight(color, power);
    source.position.set(x, y, z);
    scene.add(source);
  }
  light(0x7bdfff, 3.8, 2, 2, -4);

  let move;
  if (capsules) {
    camera.position.z = 7.9;
    model.scale.setScalar(.456);
    scene.add(model);
    light(0xe4f0ff, 1.9, 3, 4, 4);
    light(0xff9988, 4, -4, 2, -3);
    model.traverse(part => {
      if (part.material?.emissiveMap) part.material.emissiveIntensity *= .85;
      if (part.material?.transparent) part.material.emissiveIntensity = .3;
    });
    move = rotation => moveCapsules(model, rotation);
  } else {
    camera.position.set(0, 3.05, 7.25);
    camera.lookAt(0, -.12, 0);
    light(0xc4e5ff, 1.9, 3, 4, 4);
    light(0xdce9fa, 2.4, -4, 2, -3);
    light(0xe9effa, .65, -4, .3, 1);
    model.traverse(part => {
      if (part.material?.emissiveMap) {
        part.material.roughness = .45;
        part.material.emissiveIntensity = Math.min(5, part.material.emissiveIntensity);
      }
    });
    // Centrer le laptop sur son axe de rotation.
    const pivot = new T.Group();
    const center = new T.Box3().setFromObject(model, true).getCenter(new T.Vector3());
    model.position.sub(center);
    pivot.add(model);
    scene.add(pivot);
    move = rotation => { pivot.rotation.y = rotation; };
  }

  return rotation => {
    move(rotation);
    renderer.render(scene, camera);
  };
}

// Un tour en douze secondes, avec environ trente images par seconde.
function rotateModel(now) {
  const elapsed = now - lastTime;
  if (elapsed >= 32) {
    angle -= elapsed * 2 * Math.PI / 12000;
    draw(angle);
    lastTime = now;
  }
  frame = requestAnimationFrame(rotateModel);
}

async function updateModel() {
  cancelAnimationFrame(frame);
  if (reducedMotion.matches || usePreview) {
    // L'animation précalculée fonctionne aussi en ouvrant le HTML directement.
    const animate = !reducedMotion.matches && visible && !document.hidden;
    preview.src = animate ? animation : still;
    viewer.replaceChildren(preview);
    return;
  }
  if (!visible || document.hidden || loading) return;
  if (!draw) {
    loading = true;
    try {
      draw = await prepareModel();
      draw(angle);
    } catch {
      usePreview = true;
    }
    loading = false;
    updateModel();
    return;
  }
  viewer.replaceChildren(canvas);
  lastTime = performance.now();
  frame = requestAnimationFrame(rotateModel);
}

// Suspendre le rendu quand le modèle quitte l'écran.
const observer = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateModel();
});
observer.observe(viewer);
document.addEventListener("visibilitychange", updateModel);
reducedMotion.addEventListener("change", updateModel);
canvas.addEventListener("webglcontextlost", () => {
  usePreview = true;
  updateModel();
});
