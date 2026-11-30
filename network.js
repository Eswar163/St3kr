const layer = document.querySelector('.network-scene');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

function start(THREE) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  layer.append(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.021);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 130);
  camera.position.set(0, 8, 22);
  camera.lookAt(0, 0, -12);

  const grid = new THREE.GridHelper(120, 60, 0xc32b43, 0x712136);
  grid.position.set(0, -3, -25);
  grid.material.transparent = true;
  grid.material.opacity = 0.59;
  scene.add(grid);

  const nodes = new THREE.Group();
  scene.add(nodes);
  const surface = new THREE.IcosahedronGeometry(1);
  const wire = new THREE.EdgesGeometry(surface);
  const edgeMaterial = new THREE.LineBasicMaterial({
    color: 0xdc4560, transparent: true, opacity: 0.72
  });
  const faceMaterial = new THREE.MeshBasicMaterial({
    color: 0x521020, transparent: true, opacity: 0.34, depthWrite: false
  });
  const positions = [
    [9, 5, -3, 3.8], [-10, 1, -6, 2.8], [16, 4, -23, 3.4],
    [-15, 7, -25, 3.0], [2, 6, -36, 2.2], [-6, 1, -18, 1.7],
    [8, -1, -24, 1.9], [13, 9, -32, 1.8], [-19, 2, -39, 2.6]
  ];
  positions.forEach(([x, y, z, scale], index) => {
    const node = new THREE.Group();
    node.position.set(x, y, z);
    node.scale.setScalar(scale);
    node.rotation.set(0.25, index * 0.8, 0.15);
    node.add(new THREE.Mesh(surface, faceMaterial), new THREE.LineSegments(wire, edgeMaterial));
    nodes.add(node);
  });

  const orbit = new THREE.Group();
  orbit.position.set(9, 4, -8);
  orbit.rotation.set(0.9, -0.4, -0.25);
  const ringMaterial = new THREE.LineBasicMaterial({
    color: 0xb9304a, transparent: true, opacity: 0.50
  });
  for (const radius of [4.5, 5.8, 7.0]) {
    const points = Array.from({ length: 72 }, (_, i) => {
      const theta = i / 72 * Math.PI * 2;
      return new THREE.Vector3(radius * Math.cos(theta), radius * Math.sin(theta), 0);
    });
    const ringGeometry = new THREE.BufferGeometry().setFromPoints(points);
    orbit.add(new THREE.LineLoop(ringGeometry, ringMaterial));
  }
  scene.add(orbit);

  function render() {
    renderer.render(scene, camera);
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = layer;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }
  function syncMotion() {
    renderer.setAnimationLoop(
      motion.matches || document.hidden ? null : time => {
        nodes.children.forEach((node, index) => {
          node.rotation.set(0.2 + time * 0.00012, index + time * 0.00019, 0.1);
        });
        render();
      }
    );
    render();
  }
  resize();
  syncMotion();
  window.addEventListener('resize', resize, { passive: true });
  motion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  renderer.domElement.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    renderer.setAnimationLoop(null);
    layer.classList.remove('has-webgl');
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    layer.classList.add('has-webgl');
    resize();
    syncMotion();
  });
  layer.classList.add('has-webgl');
}

if (layer) import('./assets/three.module.js').then(start).catch(error => {
  console.warn('Using the static background:', error);
});

const topLink = document.querySelector('.scroll-top');
if (topLink) {
  let pending = false;
  function updateTopLink() {
    pending = false;
    const show = window.scrollY > 480;
    topLink.hidden = !show && document.activeElement !== topLink;
  }
  window.addEventListener('scroll', () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(updateTopLink);
    }
  }, { passive: true });
  topLink.addEventListener('blur', updateTopLink);
  updateTopLink();
}
