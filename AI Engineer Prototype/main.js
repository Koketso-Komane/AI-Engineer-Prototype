main.js
let scene, camera, renderer, controls, currentModel;

init();

function init() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);

  camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / 450,
    0.1,
    1000
  );
  camera.position.set(0, 1.5, 3);

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, 450);
  document.getElementById("viewer").appendChild(renderer.domElement);

  controls = new THREE.OrbitControls(camera, renderer.domElement);

  const light = new THREE.HemisphereLight(0xffffff, 0x444444, 1);
  scene.add(light);

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}

document.getElementById("generateBtn").addEventListener("click", async () => {
  const input = document.getElementById("objectInput").value;
  if (!input) return;

  const result = await interpretObject(input);

  document.getElementById("summary").innerText = result.summary;

  loadModel(result.model);
});

function loadModel(modelFile) {
  const loader = new THREE.GLTFLoader();

  if (currentModel) {
    scene.remove(currentModel);
  }

  loader.load(`assets/${modelFile}`, (gltf) => {
    currentModel = gltf.scene;
    currentModel.position.set(0, 0, 0);
    currentModel.scale.set(1, 1, 1);
    scene.add(currentModel);
  });
}
