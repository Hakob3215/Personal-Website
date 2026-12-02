import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

function silverMat(roughness = 0.2, metalness = 0.94, color = 0xdbe2ec) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
  });
}

/**
 * Accurate Minecraft Player proportions:
 * Head: 8x8x8, Torso: 8x12x4, Arms (x2): 4x12x4, Legs (x2): 4x12x4
 * Animated to a mid-walk standstill as it reaches center.
 */
function buildNeuroCraftPlayer() {
  const root = new THREE.Group();
  const px = 0.088;
  const silver = silverMat(0.18, 0.94, 0xdce3ee);
  const bright = silverMat(0.12, 0.97, 0xf2f6fc);

  // 6 individual body-part meshes positioned directly by the Verlet ragdoll skeleton
  const torso = new THREE.Mesh(new THREE.BoxGeometry(8 * px, 12 * px, 4 * px), bright);
  const head = new THREE.Mesh(new THREE.BoxGeometry(8 * px, 8 * px, 8 * px), bright);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), silver);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), silver);
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), silver);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), silver);

  [torso, head, leftArm, rightArm, leftLeg, rightLeg].forEach((m) => {
    m.castShadow = true;
    root.add(m);
  });

  head.userData = { part: 'head' };
  torso.userData = { part: 'torso' };
  leftArm.userData = { part: 'leftArm' };
  rightArm.userData = { part: 'rightArm' };
  leftLeg.userData = { part: 'leftLeg' };
  rightLeg.userData = { part: 'rightLeg' };

  root.rotation.y = -0.65;

  // 9 Verlet physics joint nodes:
  // 0:L-Hip, 1:R-Hip, 2:L-Shoulder, 3:R-Shoulder, 4:HeadTop,
  // 5:L-Hand, 6:R-Hand, 7:L-Foot, 8:R-Foot
  const restCoords = [
    [-2 * px, 12 * px, 0],
    [2 * px, 12 * px, 0],
    [-4 * px, 24 * px, 0],
    [4 * px, 24 * px, 0],
    [0, 32 * px, 0],
    [-6 * px, 12 * px, 0],
    [6 * px, 12 * px, 0],
    [-2 * px, 0, 0],
    [2 * px, 0, 0],
  ];

  const nodes = restCoords.map(([x, y, z], idx) => ({
    pos: new THREE.Vector3(x, y, z),
    prev: new THREE.Vector3(x, y, z),
    radius: idx === 4 ? 4 * px : 2 * px,
  }));

  // Bone / truss distance constraints [indexA, indexB, restLength]
  const makeLink = (a, b) => ({
    a,
    b,
    len: nodes[a].pos.distanceTo(nodes[b].pos),
  });
  const constraints = [
    // Rigid torso quad truss
    makeLink(0, 1),
    makeLink(2, 3),
    makeLink(0, 2),
    makeLink(1, 3),
    makeLink(0, 3),
    makeLink(1, 2),
    // Neck / Head pyramid
    makeLink(2, 4),
    makeLink(3, 4),
    // Ball-and-socket arms & legs
    makeLink(2, 5),
    makeLink(3, 6),
    makeLink(0, 7),
    makeLink(1, 8),
  ];
  const minHeadHipDist = 17 * px;

  // Reusable scratch vectors & matrices (zero per-frame allocations)
  const _diff = new THREE.Vector3();
  const _mid = new THREE.Vector3();
  const _xAxis = new THREE.Vector3();
  const _yAxis = new THREE.Vector3();
  const _zAxis = new THREE.Vector3();
  const _basis = new THREE.Matrix4();
  const _up = new THREE.Vector3(0, 1, 0);
  const _limbDir = new THREE.Vector3();
  const _targetNodes = restCoords.map(() => new THREE.Vector3());
  const _returnStart = restCoords.map(() => new THREE.Vector3());

  const computeWalkNodes = (swing, walkY, out) => {
    const legLen = 12 * px;
    const armLen = 12 * px;
    out[0].set(-2 * px, 12 * px + walkY, 0);
    out[1].set(2 * px, 12 * px + walkY, 0);
    out[2].set(-4 * px, 24 * px + walkY, 0);
    out[3].set(4 * px, 24 * px + walkY, 0);
    out[4].set(0, 32 * px + walkY, 0);
    // Arms swing opposite legs
    const aSwing = -swing * 0.85;
    out[5].set(-6 * px, 24 * px + walkY - Math.cos(aSwing) * armLen, Math.sin(aSwing) * armLen);
    out[6].set(6 * px, 24 * px + walkY - Math.cos(-aSwing) * armLen, Math.sin(-aSwing) * armLen);
    // Legs swing
    out[7].set(-2 * px, 12 * px + walkY - Math.cos(swing) * legLen, Math.sin(swing) * legLen);
    out[8].set(2 * px, 12 * px + walkY - Math.cos(-swing) * legLen, Math.sin(-swing) * legLen);
  };

  const syncMeshesFromNodes = () => {
    // 1. Torso orientation from hips (0,1) and shoulders (2,3)
    const hipMidX = (nodes[0].pos.x + nodes[1].pos.x) * 0.5;
    const hipMidY = (nodes[0].pos.y + nodes[1].pos.y) * 0.5;
    const hipMidZ = (nodes[0].pos.z + nodes[1].pos.z) * 0.5;
    const shMidX = (nodes[2].pos.x + nodes[3].pos.x) * 0.5;
    const shMidY = (nodes[2].pos.y + nodes[3].pos.y) * 0.5;
    const shMidZ = (nodes[2].pos.z + nodes[3].pos.z) * 0.5;

    torso.position.set((hipMidX + shMidX) * 0.5, (hipMidY + shMidY) * 0.5, (hipMidZ + shMidZ) * 0.5);
    _xAxis.subVectors(nodes[3].pos, nodes[2].pos).normalize();
    _yAxis.set(shMidX - hipMidX, shMidY - hipMidY, shMidZ - hipMidZ).normalize();
    _zAxis.crossVectors(_xAxis, _yAxis).normalize();
    _xAxis.crossVectors(_yAxis, _zAxis).normalize();
    _basis.makeBasis(_xAxis, _yAxis, _zAxis);
    torso.quaternion.setFromRotationMatrix(_basis);

    // 2. Head between shoulder midpoint and head top (4)
    head.position.set(
      (shMidX + nodes[4].pos.x) * 0.5,
      (shMidY + nodes[4].pos.y) * 0.5,
      (shMidZ + nodes[4].pos.z) * 0.5
    );
    _limbDir.set(nodes[4].pos.x - shMidX, nodes[4].pos.y - shMidY, nodes[4].pos.z - shMidZ).normalize();
    head.quaternion.setFromUnitVectors(_up, _limbDir);

    // 3. Limbs positioned & aligned between joint pairs
    const placeLimb = (mesh, aIdx, bIdx, xShift = 0) => {
      const a = nodes[aIdx].pos;
      const b = nodes[bIdx].pos;
      mesh.position.addVectors(a, b).multiplyScalar(0.5);
      if (xShift !== 0) mesh.position.addScaledVector(_xAxis, xShift);
      _limbDir.subVectors(a, b).normalize();
      mesh.quaternion.setFromUnitVectors(_up, _limbDir);
    };
    placeLimb(leftArm, 2, 5, -2 * px);
    placeLimb(rightArm, 3, 6, 2 * px);
    placeLimb(leftLeg, 0, 7, 0);
    placeLimb(rightLeg, 1, 8, 0);
  };

  const rag = {
    active: false,
    phase: 'idle',
    startTime: 0,
    lastTime: 0,
  };

  return {
    root,
    getFocusWorldPos: (out) => torso.getWorldPosition(out),
    triggerRagdoll: (now, part = 'torso', localX = 0) => {
      rag.active = true;
      rag.phase = 'physics';
      rag.startTime = now;
      rag.lastTime = now;

      // Apply a real Verlet velocity impulse directly to the hit body part's nodes!
      const sideKick = (localX >= 0 ? -1 : 1) * (0.04 + Math.random() * 0.03);
      const randJitter = () => (Math.random() - 0.5) * 0.025;

      const kickNode = (idx, vx, vy, vz) => {
        nodes[idx].prev.x = nodes[idx].pos.x - (vx + randJitter());
        nodes[idx].prev.y = nodes[idx].pos.y - (vy + randJitter() * 0.5);
        nodes[idx].prev.z = nodes[idx].pos.z - (vz + randJitter());
      };

      // Light base momentum so whole body reacts, strong localized impulse on hit part
      nodes.forEach((_, idx) => kickNode(idx, sideKick * 0.3, 0.02, -0.04));

      if (part === 'head') {
        kickNode(4, sideKick * 1.6, 0.09, -0.22);
        kickNode(2, sideKick * 0.8, 0.05, -0.12);
        kickNode(3, sideKick * 0.8, 0.05, -0.12);
      } else if (part === 'leftArm') {
        kickNode(5, -0.18, 0.1, -0.2);
        kickNode(2, -0.12, 0.06, -0.15);
      } else if (part === 'rightArm') {
        kickNode(6, 0.18, 0.1, -0.2);
        kickNode(3, 0.12, 0.06, -0.15);
      } else if (part === 'leftLeg') {
        kickNode(7, -0.14, 0.16, -0.24);
        kickNode(0, -0.06, 0.06, -0.12);
      } else if (part === 'rightLeg') {
        kickNode(8, 0.14, 0.16, -0.24);
        kickNode(1, 0.06, 0.06, -0.12);
      } else {
        // Torso gut-punch: chest & hips fly back while limbs trail behind naturally
        kickNode(0, sideKick, 0.07, -0.17);
        kickNode(1, sideKick, 0.07, -0.17);
        kickNode(2, sideKick, 0.08, -0.18);
        kickNode(3, sideKick, 0.08, -0.18);
      }
    },
    setPose: (phase, idleTime) => {
      const walkSwing = Math.sin(phase * 4.5 + 0.65 + idleTime * 0.94) * 0.48;
      const walkY = Math.abs(Math.cos(phase * 4.5 + 0.65 + idleTime * 0.94)) * 0.04;
      computeWalkNodes(walkSwing, walkY, _targetNodes);

      if (!rag.active) {
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].pos.copy(_targetNodes[i]);
          nodes[i].prev.copy(_targetNodes[i]);
        }
        syncMeshesFromNodes();
        return;
      }

      const elapsed = idleTime - rag.startTime;
      const dt = Math.min(0.025, Math.max(0.008, idleTime - rag.lastTime));
      rag.lastTime = idleTime;

      const physicsDur = 2.3;
      const returnDur = 0.85;

      if (rag.phase === 'physics') {
        const gravStep = -14.5 * dt * dt;

        // 1. Verlet integration per particle
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const vx = (n.pos.x - n.prev.x) * 0.985;
          const vy = (n.pos.y - n.prev.y) * 0.985;
          const vz = (n.pos.z - n.prev.z) * 0.985;
          n.prev.copy(n.pos);
          n.pos.x += vx;
          n.pos.y += vy + gravStep;
          n.pos.z += vz;
        }

        // 2. Iterative bone distance constraints + per-node floor collision
        for (let iter = 0; iter < 6; iter++) {
          for (let c = 0; c < constraints.length; c++) {
            const { a, b, len } = constraints[c];
            const na = nodes[a].pos;
            const nb = nodes[b].pos;
            _diff.subVectors(nb, na);
            const d = _diff.length() || 0.0001;
            const corr = ((d - len) / d) * 0.5;
            na.addScaledVector(_diff, corr);
            nb.addScaledVector(_diff, -corr);
          }

          // Keep head from folding inside torso
          _mid.addVectors(nodes[0].pos, nodes[1].pos).multiplyScalar(0.5);
          _diff.subVectors(nodes[4].pos, _mid);
          const hd = _diff.length() || 0.0001;
          if (hd < minHeadHipDist) {
            nodes[4].pos.addScaledVector(_diff, (minHeadHipDist - hd) / hd);
          }

          // Independent floor collision + friction per joint
          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (n.pos.y < n.radius) {
              n.pos.y = n.radius;
              // Floor friction dampens horizontal slide
              n.prev.x = n.pos.x - (n.pos.x - n.prev.x) * 0.82;
              n.prev.z = n.pos.z - (n.pos.z - n.prev.z) * 0.82;
            }
          }
        }

        syncMeshesFromNodes();

        if (elapsed >= physicsDur) {
          rag.phase = 'return';
          for (let i = 0; i < nodes.length; i++) {
            _returnStart[i].copy(nodes[i].pos);
          }
        }
      } else {
        const rt = (elapsed - physicsDur) / returnDur;
        if (rt >= 1) {
          rag.active = false;
          return;
        }
        const ease = rt < 0.5 ? 2 * rt * rt : 1 - Math.pow(-2 * rt + 2, 2) / 2;
        for (let i = 0; i < nodes.length; i++) {
          nodes[i].pos.lerpVectors(_returnStart[i], _targetNodes[i], ease);
          nodes[i].prev.copy(nodes[i].pos);
        }
        syncMeshesFromNodes();
      }
    },
  };
}

/**
 * Intricate, fine-detail metallic FPGA / CPU Diagnostic Board
 * Features: 4-digit 7-Segment Display (7SD), 48-pin QFP FPGA/CPU,
 * 10 slide switches + status LEDs, 5-button D-pad, PMOD/I2C headers,
 * USB/JTAG port, fine PCB traces, SMD passives, and corner standoffs.
 */
const SEVEN_SEG_MAP = {
  0: [1, 1, 1, 1, 1, 1, 0],
  1: [0, 1, 1, 0, 0, 0, 0],
  2: [1, 1, 0, 1, 1, 0, 1],
  3: [1, 1, 1, 1, 0, 0, 1],
  4: [0, 1, 1, 0, 0, 1, 1],
  5: [1, 0, 1, 1, 0, 1, 1],
  6: [1, 0, 1, 1, 1, 1, 1],
  7: [1, 1, 1, 0, 0, 0, 0],
  8: [1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 0, 1, 1],
  A: [1, 1, 1, 0, 1, 1, 1],
  B: [0, 0, 1, 1, 1, 1, 1],
  C: [1, 0, 0, 1, 1, 1, 0],
  D: [0, 1, 1, 1, 1, 0, 1],
  E: [1, 0, 0, 1, 1, 1, 1],
  F: [1, 0, 0, 0, 1, 1, 1],
};

function buildVHDECore() {
  const root = new THREE.Group();
  const board = new THREE.Group();

  const pcbMat = silverMat(0.46, 0.72, 0x13171e);
  const rimMat = silverMat(0.22, 0.94, 0x8d99ab);
  const traceMat = silverMat(0.16, 0.96, 0x9aa6b8);
  const icMat = silverMat(0.38, 0.75, 0x1d222b);
  const ihsMat = silverMat(0.15, 0.96, 0xdce3ee);
  const chromeMat = silverMat(0.08, 0.99, 0xf7faff);
  const darkHousingMat = silverMat(0.45, 0.65, 0x181c24);

  // 1. Main PCB + subtle metallic perimeter bezel
  const pcbW = 2.6;
  const pcbD = 1.95;
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(pcbW, 0.06, pcbD), pcbMat);
  pcb.castShadow = true;
  board.add(pcb);

  const bezelTop = new THREE.Mesh(new THREE.BoxGeometry(pcbW + 0.02, 0.065, 0.018), rimMat);
  bezelTop.position.z = -pcbD / 2;
  const bezelBot = bezelTop.clone();
  bezelBot.position.z = pcbD / 2;
  const bezelLeft = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.065, pcbD + 0.02), rimMat);
  bezelLeft.position.x = -pcbW / 2;
  const bezelRight = bezelLeft.clone();
  bezelRight.position.x = pcbW / 2;
  board.add(bezelTop, bezelBot, bezelLeft, bezelRight);

  // Corner mounting screws / standoffs
  const screwGeo = new THREE.CylinderGeometry(0.048, 0.048, 0.08, 16);
  const screwRingGeo = new THREE.TorusGeometry(0.062, 0.01, 8, 20);
  [
    [-pcbW / 2 + 0.13, -pcbD / 2 + 0.13],
    [pcbW / 2 - 0.13, -pcbD / 2 + 0.13],
    [-pcbW / 2 + 0.13, pcbD / 2 - 0.13],
    [pcbW / 2 - 0.13, pcbD / 2 - 0.13],
  ].forEach(([sx, sz]) => {
    const screw = new THREE.Mesh(screwGeo, chromeMat);
    screw.position.set(sx, 0.015, sz);
    const ring = new THREE.Mesh(screwRingGeo, traceMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(sx, 0.032, sz);
    board.add(screw, ring);
  });

  // 2. Central 48-pin QFP FPGA / CPU Package
  const icGroup = new THREE.Group();
  icGroup.position.set(0.05, 0.03, -0.02);

  const icBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.055, 0.68), icMat);
  icBody.position.y = 0.03;
  icBody.castShadow = true;
  icGroup.add(icBody);

  const ihs = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.03, 0.46), ihsMat);
  ihs.position.y = 0.068;
  icGroup.add(ihs);

  const dieMark = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.01, 0.18), chromeMat);
  dieMark.position.y = 0.085;
  icGroup.add(dieMark);

  // Pin-1 orientation dot
  const pin1Dot = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.01, 12), chromeMat);
  pin1Dot.position.set(-0.27, 0.06, -0.27);
  icGroup.add(pin1Dot);

  // 48 fine gull-wing metallic pins (12 per side)
  const pinHGeo = new THREE.BoxGeometry(0.065, 0.014, 0.016);
  const pinVGeo = new THREE.BoxGeometry(0.016, 0.014, 0.065);
  for (let i = 0; i < 12; i++) {
    const offset = -0.275 + i * 0.05;
    const pLeft = new THREE.Mesh(pinHGeo, chromeMat);
    pLeft.position.set(-0.37, 0.012, offset);
    const pRight = new THREE.Mesh(pinHGeo, chromeMat);
    pRight.position.set(0.37, 0.012, offset);
    const pTop = new THREE.Mesh(pinVGeo, chromeMat);
    pTop.position.set(offset, 0.012, -0.37);
    const pBot = new THREE.Mesh(pinVGeo, chromeMat);
    pBot.position.set(offset, 0.012, 0.37);
    icGroup.add(pLeft, pRight, pTop, pBot);
  }
  board.add(icGroup);

  // 3. Fine PCB Bus Traces & Solder Vias radiating from FPGA
  const traceHGeo = new THREE.BoxGeometry(0.46, 0.006, 0.009);
  const traceVGeo = new THREE.BoxGeometry(0.009, 0.006, 0.36);
  const viaGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.008, 8);
  for (let i = 0; i < 10; i++) {
    const zOff = -0.24 + i * 0.052;
    const tR = new THREE.Mesh(traceHGeo, traceMat);
    tR.position.set(0.67, 0.032, zOff);
    const vR = new THREE.Mesh(viaGeo, chromeMat);
    vR.position.set(0.91, 0.033, zOff);
    board.add(tR, vR);

    if (i < 6) {
      const tL = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.006, 0.009), traceMat);
      tL.position.set(-0.54, 0.032, zOff + 0.12);
      board.add(tL);
    }

    const xOff = -0.22 + i * 0.052;
    const tB = new THREE.Mesh(traceVGeo, traceMat);
    tB.position.set(xOff, 0.032, 0.54);
    board.add(tB);
  }

  // 4. Working 4-Digit 7-Segment Display (7SD) on upper-left
  const segDisplay = new THREE.Group();
  segDisplay.position.set(-0.68, 0.03, -0.58);

  const segHousing = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.055, 0.34), darkHousingMat);
  segHousing.position.y = 0.028;
  segHousing.castShadow = true;
  segDisplay.add(segHousing);

  const segGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.006, 0.3),
    silverMat(0.12, 0.85, 0x0b0e14)
  );
  segGlass.position.y = 0.056;
  segDisplay.add(segGlass);

  const segOnMat = new THREE.MeshStandardMaterial({
    color: 0xe6f2ff,
    emissive: 0x7cb8ff,
    emissiveIntensity: 2.0,
    roughness: 0.15,
  });
  const segOffMat = new THREE.MeshStandardMaterial({
    color: 0x262c36,
    emissive: 0x000000,
    emissiveIntensity: 0,
    roughness: 0.5,
  });

  // Segment geometry (a..g) per digit
  const hSegGeo = new THREE.BoxGeometry(0.088, 0.006, 0.017);
  const vSegGeo = new THREE.BoxGeometry(0.017, 0.006, 0.084);
  const segLayout = [
    { geo: hSegGeo, x: 0, z: -0.095 },     // a (top)
    { geo: vSegGeo, x: 0.048, z: -0.048 }, // b (top-right)
    { geo: vSegGeo, x: 0.048, z: 0.048 },  // c (bottom-right)
    { geo: hSegGeo, x: 0, z: 0.095 },      // d (bottom)
    { geo: vSegGeo, x: -0.048, z: 0.048 }, // e (bottom-left)
    { geo: vSegGeo, x: -0.048, z: -0.048 },// f (top-left)
    { geo: hSegGeo, x: 0, z: 0 },          // g (middle)
  ];

  const digits = [];
  for (let d = 0; d < 4; d++) {
    const dGroup = new THREE.Group();
    dGroup.position.set(-0.285 + d * 0.19, 0.061, 0);
    const segMeshes = segLayout.map(({ geo, x, z }) => {
      const m = new THREE.Mesh(geo, segOffMat);
      m.position.set(x, 0, z);
      dGroup.add(m);
      return m;
    });
    // Tiny decimal point
    const dp = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.006, 0.018), d === 1 ? segOnMat : segOffMat);
    dp.position.set(0.072, 0, 0.095);
    dGroup.add(dp);
    segDisplay.add(dGroup);
    digits.push(segMeshes);
  }
  board.add(segDisplay);

  // 5. 10 Slide Switches + 10 Status LEDs along the bottom edge
  const swHousingGeo = new THREE.BoxGeometry(0.075, 0.045, 0.15);
  const swLeverGeo = new THREE.BoxGeometry(0.042, 0.065, 0.048);
  const ledGeo = new THREE.BoxGeometry(0.04, 0.022, 0.024);
  const leds = [];

  const switches = [];
  const interactiveMeshes = [];

  for (let i = 0; i < 10; i++) {
    const sx = -0.9 + i * 0.2;
    const housing = new THREE.Mesh(swHousingGeo, darkHousingMat);
    housing.position.set(sx, 0.052, 0.74);
    const isOn = i % 3 === 0;
    const lever = new THREE.Mesh(swLeverGeo, chromeMat);
    lever.position.set(sx, 0.085, isOn ? 0.715 : 0.765);
    housing.userData = { vhdeType: 'switch', index: i };
    lever.userData = { vhdeType: 'switch', index: i };
    board.add(housing, lever);
    switches.push({ lever, on: isOn });
    interactiveMeshes.push(housing, lever);

    const ledMat = new THREE.MeshStandardMaterial({
      color: 0xdbe9ff,
      emissive: 0x7fb5ff,
      emissiveIntensity: 0.2,
      roughness: 0.2,
    });
    const led = new THREE.Mesh(ledGeo, ledMat);
    led.position.set(sx, 0.042, 0.58);
    board.add(led);
    leds.push(led);
  }

  // 6. 5-Button Tactile D-Pad on the right side
  const dpadCenter = { x: 0.88, z: -0.02 };
  const btnBaseGeo = new THREE.BoxGeometry(0.11, 0.032, 0.11);
  const btnCapGeo = new THREE.CylinderGeometry(0.034, 0.034, 0.038, 16);
  const dpadActions = ['reset', 'inc', 'dec', 'prev', 'next'];
  const dpadButtons = [];
  [
    [0, 0],
    [0, -0.17],
    [0, 0.17],
    [-0.17, 0],
    [0.17, 0],
  ].forEach(([dx, dz], idx) => {
    const action = dpadActions[idx];
    const base = new THREE.Mesh(btnBaseGeo, darkHousingMat);
    base.position.set(dpadCenter.x + dx, 0.046, dpadCenter.z + dz);
    const cap = new THREE.Mesh(btnCapGeo, chromeMat);
    cap.position.set(dpadCenter.x + dx, 0.072, dpadCenter.z + dz);
    base.userData = { vhdeType: 'dpad', action, btnIndex: idx };
    cap.userData = { vhdeType: 'dpad', action, btnIndex: idx };
    board.add(base, cap);
    dpadButtons.push({ cap, pressTime: -10 });
    interactiveMeshes.push(base, cap);
  });

  // 7. PMOD / I2C / SPI 2x6 Pin Headers (left & right edges) + USB/JTAG port at top
  const pmodBodyGeo = new THREE.BoxGeometry(0.12, 0.09, 0.42);
  const pmodPinGeo = new THREE.BoxGeometry(0.06, 0.012, 0.012);
  [-1.22, 1.22].forEach((px) => {
    const pmod = new THREE.Mesh(pmodBodyGeo, darkHousingMat);
    pmod.position.set(px, 0.075, -0.02);
    board.add(pmod);
    for (let p = 0; p < 6; p++) {
      const pin = new THREE.Mesh(pmodPinGeo, chromeMat);
      pin.position.set(px + (px < 0 ? -0.05 : 0.05), 0.075, -0.17 + p * 0.068);
      board.add(pin);
    }
  });

  // Metallic USB / JTAG Port & Secondary IC at top right
  const usbPort = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.24), ihsMat);
  usbPort.position.set(0.32, 0.085, -0.84);
  usbPort.castShadow = true;
  board.add(usbPort);

  const auxIc = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.16), icMat);
  auxIc.position.set(0.74, 0.05, -0.62);
  board.add(auxIc);

  // Scattered fine SMD capacitors / resistors around the board
  const smdGeo = new THREE.BoxGeometry(0.045, 0.02, 0.022);
  [
    [-0.45, -0.25], [-0.45, -0.18], [-0.45, -0.11],
    [0.52, -0.45], [0.52, -0.38], [0.58, -0.45],
    [-0.85, 0.22], [-0.75, 0.22], [-0.65, 0.22],
    [0.58, 0.35], [0.66, 0.35], [0.74, 0.35],
  ].forEach(([cx, cz]) => {
    const smd = new THREE.Mesh(smdGeo, chromeMat);
    smd.position.set(cx, 0.04, cz);
    board.add(smd);
  });

  // Dramatic 3/4 museum tilt
  board.rotation.set(0.72, -0.28, 0.08);
  board.position.y = 1.25;
  root.add(board);

  const HEX_PRESETS = [0x00fa, 0x12c5, 0x3f80, 0xc0de, 0xa7f2, 0xdead, 0xbeef];
  const state = {
    manualMode: false,
    hexValue: 0x12c5,
    presetIdx: 1,
    lastDisplayed: -1,
    lastInteractTime: -100,
  };

  const applyHexTo7SD = (val) => {
    const clamped = ((val % 0x10000) + 0x10000) % 0x10000;
    if (clamped === state.lastDisplayed) return;
    state.lastDisplayed = clamped;
    const hexStr = clamped.toString(16).toUpperCase().padStart(4, '0');
    digits.forEach((segMeshes, dIdx) => {
      const pattern = SEVEN_SEG_MAP[hexStr[dIdx]] || SEVEN_SEG_MAP[0];
      segMeshes.forEach((mesh, sIdx) => {
        mesh.material = pattern[sIdx] ? segOnMat : segOffMat;
      });
    });
  };

  const syncSwitchValue = () => {
    let bits = 0;
    switches.forEach((sw, i) => {
      if (sw.on) bits |= 1 << (9 - i);
    });
    state.hexValue = bits;
    state.manualMode = true;
  };

  return {
    root,
    interactiveMeshes,
    handleInteract: (hitMesh, now) => {
      const data = hitMesh?.userData;
      if (!data) return;
      state.manualMode = true;
      state.lastInteractTime = now;
      if (data.vhdeType === 'switch') {
        const sw = switches[data.index];
        sw.on = !sw.on;
        sw.lever.position.z = sw.on ? 0.715 : 0.765;
        syncSwitchValue();
      } else if (data.vhdeType === 'dpad') {
        dpadButtons[data.btnIndex].pressTime = now;
        if (data.action === 'inc') state.hexValue = (state.hexValue + 1) & 0xffff;
        else if (data.action === 'dec') state.hexValue = (state.hexValue - 1) & 0xffff;
        else if (data.action === 'reset') state.hexValue = 0;
        else if (data.action === 'next') {
          state.presetIdx = (state.presetIdx + 1) % HEX_PRESETS.length;
          state.hexValue = HEX_PRESETS[state.presetIdx];
        } else if (data.action === 'prev') {
          state.presetIdx = (state.presetIdx - 1 + HEX_PRESETS.length) % HEX_PRESETS.length;
          state.hexValue = HEX_PRESETS[state.presetIdx];
        }
      }
    },
    setPose: (phase, idleTime) => {
      const sinceInteract = idleTime - state.lastInteractTime;
      if (sinceInteract < 10) {
        board.position.y += (1.25 - board.position.y) * 0.15;
      } else {
        const resumeBlend = Math.min(1, (sinceInteract - 10) / 1.5);
        const targetY = 1.25 + Math.sin(idleTime * 0.88) * 0.025 * resumeBlend;
        board.position.y += (targetY - board.position.y) * 0.15;
      }
      board.rotation.y = -0.28 + phase * 0.38;

      // Tactile button press depression animation
      dpadButtons.forEach((btn) => {
        const elapsed = idleTime - btn.pressTime;
        btn.cap.position.y = elapsed >= 0 && elapsed < 0.16 ? 0.058 : 0.072;
      });

      if (state.manualMode) {
        applyHexTo7SD(state.hexValue);
        // Reflect binary bits of hexValue on the 10 status LEDs
        leds.forEach((led, idx) => {
          const bitOn = (state.hexValue >> (9 - idx)) & 1;
          led.material.emissiveIntensity = bitOn ? 2.0 : 0.12;
        });
      } else {
        const frameIdx = Math.floor(idleTime * 1.15 + Math.abs(phase) * 8) % HEX_PRESETS.length;
        applyHexTo7SD(HEX_PRESETS[frameIdx]);
        leds.forEach((led, idx) => {
          const wave = Math.sin(idleTime * 3.2 - idx * 0.65);
          led.material.emissiveIntensity = wave > 0.35 ? 1.85 : 0.12;
        });
      }
    },
  };
}

/**
 * Voxel Destruction: Explodes outward from a tight cube and slows into a frozen explosion
 */
function buildVoxelExplosion() {
  const root = new THREE.Group();
  const silver = silverMat(0.18, 0.95, 0xdce3ee);
  const bright = silverMat(0.1, 0.98, 0xf4f8fe);

  const cubes = [];
  const interactiveMeshes = [];
  const count = 44;
  for (let i = 0; i < count; i++) {
    const size = 0.16 + ((i * 37) % 10) * 0.025;
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(size, size, size),
      i % 3 === 0 ? bright : silver
    );

    const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * i;
    const maxRadius = 0.5 + ((i * 19) % 10) * 0.13;

    const dir = new THREE.Vector3(
      Math.sin(phi) * Math.cos(theta),
      Math.sin(phi) * Math.sin(theta),
      Math.cos(phi)
    );

    mesh.castShadow = true;
    mesh.userData = { cubeIndex: i };
    root.add(mesh);
    cubes.push({ mesh, dir, maxRadius, seed: i, draggedOffset: new THREE.Vector3(), isDragged: false });
    interactiveMeshes.push(mesh);
  }

  return {
    root,
    cubes,
    interactiveMeshes,
    resetOffsets: () => {
      cubes.forEach((c) => {
        c.draggedOffset.set(0, 0, 0);
        c.isDragged = false;
      });
    },
    setPose: (phase, idleTime, settleProgress = 0) => {
      // Explodes on entry, then drifts & tumbles slower and slower to a complete stop over 10s
      const easeOut = 1 - Math.pow(1 - settleProgress, 3);
      const expansion = Math.max(0.18, 1 - Math.abs(phase) * 0.72) + easeOut * 0.28;
      cubes.forEach((c) => {
        const { mesh, dir, maxRadius, seed, draggedOffset, isDragged } = c;
        if (!isDragged) {
          mesh.position.copy(dir).multiplyScalar(maxRadius * expansion);
          mesh.position.y += 1.45;
          mesh.position.add(draggedOffset);
          mesh.rotation.set(
            seed * 0.45 + phase * 1.8 + easeOut * 0.9,
            seed * 0.72 + phase * 1.4 + easeOut * 0.7,
            seed * 0.28 + easeOut * 0.4
          );
        }
      });
    },
  };
}

/**
 * LoopZoo: Faceted low-poly metallic animals circling to a standstill
 */
function buildLowPolyAnimal(variant, mat) {
  const animal = new THREE.Group();

  const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), mat);
  body.scale.set(1.35, 0.85, 0.85);
  body.position.y = 0.24;
  body.castShadow = true;
  animal.add(body);

  const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), mat);
  head.position.set(0.26, 0.38, 0);
  head.castShadow = true;
  animal.add(head);

  if (variant === 0) {
    const earGeo = new THREE.ConeGeometry(0.04, 0.2, 5);
    const e1 = new THREE.Mesh(earGeo, mat);
    e1.position.set(0.24, 0.56, 0.06);
    const e2 = new THREE.Mesh(earGeo, mat);
    e2.position.set(0.24, 0.56, -0.06);
    animal.add(e1, e2);
  } else if (variant === 1) {
    const earGeo = new THREE.ConeGeometry(0.045, 0.12, 4);
    const e1 = new THREE.Mesh(earGeo, mat);
    e1.position.set(0.24, 0.52, 0.07);
    const e2 = new THREE.Mesh(earGeo, mat);
    e2.position.set(0.24, 0.52, -0.07);
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 5), mat);
    snout.rotation.z = -Math.PI / 2;
    snout.position.set(0.4, 0.36, 0);
    animal.add(e1, e2, snout);
  } else {
    const earGeo = new THREE.SphereGeometry(0.05, 8, 8);
    const e1 = new THREE.Mesh(earGeo, mat);
    e1.position.set(0.24, 0.5, 0.08);
    const e2 = new THREE.Mesh(earGeo, mat);
    e2.position.set(0.24, 0.5, -0.08);
    animal.add(e1, e2);
  }

  const legGeo = new THREE.CylinderGeometry(0.035, 0.028, 0.22, 6);
  [
    [0.14, 0.11, 0.08],
    [0.14, 0.11, -0.08],
    [-0.14, 0.11, 0.08],
    [-0.14, 0.11, -0.08],
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, mat);
    leg.position.set(x, y, z);
    animal.add(leg);
  });

  return animal;
}

function buildLoopZooRing() {
  const root = new THREE.Group();
  const silver = silverMat(0.18, 0.94, 0xdde4ef);
  const bright = silverMat(0.12, 0.97, 0xf0f4fa);

  const animals = [];
  const count = 4;
  const radius = 0.98;
  for (let i = 0; i < count; i++) {
    const animal = buildLowPolyAnimal(i % 3, i % 2 === 0 ? silver : bright);
    animal.traverse((child) => {
      if (child.isMesh) child.userData = { animalIndex: i };
    });
    root.add(animal);
    const baseAngle = (i * Math.PI * 2) / count + 0.35;
    animals.push({
      animal,
      baseAngle,
      pos: new THREE.Vector3(Math.cos(baseAngle) * radius, 0, Math.sin(baseAngle) * radius),
      yaw: -baseAngle - Math.PI / 2,
      stridePhase: i * 1.2,
      jumpStart: -10,
      jumpHeight: 0.75,
      onPath: false,
      pathDist: 0,
    });
  }

  // Faint UI arena boundary ring showing the expanded drawable stage area
  const arenaRing = new THREE.Mesh(
    new THREE.RingGeometry(4.15, 4.2, 72),
    new THREE.MeshBasicMaterial({
      color: 0xd8e2f0,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
    })
  );
  arenaRing.rotation.x = -Math.PI / 2;
  arenaRing.position.y = 0.012;
  root.add(arenaRing);

  // Thick, glowing UI-style floor ribbons for custom drawn paths (zero per-frame allocations)
  const MAX_POINTS = 200;
  const sharedIndices = new Uint16Array((MAX_POINTS - 1) * 6);
  for (let i = 0; i < MAX_POINTS - 1; i++) {
    const v = i * 2;
    const idx = i * 6;
    sharedIndices[idx] = v;
    sharedIndices[idx + 1] = v + 1;
    sharedIndices[idx + 2] = v + 2;
    sharedIndices[idx + 3] = v + 1;
    sharedIndices[idx + 4] = v + 3;
    sharedIndices[idx + 5] = v + 2;
  }
  const indexAttr = new THREE.BufferAttribute(sharedIndices, 1);

  const createRibbon = (halfWidth, yPos, color, opacity) => {
    const positions = new Float32Array(MAX_POINTS * 2 * 3);
    const geo = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(positions, 3);
    geo.setAttribute('position', posAttr);
    geo.setIndex(indexAttr);
    geo.setDrawRange(0, 0);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.frustumCulled = false;
    root.add(mesh);
    return { positions, geo, posAttr, halfWidth, yPos };
  };

  const glowRibbon = createRibbon(0.11, 0.022, 0xc8e0ff, 0.24);
  const coreRibbon = createRibbon(0.04, 0.028, 0xffffff, 0.95);
  const ribbons = [glowRibbon, coreRibbon];

  const pathPoints = [];
  const cumLen = [];
  let totalLen = 0;
  let hasCustomPath = false;
  let lastPoseTime = 0;

  const _sampledPos = new THREE.Vector3();
  const _sampledDir = new THREE.Vector3();

  const clampFloorPoint = (x, z) => {
    const dist = Math.hypot(x, z);
    const maxR = 4.2;
    if (dist > maxR && dist > 0.0001) {
      return { x: (x / dist) * maxR, z: (z / dist) * maxR };
    }
    return { x, z };
  };

  const syncLineBuffer = (closeLoop = false) => {
    const n = pathPoints.length;
    const totalVerts = closeLoop && n >= 2 && n < MAX_POINTS ? n + 1 : n;
    if (totalVerts < 2) {
      ribbons.forEach((r) => r.geo.setDrawRange(0, 0));
      return;
    }

    for (let i = 0; i < totalVerts; i++) {
      const curr = pathPoints[i % n];
      const prev = i === 0 ? (closeLoop ? pathPoints[n - 1] : curr) : pathPoints[i - 1];
      const next =
        i === totalVerts - 1
          ? closeLoop
            ? pathPoints[1 % n]
            : curr
          : pathPoints[(i + 1) % n];

      let tx = next.x - prev.x;
      let tz = next.z - prev.z;
      const len = Math.hypot(tx, tz);
      if (len > 0.0001) {
        tx /= len;
        tz /= len;
      } else {
        tx = 1;
        tz = 0;
      }
      // Perpendicular normal in XZ plane
      const nx = -tz;
      const nz = tx;

      const base = i * 6;
      for (let rIdx = 0; rIdx < ribbons.length; rIdx++) {
        const { positions, halfWidth, yPos } = ribbons[rIdx];
        positions[base] = curr.x - nx * halfWidth;
        positions[base + 1] = yPos;
        positions[base + 2] = curr.z - nz * halfWidth;
        positions[base + 3] = curr.x + nx * halfWidth;
        positions[base + 4] = yPos;
        positions[base + 5] = curr.z + nz * halfWidth;
      }
    }

    const drawCount = (totalVerts - 1) * 6;
    ribbons.forEach((r) => {
      r.posAttr.needsUpdate = true;
      r.geo.setDrawRange(0, drawCount);
    });
  };

  const sampleClosedPath = (dist, outPos, outDir) => {
    const n = pathPoints.length;
    if (n < 2 || totalLen <= 0.0001) {
      outPos.set(0, 0, 0);
      outDir.set(1, 0, 0);
      return;
    }
    let d = ((dist % totalLen) + totalLen) % totalLen;
    for (let i = 0; i < n; i++) {
      const segStart = cumLen[i];
      const segEnd = cumLen[i + 1];
      if (d <= segEnd || i === n - 1) {
        const p0 = pathPoints[i];
        const p1 = pathPoints[(i + 1) % n];
        const segLen = segEnd - segStart;
        const t = segLen > 0.0001 ? Math.max(0, Math.min(1, (d - segStart) / segLen)) : 0;
        outPos.set(p0.x + (p1.x - p0.x) * t, 0, p0.z + (p1.z - p0.z) * t);
        const dx = p1.x - p0.x;
        const dz = p1.z - p0.z;
        const len = Math.hypot(dx, dz);
        if (len > 0.0001) outDir.set(dx / len, 0, dz / len);
        else outDir.set(1, 0, 0);
        return;
      }
    }
  };

  const clearPath = () => {
    pathPoints.length = 0;
    cumLen.length = 0;
    totalLen = 0;
    hasCustomPath = false;
    animals.forEach((a) => {
      a.onPath = false;
      a.pathDist = 0;
    });
    ribbons.forEach((r) => r.geo.setDrawRange(0, 0));
  };

  const triggerJump = (now, clickedIdx = -1) => {
    animals.forEach((a, idx) => {
      a.jumpStart = now + (idx === clickedIdx ? 0 : idx * 0.07);
      a.jumpHeight = idx === clickedIdx ? 1.25 : 0.72;
    });
  };

  return {
    root,
    beginPath: (localX, localZ) => {
      pathPoints.length = 0;
      cumLen.length = 0;
      totalLen = 0;
      hasCustomPath = false;
      pathPoints.push(clampFloorPoint(localX, localZ));
      syncLineBuffer(false);
    },
    extendPath: (localX, localZ) => {
      if (pathPoints.length === 0 || pathPoints.length >= MAX_POINTS - 1) return;
      const pt = clampFloorPoint(localX, localZ);
      const last = pathPoints[pathPoints.length - 1];
      if (Math.hypot(pt.x - last.x, pt.z - last.z) >= 0.08) {
        pathPoints.push(pt);
        syncLineBuffer(false);
      }
    },
    finishPath: (now, clickedIdx = -1) => {
      const n = pathPoints.length;
      if (n < 4) {
        clearPath();
        triggerJump(now, clickedIdx);
        return;
      }
      cumLen.length = 0;
      cumLen.push(0);
      let acc = 0;
      for (let i = 0; i < n; i++) {
        const p0 = pathPoints[i];
        const p1 = pathPoints[(i + 1) % n];
        acc += Math.hypot(p1.x - p0.x, p1.z - p0.z);
        cumLen.push(acc);
      }
      if (acc <= 0.1) {
        clearPath();
        triggerJump(now, clickedIdx);
        return;
      }
      totalLen = acc;
      animals.forEach((a) => {
        a.onPath = false;
        a.pathDist = 0;
      });
      hasCustomPath = true;
      syncLineBuffer(true);
    },
    clearPath,
    triggerJump,
    setPose: (phase, idleTime) => {
      const dt = Math.min(0.05, Math.max(0.001, idleTime - lastPoseTime));
      lastPoseTime = idleTime;

      const followPath = hasCustomPath && Math.abs(phase) < 0.35;
      const spin = phase * 2.4 + idleTime * 0.275;

      const steerTowardsYaw = (a, targetYaw, rate) => {
        let yawDiff = targetYaw - a.yaw;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        a.yaw += yawDiff * Math.min(1, dt * rate);
      };

      animals.forEach((a, idx) => {
        let moveSpeed = 0;

        if (followPath) {
          if (a.onPath) {
            a.pathDist += 1.65 * dt;
            sampleClosedPath(a.pathDist, _sampledPos, _sampledDir);
            const blend = Math.min(1, dt * 14);
            const prevX = a.pos.x;
            const prevZ = a.pos.z;
            a.pos.x += (_sampledPos.x - a.pos.x) * blend;
            a.pos.z += (_sampledPos.z - a.pos.z) * blend;
            moveSpeed = Math.hypot(a.pos.x - prevX, a.pos.z - prevZ) / dt;
            steerTowardsYaw(a, Math.atan2(-_sampledDir.z, _sampledDir.x), 12);
          } else if (idx === 0 || (animals[idx - 1].onPath && animals[idx - 1].pathDist >= 0.78)) {
            // Walk straight into the start of the drawn line once the animal ahead has entered
            const startPt = pathPoints[0];
            const dx = startPt.x - a.pos.x;
            const dz = startPt.z - a.pos.z;
            const dist = Math.hypot(dx, dz);
            if (dist <= 0.16) {
              a.onPath = true;
              a.pathDist = 0;
              sampleClosedPath(0, _sampledPos, _sampledDir);
              a.pos.copy(_sampledPos);
              steerTowardsYaw(a, Math.atan2(-_sampledDir.z, _sampledDir.x), 12);
            } else {
              const walkSpeed = 2.35;
              const step = Math.min(dist, walkSpeed * dt);
              a.pos.x += (dx / dist) * step;
              a.pos.z += (dz / dist) * step;
              moveSpeed = walkSpeed;
              steerTowardsYaw(a, Math.atan2(-dz, dx), 10);
            }
          } else {
            // Trail behind the preceding animal while waiting to enter the start of the path
            const ahead = animals[idx - 1].pos;
            const followDist = 0.78;
            const dx = ahead.x - a.pos.x;
            const dz = ahead.z - a.pos.z;
            const dist = Math.hypot(dx, dz);
            if (dist > followDist && dist > 0.0001) {
              const pull = Math.min(1.2, (dist - followDist) * 2.2);
              const walkSpeed = 2.2 * pull;
              const step = Math.min(dist - followDist, walkSpeed * dt);
              a.pos.x += (dx / dist) * step;
              a.pos.z += (dz / dist) * step;
              moveSpeed = walkSpeed;
              steerTowardsYaw(a, Math.atan2(-dz, dx), 10);
            }
          }
        } else {
          const angle = a.baseAngle + spin;
          const orbitX = Math.cos(angle) * radius;
          const orbitZ = Math.sin(angle) * radius;
          const dx = orbitX - a.pos.x;
          const dz = orbitZ - a.pos.z;
          const blend = Math.min(1, dt * 4.5);
          a.pos.x += dx * blend;
          a.pos.z += dz * blend;

          steerTowardsYaw(a, -angle - Math.PI / 2, 6);
        }

        a.stridePhase += moveSpeed * dt * 4.2;
        const walkBounce = followPath && moveSpeed > 0.05 ? Math.abs(Math.sin(a.stridePhase)) * 0.085 : 0;

        let jumpY = 0;
        let jumpPitch = 0;
        const jdt = idleTime - a.jumpStart;
        const dur = 0.62;
        if (jdt >= 0 && jdt < dur) {
          const t = jdt / dur;
          jumpY = Math.sin(t * Math.PI) * a.jumpHeight;
          jumpPitch = Math.sin(t * Math.PI * 2) * 0.28;
        }

        a.animal.position.set(a.pos.x, walkBounce + jumpY, a.pos.z);
        a.animal.rotation.set(0, a.yaw, jumpPitch);
      });
    },
  };
}

const STATUE_SLOTS = [
  { center: 0.22, targetX: 2.15, enterFrom: 14 },
  { center: 0.38, targetX: -2.15, enterFrom: -14 },
  { center: 0.54, targetX: 2.15, enterFrom: 14 },
  { center: 0.70, targetX: -2.15, enterFrom: -14 },
];

function StageCanvas({ scrollProgress }) {
  const containerRef = useRef(null);
  const progressRef = useRef(scrollProgress);
  const scheduleRenderRef = useRef(null);
  progressRef.current = scrollProgress;

  useEffect(() => {
    if (scheduleRenderRef.current) {
      scheduleRenderRef.current();
    }
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060709);
    scene.fog = new THREE.FogExp2(0x060709, 0.05);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    let isMobile = width < 900;
    const applyCameraLayout = (w) => {
      isMobile = w < 900;
      if (isMobile) {
        camera.position.set(0, 2.4, 10.2);
        camera.lookAt(0, 0.2, 0);
      } else {
        camera.position.set(0, 2.35, 7.6);
        camera.lookAt(0, 1.05, 0);
      }
    };
    applyCameraLayout(width);

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isIOS ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.5));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = isIOS ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Flat physical stage floor
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0b0d12,
      metalness: 0.75,
      roughness: 0.34,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(40, 48, 0x2b323d, 0x151921);
    grid.position.y = 0.004;
    grid.material.opacity = 0.3;
    grid.material.transparent = true;
    scene.add(grid);

    const spotLight = new THREE.SpotLight(0xffffff, 95, 24, Math.PI / 6.2, 0.55, 1.4);
    spotLight.position.set(0, 8.0, 3.4);
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.set(512, 512);
    scene.add(spotLight, spotLight.target);

    const rimLight = new THREE.DirectionalLight(0x9fb8db, 1.75);
    rimLight.position.set(-5, 4, -5);
    const ambient = new THREE.AmbientLight(0xd8e2f0, 0.38);
    scene.add(rimLight, ambient);

    const statues = [
      buildNeuroCraftPlayer(),
      buildVHDECore(),
      buildVoxelExplosion(),
      buildLoopZooRing(),
    ];
    statues.forEach((s) => scene.add(s.root));

    let rafId = null;
    let voxelStartTime = null;
    let activeStatueIdx = -1;
    const clock = new THREE.Clock();

    // Shared reusable objects for zero-allocation mouse interaction
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const dragPlane = new THREE.Plane();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const dragHitPoint = new THREE.Vector3();
    const camDir = new THREE.Vector3();
    const worldPos = new THREE.Vector3();
    const baseLocalPos = new THREE.Vector3();
    let draggedCube = null;
    let isDrawingLoop = false;
    let loopClickedIdx = -1;

    const renderFrame = () => {
      rafId = null;
      const p = progressRef.current;
      const idleTime = clock.getElapsedTime();
      let activeSpotX = 0;
      let activeWeight = 0;
      let anyVisible = false;
      let bestIdx = -1;
      const halfWindow = 0.085;

      statues.forEach((statue, i) => {
        const slot = STATUE_SLOTS[i];
        const dist = p - slot.center;
        const absDist = Math.abs(dist);

        if (absDist > halfWindow * 1.35) {
          statue.root.visible = false;
          if (i === 2) {
            voxelStartTime = null;
            statue.resetOffsets();
          } else if (i === 3) {
            statue.clearPath();
          }
          return;
        }

        anyVisible = true;
        statue.root.visible = true;
        const norm = dist / halfWindow;
        const slideOffset = Math.sign(norm) * Math.pow(Math.abs(norm), 2.1);
        const targetX = isMobile ? 0 : slot.targetX;
        const x = targetX + slideOffset * (slot.enterFrom - targetX) * -1;
        statue.root.position.x = x;
        statue.root.position.y = isMobile && i === 3 ? 0.85 : 0;
        statue.root.position.z = -Math.abs(slideOffset) * 1.8;
        statue.root.scale.setScalar(isMobile && i === 3 ? 0.78 : 1);

        // Animate on entry (-1 -> 0), then continue with slow-motion idle
        const entryPhase = Math.max(-1, Math.min(0, norm * 1.35));
        let settleProgress = 0;
        if (i === 2) {
          if (voxelStartTime === null) voxelStartTime = idleTime;
          settleProgress = Math.min(1, (idleTime - voxelStartTime) / 10);
        }
        statue.setPose(entryPhase, idleTime, settleProgress);

        const weight = Math.max(0, 1 - absDist / halfWindow);
        if (weight > activeWeight) {
          activeWeight = weight;
          activeSpotX = x;
          bestIdx = i;
        }
      });

      activeStatueIdx = activeWeight > 0.35 ? bestIdx : -1;

      const spotDelta = activeSpotX - spotLight.position.x;
      spotLight.position.x += spotDelta * 0.14;
      let targetZ = 0;
      if (activeStatueIdx === 0 && statues[0].getFocusWorldPos) {
        statues[0].getFocusWorldPos(worldPos);
        targetZ = worldPos.z;
      }
      spotLight.target.position.x = spotLight.position.x;
      spotLight.target.position.y = 1.0;
      spotLight.target.position.z += (targetZ - spotLight.target.position.z) * 0.16;
      spotLight.intensity = 18 + activeWeight * 82;

      renderer.render(scene, camera);

      if (anyVisible || Math.abs(spotDelta) > 0.002) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    const scheduleRender = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };
    scheduleRenderRef.current = scheduleRender;
    scheduleRender();

    const updatePointerNdc = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e) => {
      if (activeStatueIdx === -1) return;
      const now = clock.getElapsedTime();
      updatePointerNdc(e);

      if (activeStatueIdx === 0) {
        // NeuroCraft: raycast hit location on the player model for directional ragdoll
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(statues[0].root, true);
        if (hits.length > 0) {
          const hit = hits[0];
          const part = hit.object.userData?.part || 'torso';
          worldPos.copy(hit.point);
          statues[0].root.worldToLocal(worldPos);
          statues[0].triggerRagdoll(now, part, worldPos.x);
          scheduleRender();
        }
      } else if (activeStatueIdx === 1) {
        // VHDE: click D-pad buttons or slide switches -> control 7SD & LEDs
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(statues[1].interactiveMeshes, false);
        if (hits.length > 0) {
          statues[1].handleInteract(hits[0].object, now);
          scheduleRender();
        }
      } else if (activeStatueIdx === 2) {
        // Voxel Destruction: grab & drag individual cubes
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(statues[2].interactiveMeshes, false);
        if (hits.length > 0) {
          const hitMesh = hits[0].object;
          const idx = hitMesh.userData.cubeIndex;
          draggedCube = statues[2].cubes[idx];
          draggedCube.isDragged = true;
          hitMesh.getWorldPosition(worldPos);
          camera.getWorldDirection(camDir);
          dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), worldPos);
          renderer.domElement.style.cursor = 'grabbing';
          renderer.domElement.style.touchAction = 'none';
          scheduleRender();
        }
      } else if (activeStatueIdx === 3) {
        // LoopZoo: start drawing a bright white path on the floor
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(statues[3].root, true);
        loopClickedIdx =
          hits.length > 0 && hits[0].object.userData?.animalIndex !== undefined
            ? hits[0].object.userData.animalIndex
            : -1;
        floorPlane.constant = isMobile ? -0.85 : 0;
        floorPlane.constant = isMobile ? -0.85 : 0;
        if (raycaster.ray.intersectPlane(floorPlane, dragHitPoint)) {
          statues[3].root.worldToLocal(dragHitPoint);
          isDrawingLoop = true;
          statues[3].beginPath(dragHitPoint.x, dragHitPoint.z);
          renderer.domElement.style.cursor = 'crosshair';
          renderer.domElement.style.touchAction = 'none';
          scheduleRender();
        }
      }
    };

    const handlePointerMove = (e) => {
      if (draggedCube) {
        updatePointerNdc(e);
        raycaster.setFromCamera(pointerNdc, camera);
        if (raycaster.ray.intersectPlane(dragPlane, dragHitPoint)) {
          const voxelRoot = statues[2].root;
          voxelRoot.worldToLocal(dragHitPoint);
          draggedCube.mesh.position.copy(dragHitPoint);
          draggedCube.mesh.rotation.x += 0.06;
          draggedCube.mesh.rotation.y += 0.08;
          scheduleRender();
        }
      } else if (isDrawingLoop && activeStatueIdx === 3) {
        updatePointerNdc(e);
        raycaster.setFromCamera(pointerNdc, camera);
        floorPlane.constant = isMobile ? -0.85 : 0;
        floorPlane.constant = isMobile ? -0.85 : 0;
        if (raycaster.ray.intersectPlane(floorPlane, dragHitPoint)) {
          statues[3].root.worldToLocal(dragHitPoint);
          statues[3].extendPath(dragHitPoint.x, dragHitPoint.z);
          scheduleRender();
        }
      }
    };

    const handlePointerUp = () => {
      renderer.domElement.style.touchAction = 'pan-y';
      if (isDrawingLoop) {
        isDrawingLoop = false;
        statues[3].finishPath(clock.getElapsedTime(), loopClickedIdx);
        loopClickedIdx = -1;
        renderer.domElement.style.cursor = 'pointer';
        scheduleRender();
      }
      if (!draggedCube) return;
      // Persist the dragged offset relative to its current exploded base position
      const slot = STATUE_SLOTS[2];
      const norm = (progressRef.current - slot.center) / 0.085;
      const entryPhase = Math.max(-1, Math.min(0, norm * 1.35));
      const settleProgress =
        voxelStartTime === null ? 0 : Math.min(1, (clock.getElapsedTime() - voxelStartTime) / 10);
      const easeOut = 1 - Math.pow(1 - settleProgress, 3);
      const expansion = Math.max(0.18, 1 - Math.abs(entryPhase) * 0.72) + easeOut * 0.28;

      baseLocalPos.copy(draggedCube.dir).multiplyScalar(draggedCube.maxRadius * expansion);
      baseLocalPos.y += 1.45;
      draggedCube.draggedOffset.copy(draggedCube.mesh.position).sub(baseLocalPos);
      draggedCube.isDragged = false;
      draggedCube = null;
      renderer.domElement.style.cursor = 'pointer';
    };

    renderer.domElement.style.cursor = 'pointer';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      applyCameraLayout(w);
      renderer.setPixelRatio(isIOS ? 1 : Math.min(window.devicePixelRatio, isMobile ? 1.25 : 1.5));
      renderer.shadowMap.enabled = !isMobile;
      renderer.setSize(w, h);
      scheduleRender();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      scheduleRenderRef.current = null;
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="stage-canvas-layer" aria-hidden="true" />;
}

export default StageCanvas;
