let scene, camera, renderer, currentModel;

init();
animate();
detectMobile();

function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
  camera.position.z = 5;

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight * 0.7);
  document.getElementById("viewer").appendChild(renderer.domElement);

  const light = new THREE.HemisphereLight(0xffffff, 0x444444);
  scene.add(light);
}

function loadModel(name) {
  const loader = new THREE.OBJLoader();

  if (currentModel) {
    scene.remove(currentModel);
  }

  loader.load(`models/${name}`, function (obj) {
    currentModel = obj;
    scene.add(obj);
  });
}

function animate() {
  requestAnimationFrame(animate);

  if (currentModel) {
    currentModel.rotation.y += 0.01;
  }

  renderer.render(scene, camera);
}

function detectMobile() {
  const isMobile = /Android|iPhone/i.test(navigator.userAgent);

  if (isMobile) {
    document.getElementById("arButton").disabled = false;
  }
}


document.getElementById("arButton").addEventListener("click", () => {
  alert("Modo AR activado (simulación)");
});