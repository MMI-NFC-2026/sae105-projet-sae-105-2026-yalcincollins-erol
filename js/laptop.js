const laptopLink = document.querySelector(".laptop");
const laptopImage = laptopLink.querySelector("img");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const canvas = document.createElement("canvas");
let visible = false;
let loading = false;
let usePreview = location.protocol === "file:";
let draw;
let frame;
let lastTime;
let angle = 32 * Math.PI / 180;

// Les bibliothèques et le modèle 3D sont servis par le site.
async function prepareLaptop() {
  const context = canvas.getContext("webgl2", {
    alpha: true, antialias: true, powerPreference: "low-power"
  });
  if (!context) throw new Error("WebGL 2 indisponible");

  const T = await import("./vendor/three.min.js");
  const loader = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder);
  const { scene: model } = await loader.loadAsync("../assets/models/cyberpunk-laptop.glb");
  const renderer = new T.WebGLRenderer({ canvas, context, alpha: true });
  renderer.setSize(560, 480, false);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .98;

  const camera = new T.PerspectiveCamera(22.1, 7 / 6, .1, 24);
  camera.position.set(0, 3.05, 7.25);
  camera.lookAt(0, -.12, 0);

  // Centrer le modèle pour que le clavier tourne autour de son propre axe.
  const scene = new T.Scene();
  const pivot = new T.Group();
  const center = new T.Box3().setFromObject(model, true).getCenter(new T.Vector3());
  model.position.sub(center);
  pivot.add(model);
  scene.add(pivot);

  // Reflets de la coque et luminosité des écrans.
  const room = new T.RoomEnvironment();
  const environment = new T.PMREMGenerator(renderer);
  scene.environment = environment.fromScene(room, .04).texture;
  scene.environmentIntensity = .38;
  environment.dispose();
  room.dispose();
  model.traverse(part => {
    if (part.material?.emissiveMap) {
      part.material.roughness = .45;
      part.material.emissiveIntensity = Math.min(5, part.material.emissiveIntensity);
    }
  });
  function light(color, power, x, y, z) {
    const source = new T.DirectionalLight(color, power);
    source.position.set(x, y, z);
    scene.add(source);
  }
  light(0xc4e5ff, 1.9, 3, 4, 4);
  light(0xff0300, 9, -4, 2, -3);
  light(0xff0700, 3, -4, .3, 1);
  light(0x7bdfff, 3.8, 2, 2, -4);

  return rotation => {
    pivot.rotation.y = rotation;
    renderer.render(scene, camera);
  };
}

// Un tour en douze secondes, avec environ trente images par seconde.
function rotateLaptop(now) {
  const elapsed = now - lastTime;
  if (elapsed >= 32) {
    angle -= elapsed * 2 * Math.PI / 12000;
    draw(angle);
    lastTime = now;
  }
  frame = requestAnimationFrame(rotateLaptop);
}

async function updateLaptop() {
  cancelAnimationFrame(frame);
  if (reducedMotion.matches || usePreview) {
    // L'animation précalculée fonctionne aussi en ouvrant le HTML directement.
    const animate = !reducedMotion.matches && visible && !document.hidden;
    laptopImage.src = animate ? "../assets/images/laptop-tour.webp" : "../assets/images/laptop.webp";
    laptopLink.replaceChildren(laptopImage);
    return;
  }
  if (!visible || document.hidden || loading) return;
  if (!draw) {
    loading = true;
    try {
      draw = await prepareLaptop();
      draw(angle);
    } catch {
      usePreview = true;
    }
    loading = false;
    updateLaptop();
    return;
  }
  laptopLink.replaceChildren(canvas);
  lastTime = performance.now();
  frame = requestAnimationFrame(rotateLaptop);
}

// Suspendre le rendu quand le laptop quitte l'écran.
const observer = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updateLaptop();
});
observer.observe(laptopLink);
document.addEventListener("visibilitychange", updateLaptop);
reducedMotion.addEventListener("change", updateLaptop);
canvas.addEventListener("webglcontextlost", () => {
  usePreview = true;
  updateLaptop();
});
