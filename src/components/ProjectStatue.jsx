import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function silverMat(roughness = 0.22, metalness = 0.92, color = 0xdbe2ec) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
  });
}

function buildTrophyPedestal() {
  const pedestal = new THREE.Group();
  const darkBase = silverMat(0.38, 0.85, 0x222730);
  const chromeRing = silverMat(0.12, 0.98, 0xe8eef6);
  const topPlate = silverMat(0.24, 0.9, 0x9aa4b2);

  // Lower wide base
  const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.48, 0.16, 64), darkBase);
  tier1.position.y = -1.32;
  pedestal.add(tier1);

  // Chrome bevel ring
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.035, 16, 64), chromeRing);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -1.24;
  pedestal.add(ring);

  // Upper trophy plate
  const tier2 = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.32, 0.12, 64), topPlate);
  tier2.position.y = -1.18;
  pedestal.add(tier2);

  return pedestal;
}

/**
 * Official Minecraft Creeper proportions:
 * Head: 8x8x8, Torso: 8x12x4, Legs (x4): 4x6x4
 * Scaled so 1px = 0.085 units, standing on y = -1.12 (pedestal top)
 */
function buildNeuroCraftModel() {
  const group = new THREE.Group();
  const px = 0.085;
  const silver = silverMat(0.2, 0.94, 0xdce3ee);
  const trim = silverMat(0.14, 0.96, 0xf0f4fa);

  // Legs: 4 x 6 x 4 (y center at 3*px above pedestal)
  const legGeo = new THREE.BoxGeometry(4 * px, 6 * px, 4 * px);
  const legOffsets = [
    [-2 * px, 3 * px, 4 * px],
    [2 * px, 3 * px, 4 * px],
    [-2 * px, 3 * px, -4 * px],
    [2 * px, 3 * px, -4 * px],
  ];
  legOffsets.forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, silver);
    leg.position.set(x, y, z);
    group.add(leg);
  });

  // Torso: 8 x 12 x 4 (sits at y = 6*px to 18*px, center = 12*px)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(8 * px, 12 * px, 4 * px), trim);
  torso.position.set(0, 12 * px, 0);
  group.add(torso);

  // Head: 8 x 8 x 8 (sits at y = 18*px to 26*px, center = 22*px)
  const head = new THREE.Mesh(new THREE.BoxGeometry(8 * px, 8 * px, 8 * px), silver);
  head.position.set(0, 22 * px, 0);
  group.add(head);

  group.position.y = -1.12;
  group.rotation.y = -0.45;
  return group;
}

/**
 * High-detail angled CPU / FPGA trophy on a display stand
 */
function buildVHDEModel() {
  const root = new THREE.Group();
  const chip = new THREE.Group();

  const pcbMat = silverMat(0.4, 0.78, 0x1e242c);
  const ihsMat = silverMat(0.16, 0.96, 0xe2e8f0);
  const chromeMat = silverMat(0.08, 0.99, 0xf7faff);
  const darkDie = silverMat(0.12, 0.9, 0x353d49);

  // Multi-layer PCB substrate
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.09, 1.75), pcbMat);
  chip.add(pcb);

  // Stepped Integrated Heat Spreader (IHS)
  const ihsBase = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.1, 1.22), ihsMat);
  ihsBase.position.y = 0.095;
  chip.add(ihsBase);

  const ihsTop = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.07, 0.96), chromeMat);
  ihsTop.position.y = 0.175;
  chip.add(ihsTop);

  // Recessed central die & precision channels
  const die = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.46), darkDie);
  die.position.y = 0.215;
  chip.add(die);

  // SMD capacitors around perimeter
  const capGeo = new THREE.BoxGeometry(0.07, 0.05, 0.04);
  for (let i = -5; i <= 5; i++) {
    if (i === 0) continue;
    const c1 = new THREE.Mesh(capGeo, chromeMat);
    c1.position.set(i * 0.13, 0.07, 0.74);
    const c2 = new THREE.Mesh(capGeo, chromeMat);
    c2.position.set(i * 0.13, 0.07, -0.74);
    chip.add(c1, c2);
  }

  // Bottom contact pins
  const pinGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.1, 8);
  for (let x = -4; x <= 4; x += 2) {
    for (let z = -4; z <= 4; z += 2) {
      const pin = new THREE.Mesh(pinGeo, chromeMat);
      pin.position.set(x * 0.16, -0.09, z * 0.16);
      chip.add(pin);
    }
  }

  // Dramatic 3/4 museum tilt on a sleek display post
  chip.rotation.set(0.62, -0.45, 0.18);
  chip.position.y = -0.15;
  root.add(chip);

  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 0.95, 24), ihsMat);
  post.position.y = -0.68;
  root.add(post);

  return root;
}

/**
 * Frozen mid-explosion metallic voxel cluster above the pedestal
 */
function buildVoxelExplosionModel() {
  const group = new THREE.Group();
  const silver = silverMat(0.18, 0.95, 0xdce3ee);
  const bright = silverMat(0.1, 0.98, 0xf4f8fe);

  const count = 38;
  for (let i = 0; i < count; i++) {
    const size = 0.15 + ((i * 37) % 10) * 0.022;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(size, size, size),
      i % 3 === 0 ? bright : silver
    );

    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const radius = 0.32 + ((i * 19) % 10) * 0.095;

    mesh.position.set(
      radius * Math.sin(phi) * Math.cos(theta),
      radius * Math.sin(phi) * Math.sin(theta) + 0.05,
      radius * Math.cos(phi)
    );
    mesh.rotation.set(i * 0.45, i * 0.72, i * 0.28);
    group.add(mesh);
  }

  return group;
}

/**
 * Faceted low-poly metallic animal ring for LoopZoo
 */
function buildLowPolyAnimal(variant, mat) {
  const animal = new THREE.Group();

  // Sleek faceted body
  const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), mat);
  body.scale.set(1.35, 0.85, 0.85);
  body.position.y = 0.18;
  animal.add(body);

  // Head
  const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), mat);
  head.position.set(0.22, 0.3, 0);
  animal.add(head);

  // Variant-specific ears/snout
  if (variant === 0) {
    // Rabbit: tall ears
    const earGeo = new THREE.ConeGeometry(0.035, 0.18, 5);
    const e1 = new THREE.Mesh(earGeo, mat);
    e1.position.set(0.2, 0.46, 0.05);
    const e2 = new THREE.Mesh(earGeo, mat);
    e2.position.set(0.2, 0.46, -0.05);
    animal.add(e1, e2);
  } else if (variant === 1) {
    // Fox: pointed ears + snout
    const earGeo = new THREE.ConeGeometry(0.04, 0.1, 4);
    const e1 = new THREE.Mesh(earGeo, mat);
    e1.position.set(0.2, 0.42, 0.06);
    const e2 = new THREE.Mesh(earGeo, mat);
    e2.position.set(0.2, 0.42, -0.06);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 5), mat);
    snout.rotation.z = -Math.PI / 2;
    snout.position.set(0.34, 0.28, 0);
    animal.add(e1, e2, snout);
  } else {
    // Bear / Cat: rounded ears
    const earGeo = new THREE.SphereGeometry(0.045, 8, 8);
    const e1 = new THREE.Mesh(earGeo, mat);
    e1.position.set(0.2, 0.4, 0.07);
    const e2 = new THREE.Mesh(earGeo, mat);
    e2.position.set(0.2, 0.4, -0.07);
    animal.add(e1, e2);
  }

  // 4 legs
  const legGeo = new THREE.CylinderGeometry(0.03, 0.025, 0.16, 6);
  [
    [0.12, 0.08, 0.07],
    [0.12, 0.08, -0.07],
    [-0.12, 0.08, 0.07],
    [-0.12, 0.08, -0.07],
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, mat);
    leg.position.set(x, y, z);
    animal.add(leg);
  });

  return animal;
}

function buildLoopZooModel() {
  const group = new THREE.Group();
  const silver = silverMat(0.18, 0.94, 0xdde4ef);
  const bright = silverMat(0.12, 0.97, 0xf0f4fa);

  const count = 4;
  const radius = 0.72;
  for (let i = 0; i < count; i++) {
    const angle = (i * Math.PI * 2) / count + 0.35;
    const animal = buildLowPolyAnimal(i % 3, i % 2 === 0 ? silver : bright);
    animal.position.set(Math.cos(angle) * radius, -1.12, Math.sin(angle) * radius);
    animal.rotation.y = -angle - Math.PI / 2;
    group.add(animal);
  }

  return group;
}

function ProjectStatue({ type }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 4.5);
    camera.lookAt(0, -0.25, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Overhead spotlight shining on the statue + pedestal
    const spotLight = new THREE.SpotLight(0xffffff, 42, 16, Math.PI / 5, 0.65, 1.5);
    spotLight.position.set(1.8, 5.2, 3.2);
    spotLight.target.position.set(0, -0.6, 0);
    scene.add(spotLight, spotLight.target);

    const rimLight = new THREE.DirectionalLight(0xaec4e2, 1.6);
    rimLight.position.set(-4, 2, -3);
    const ambient = new THREE.AmbientLight(0xd8e2f0, 0.65);
    scene.add(rimLight, ambient);

    // Smash Bros pedestal + static statue
    scene.add(buildTrophyPedestal());

    let statue;
    if (type === 'neurocraft') statue = buildNeuroCraftModel();
    else if (type === 'vhde') statue = buildVHDEModel();
    else if (type === 'voxel') statue = buildVoxelExplosionModel();
    else statue = buildLoopZooModel();

    scene.add(statue);

    const renderScene = () => {
      renderer.render(scene, camera);
    };
    renderScene();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderScene();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [type]);

  return <div ref={containerRef} className="statue-canvas-wrap" aria-hidden="true" />;
}

export default ProjectStatue;
