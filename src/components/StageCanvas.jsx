import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { findAnimal } from '../data/animals';
import { getThinkerVoxelLayout } from '../data/thinkerVoxels';

function silverMat(roughness = 0.2, metalness = 0.94, color = 0xdbe2ec) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
  });
}

const VOXEL_TEX_BASE = `${import.meta.env.BASE_URL}textures/voxel/`;
const SIGN_FONT_URL = `${import.meta.env.BASE_URL}fonts/Monocraft.otf`;
let signFontPromise = null;

function ensureSignFontLoaded() {
  if (signFontPromise) return signFontPromise;
  if (typeof FontFace === 'undefined' || !document.fonts) {
    signFontPromise = Promise.resolve(false);
    return signFontPromise;
  }
  const face = new FontFace('Monocraft', `url(${SIGN_FONT_URL})`);
  signFontPromise = face
    .load()
    .then((loaded) => {
      document.fonts.add(loaded);
      return true;
    })
    .catch(() => false);
  return signFontPromise;
}

function loadVoxelImage(file) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = `${VOXEL_TEX_BASE}${file}`;
  });
}

function makePixelCanvasTexture(w, h, fallbackColor, setupFn) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (fallbackColor) {
    ctx.fillStyle = fallbackColor;
    ctx.fillRect(0, 0, w, h);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (setupFn) setupFn(tex);
  return { canvas, ctx, tex };
}

function multiplyTintRGB(ctx, w, h, rgb) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const tr = rgb[0] / 255;
  const tg = rgb[1] / 255;
  const tb = rgb[2] / 255;
  for (let i = 0; i < d.length; i += 4) {
    d[i] = Math.round(d[i] * tr);
    d[i + 1] = Math.round(d[i + 1] * tg);
    d[i + 2] = Math.round(d[i + 2] * tb);
  }
  ctx.putImageData(imgData, 0, 0);
}

function createVoxelPackMaterials() {
  const PLAINS_GRASS = [106, 168, 82];
  const PLAINS_FOLIAGE = [76, 148, 46];
  const PLAINS_WATER = [58, 108, 206];

  const loadSimpleMat = (file, fallbackColor, extra = {}) => {
    const { ctx, tex } = makePixelCanvasTexture(16, 16, fallbackColor);
    loadVoxelImage(file).then((img) => {
      if (!img) return;
      ctx.clearRect(0, 0, 16, 16);
      ctx.drawImage(img, 0, 0, 16, 16);
      tex.needsUpdate = true;
    });
    return new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.92,
      metalness: 0.0,
      ...extra,
    });
  };

  // Grass top + grass side (composite grass_block_side + Plains-tinted overlay)
  const grassTopObj = makePixelCanvasTexture(16, 16, '#539e43');
  loadVoxelImage('grass_block_top.png').then((img) => {
    if (!img) return;
    grassTopObj.ctx.clearRect(0, 0, 16, 16);
    grassTopObj.ctx.drawImage(img, 0, 0, 16, 16);
    multiplyTintRGB(grassTopObj.ctx, 16, 16, PLAINS_GRASS);
    grassTopObj.tex.needsUpdate = true;
  });

  const grassSideObj = makePixelCanvasTexture(16, 16, '#734f35');
  Promise.all([
    loadVoxelImage('grass_block_side.png'),
    loadVoxelImage('grass_block_side_overlay.png'),
  ]).then(([baseImg, overlayImg]) => {
    if (!baseImg) return;
    grassSideObj.ctx.clearRect(0, 0, 16, 16);
    grassSideObj.ctx.drawImage(baseImg, 0, 0, 16, 16);
    if (overlayImg) {
      const ov = document.createElement('canvas');
      ov.width = 16;
      ov.height = 16;
      const octx = ov.getContext('2d');
      octx.drawImage(overlayImg, 0, 0, 16, 16);
      multiplyTintRGB(octx, 16, 16, PLAINS_GRASS);
      grassSideObj.ctx.drawImage(ov, 0, 0);
    }
    grassSideObj.tex.needsUpdate = true;
  });

  const dirtMat = loadSimpleMat('dirt.png', '#734f35');
  const grassTopMat = new THREE.MeshStandardMaterial({
    map: grassTopObj.tex,
    roughness: 0.92,
    metalness: 0.0,
  });
  const grassSideMat = new THREE.MeshStandardMaterial({
    map: grassSideObj.tex,
    roughness: 0.92,
    metalness: 0.0,
  });

  // Oak leaves (alphaTest Fancy leaves with Plains foliage tint)
  const leavesObj = makePixelCanvasTexture(16, 16, '#387c33');
  loadVoxelImage('oak_leaves.png').then((img) => {
    if (!img) return;
    leavesObj.ctx.clearRect(0, 0, 16, 16);
    leavesObj.ctx.drawImage(img, 0, 0, 16, 16);
    multiplyTintRGB(leavesObj.ctx, 16, 16, PLAINS_FOLIAGE);
    leavesObj.tex.needsUpdate = true;
  });
  const leavesMat = new THREE.MeshStandardMaterial({
    map: leavesObj.tex,
    alphaTest: 0.5,
    side: THREE.DoubleSide,
    roughness: 0.92,
    metalness: 0.0,
  });

  // Water: 16x16 water_still.png tinted with Plains water blue
  const makeWaterMat = (repX, repY) => {
    const wObj = makePixelCanvasTexture(16, 16, '#2b8ec2', (t) => {
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repX, repY);
    });
    loadVoxelImage('water_still.png').then((img) => {
      if (!img) return;
      wObj.ctx.clearRect(0, 0, 16, 16);
      wObj.ctx.drawImage(img, 0, 0, 16, 16, 0, 0, 16, 16);
      multiplyTintRGB(wObj.ctx, 16, 16, PLAINS_WATER);
      wObj.tex.needsUpdate = true;
    });
    return new THREE.MeshStandardMaterial({
      map: wObj.tex,
      transparent: true,
      opacity: 0.78,
      roughness: 0.14,
      metalness: 0.18,
    });
  };

  const oakLogSideMat = loadSimpleMat('oak_log.png', '#5e3f27');
  const oakLogTopMat = loadSimpleMat('oak_log_top.png', '#9f7848');
  const planksMat = loadSimpleMat('oak_planks.png', '#c49660');
  const craftTopMat = loadSimpleMat('crafting_table_top.png', '#7a5230');
  const craftFrontMat = loadSimpleMat('crafting_table_front.png', '#8c613a');
  const craftSideMat = loadSimpleMat('crafting_table_side.png', '#8c613a');

  const tntSideMat = loadSimpleMat('tnt_side.png', '#d63b2f');
  const tntTopMat = loadSimpleMat('tnt_top.png', '#c4362a');
  const tntBottomMat = loadSimpleMat('tnt_bottom.png', '#c4362a');

  const glowObj = makePixelCanvasTexture(16, 16, '#ffbe5c');
  loadVoxelImage('glowstone.png').then((img) => {
    if (!img) return;
    glowObj.ctx.clearRect(0, 0, 16, 16);
    glowObj.ctx.drawImage(img, 0, 0, 16, 16);
    glowObj.tex.needsUpdate = true;
  });
  const windowLitMat = new THREE.MeshStandardMaterial({
    map: glowObj.tex,
    emissiveMap: glowObj.tex,
    emissive: 0xffc66e,
    emissiveIntensity: 0.28,
    roughness: 0.65,
    metalness: 0.0,
  });

  // Nether portal sheet (crop top 16x16 frame from 16x512 strip)
  const portalObj = makePixelCanvasTexture(16, 16, '#7b2cbf', (t) => {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 3);
  });
  loadVoxelImage('nether_portal.png').then((img) => {
    if (!img) return;
    portalObj.ctx.clearRect(0, 0, 16, 16);
    portalObj.ctx.drawImage(img, 0, 0, 16, 16, 0, 0, 16, 16);
    portalObj.tex.needsUpdate = true;
  });
  const netherPortalMat = new THREE.MeshStandardMaterial({
    map: portalObj.tex,
    emissiveMap: portalObj.tex,
    emissive: 0x8b3dff,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.86,
    side: THREE.DoubleSide,
    roughness: 0.35,
    metalness: 0.0,
  });

  // Torch sliced cleanly from 16x16 torch.png (2x10 stem + flame at x=7..8, y=6..15)
  const torchSideObj = makePixelCanvasTexture(2, 10, '#8f6338');
  const torchTopObj = makePixelCanvasTexture(2, 2, '#ffd059');
  loadVoxelImage('torch.png').then((img) => {
    if (!img) return;
    torchSideObj.ctx.clearRect(0, 0, 2, 10);
    torchSideObj.ctx.drawImage(img, 7, 6, 2, 10, 0, 0, 2, 10);
    torchSideObj.tex.needsUpdate = true;
    torchTopObj.ctx.clearRect(0, 0, 2, 2);
    torchTopObj.ctx.drawImage(img, 7, 6, 2, 2, 0, 0, 2, 2);
    torchTopObj.tex.needsUpdate = true;
  });
  const torchSideMat = new THREE.MeshStandardMaterial({
    map: torchSideObj.tex,
    emissiveMap: torchSideObj.tex,
    emissive: 0xffa642,
    emissiveIntensity: 0.12,
    roughness: 0.78,
  });
  const torchTopMat = new THREE.MeshStandardMaterial({
    map: torchTopObj.tex,
    emissiveMap: torchTopObj.tex,
    emissive: 0xffc85c,
    emissiveIntensity: 0.55,
    roughness: 0.5,
  });

  // Oak sign back & post materials from entity/signs/oak.png (64x32)
  const signEntityPromise = loadVoxelImage('oak_sign_entity.png');
  const signBackObj = makePixelCanvasTexture(24, 12, '#9f7848');
  const signPostObj = makePixelCanvasTexture(2, 14, '#7a5732');
  signEntityPromise.then((img) => {
    if (!img) return;
    signBackObj.ctx.clearRect(0, 0, 24, 12);
    signBackObj.ctx.drawImage(img, 28, 2, 24, 12, 0, 0, 24, 12);
    signBackObj.tex.needsUpdate = true;
    signPostObj.ctx.clearRect(0, 0, 2, 14);
    signPostObj.ctx.drawImage(img, 2, 16, 2, 14, 0, 0, 2, 14);
    signPostObj.tex.needsUpdate = true;
  });
  const signBackMat = new THREE.MeshStandardMaterial({
    map: signBackObj.tex,
    roughness: 0.92,
    metalness: 0.0,
  });
  const signPostMat = new THREE.MeshStandardMaterial({
    map: signPostObj.tex,
    roughness: 0.92,
    metalness: 0.0,
  });

  const spriteMat = (file, fallbackColor) =>
    loadSimpleMat(file, fallbackColor, {
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      roughness: 0.9,
    });

  return {
    grass: [grassSideMat, grassSideMat, grassTopMat, dirtMat, grassSideMat, grassSideMat],
    dirt: dirtMat,
    stone: loadSimpleMat('stone.png', '#67707d'),
    stoneBricks: loadSimpleMat('stone_bricks.png', '#6e7680'),
    obsidian: loadSimpleMat('obsidian.png', '#1a1226', { roughness: 0.78 }),
    netherPortal: netherPortalMat,
    portalTex: portalObj.tex,
    bedrock: loadSimpleMat('bedrock.png', '#22262e', { roughness: 0.94 }),
    diamond: loadSimpleMat('diamond_ore.png', '#4ae6eb', { roughness: 0.78 }),
    gold: loadSimpleMat('gold_ore.png', '#e8b84b', { roughness: 0.8 }),
    sand: loadSimpleMat('sand.png', '#d4bc84'),
    oakLog: [oakLogSideMat, oakLogSideMat, oakLogTopMat, oakLogTopMat, oakLogSideMat, oakLogSideMat],
    leaves: leavesMat,
    planks: planksMat,
    cobble: loadSimpleMat('cobblestone.png', '#87909c'),
    roofDark: loadSimpleMat('spruce_planks.png', '#5a4028'),
    windowLit: windowLitMat,
    craftingTable: [craftSideMat, craftSideMat, craftTopMat, planksMat, craftFrontMat, craftSideMat],
    waterPond: makeWaterMat(3, 5),
    waterBlock: makeWaterMat(1, 1),
    torch: [torchSideMat, torchSideMat, torchTopMat, dirtMat, torchSideMat, torchSideMat],
    sapling: spriteMat('oak_sapling.png', '#4b8c3b'),
    poppy: spriteMat('poppy.png', '#d94848'),
    dandelion: spriteMat('dandelion.png', '#f0c946'),
    cornflower: spriteMat('cornflower.png', '#59b8e6'),
    signBackMat,
    signPostMat,
    signEntityPromise,
    tnt: [tntSideMat, tntSideMat, tntTopMat, tntBottomMat, tntSideMat, tntSideMat],
    tntFlash: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.95,
      roughness: 0.3,
    }),
  };
}

function createCharacterSkinMaterials() {
  const faceSlots = [];
  const sliceFace = (sx, sy, sw, sh, ox, oy, fallbackColor) => {
    const obj = makePixelCanvasTexture(sw, sh, fallbackColor);
    faceSlots.push({ obj, sx, sy, sw, sh, ox, oy });
    return new THREE.MeshStandardMaterial({
      map: obj.tex,
      roughness: 0.74,
      metalness: 0.04,
    });
  };

  // Full 64x64 wide skin layout (user's custom player_skin.png with outer overlay layers)
  const head = [
    sliceFace(16, 8, 8, 8, 48, 8, '#c89675'), // +X left
    sliceFace(0, 8, 8, 8, 32, 8, '#c89675'),  // -X right
    sliceFace(8, 0, 8, 8, 40, 0, '#2f1f13'),  // +Y top
    sliceFace(16, 0, 8, 8, 48, 0, '#b58262'), // -Y bottom
    sliceFace(8, 8, 8, 8, 40, 8, '#c89675'),  // +Z front
    sliceFace(24, 8, 8, 8, 56, 8, '#2f1f13'), // -Z back
  ];

  const torso = [
    sliceFace(28, 20, 4, 12, 28, 36, '#00a6a6'), // +X
    sliceFace(16, 20, 4, 12, 16, 36, '#00a6a6'), // -X
    sliceFace(20, 16, 8, 4, 20, 32, '#00a6a6'),  // +Y
    sliceFace(28, 16, 8, 4, 28, 32, '#009797'),  // -Y
    sliceFace(20, 20, 8, 12, 20, 36, '#00a6a6'), // +Z front
    sliceFace(32, 20, 8, 12, 32, 36, '#00a6a6'), // -Z back
  ];

  // Right Arm (-X in Three.js) -> leftArm mesh
  const rightArmMat = [
    sliceFace(48, 20, 4, 12, 48, 36, '#c89675'),
    sliceFace(40, 20, 4, 12, 40, 36, '#c89675'),
    sliceFace(44, 16, 4, 4, 44, 32, '#00a6a6'),
    sliceFace(48, 16, 4, 4, 48, 32, '#b88565'),
    sliceFace(44, 20, 4, 12, 44, 36, '#c89675'),
    sliceFace(52, 20, 4, 12, 52, 36, '#c89675'),
  ];

  // Left Arm (+X in Three.js) -> rightArm mesh (holds diamond axe)
  const leftArmMat = [
    sliceFace(40, 52, 4, 12, 56, 52, '#c89675'),
    sliceFace(32, 52, 4, 12, 48, 52, '#c89675'),
    sliceFace(36, 48, 4, 4, 52, 48, '#00a6a6'),
    sliceFace(40, 48, 4, 4, 56, 48, '#b88565'),
    sliceFace(36, 52, 4, 12, 52, 52, '#c89675'),
    sliceFace(44, 52, 4, 12, 60, 52, '#c89675'),
  ];

  // Right Leg (-X) -> leftLeg mesh
  const rightLegMat = [
    sliceFace(8, 20, 4, 12, 8, 36, '#3c44aa'),
    sliceFace(0, 20, 4, 12, 0, 36, '#3c44aa'),
    sliceFace(4, 16, 4, 4, 4, 32, '#3c44aa'),
    sliceFace(8, 16, 4, 4, 8, 32, '#404040'),
    sliceFace(4, 20, 4, 12, 4, 36, '#3c44aa'),
    sliceFace(12, 20, 4, 12, 12, 36, '#3c44aa'),
  ];

  // Left Leg (+X) -> rightLeg mesh
  const leftLegMat = [
    sliceFace(24, 52, 4, 12, 8, 52, '#3c44aa'),
    sliceFace(16, 52, 4, 12, 0, 52, '#3c44aa'),
    sliceFace(20, 48, 4, 4, 4, 48, '#3c44aa'),
    sliceFace(24, 48, 4, 4, 8, 48, '#404040'),
    sliceFace(20, 52, 4, 12, 4, 52, '#3c44aa'),
    sliceFace(28, 52, 4, 12, 12, 52, '#3c44aa'),
  ];

  loadVoxelImage('player_skin.png').then((img) => {
    if (!img) return;
    faceSlots.forEach(({ obj, sx, sy, sw, sh, ox, oy }) => {
      obj.ctx.clearRect(0, 0, sw, sh);
      obj.ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
      obj.ctx.drawImage(img, ox, oy, sw, sh, 0, 0, sw, sh);
      obj.tex.needsUpdate = true;
    });
  });

  return { head, torso, rightArmMat, leftArmMat, rightLegMat, leftLegMat };
}

function buildPixelItem(file, px, gripX = 2, gripY = 13, upright = false) {
  const group = new THREE.Group();
  const itemPx = 0.72 * px;
  const maxPixels = 256;
  const pixelGeo = upright
    ? new THREE.BoxGeometry(itemPx, itemPx, 1.1 * itemPx)
    : new THREE.BoxGeometry(1.1 * itemPx, itemPx, itemPx);
  const pixelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.55,
    metalness: 0.08,
  });
  const inst = new THREE.InstancedMesh(pixelGeo, pixelMat, maxPixels);
  inst.count = 0;
  inst.castShadow = true;
  inst.userData = { part: 'leftArm' };
  group.add(inst);

  loadVoxelImage(file).then((img) => {
    if (!img) return;
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, 16, 16);
    const data = ctx.getImageData(0, 0, 16, 16).data;
    const m4 = new THREE.Matrix4();
    const col = new THREE.Color();
    let count = 0;
    for (let iy = 0; iy < 16; iy++) {
      for (let ix = 0; ix < 16; ix++) {
        const off = (iy * 16 + ix) * 4;
        if (data[off + 3] <= 128) continue;
        if (upright) {
          m4.makeTranslation((ix - gripX) * itemPx, (gripY - iy) * itemPx, 0);
        } else {
          // Anchor handle grip (gripX, gripY) to (0,0,0) with head/edge facing outward (+Z)
          const pz = (gripY - iy) * itemPx;
          const py = (ix - gripX) * itemPx;
          m4.makeTranslation(0, py, pz);
        }
        inst.setMatrixAt(count, m4);
        col.setRGB(data[off] / 255, data[off + 1] / 255, data[off + 2] / 255, THREE.SRGBColorSpace);
        inst.setColorAt(count, col);
        count++;
      }
    }
    inst.count = count;
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  });

  return group;
}

/**
 * NeuroCraft 3D Diorama: Expanded chunk (23x18) using Trailers Vision (CC-BY-4.0)
 * textures + user's personal custom player skin, cave tunnel (cobblestone mining),
 * animated obsidian Nether Portal (glowstone runs), waterfall & sand pond, 6 harvestable
 * trees, and a permanent two-story timber & stone lodge with smoking chimney.
 */
function buildNeuroCraftPlayer() {
  const root = new THREE.Group();
  const mat = createVoxelPackMaterials();
  const charMat = createCharacterSkinMaterials();
  const frameMetal = silverMat(0.36, 0.86, 0x161a22);

  // --- 1. Expanded Cutaway Chunk Geometry & Heightmap (23x18 grid, zero seams) ---
  const GRID_X = 23;
  const GRID_Z = 18;
  const b = 0.162;
  const halfX = 11;
  const halfZ = 8.5;
  const baseOffset = 0.06;
  const chunkW = GRID_X * b;
  const chunkD = GRID_Z * b;

  const cellToX = (gx) => (gx - halfX) * b;
  const cellToZ = (gz) => (gz - halfZ) * b;
  const xToCell = (x) => Math.max(0, Math.min(GRID_X - 1, Math.round(x / b + halfX)));
  const zToCell = (z) => Math.max(0, Math.min(GRID_Z - 1, Math.round(z / b + halfZ)));

  const diorama = new THREE.Group();
  root.add(diorama);

  // Sleek dark brushed-metal diorama plinth base
  const plinth = new THREE.Mesh(
    new THREE.BoxGeometry(chunkW + 0.1, baseOffset, chunkD + 0.1),
    frameMetal
  );
  plinth.position.y = baseOffset * 0.5;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  diorama.add(plinth);

  const heightMap = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(3));
  const waterSet = new Set();

  for (let gx = 0; gx < GRID_X; gx++) {
    for (let gz = 0; gz < GRID_Z; gz++) {
      if (gx <= 4 && gz <= 3) {
        heightMap[gx][gz] = 5; // back-left alpine meadow ridge
      } else if (gx === 5 && gz <= 5) {
        heightMap[gx][gz] = 4; // stepped ridge & cave approach
      } else if (gx >= 16 && gz <= 4) {
        heightMap[gx][gz] = 4; // back-right Nether Portal bluff
      } else if (gx >= 1 && gx <= 4 && gz >= 9 && gz <= 13) {
        heightMap[gx][gz] = 2; // sunken pond basin
        waterSet.add(`${gx},${gz}`);
      } else {
        heightMap[gx][gz] = 3;
      }
    }
  }

  // Carved Stone Cave Hillside at (gz=4..6, gx=0..4) + Open Cave Tunnel at (4,5) -> (3,5)
  for (let gx = 0; gx <= 4; gx++) {
    heightMap[gx][4] = 6;
  }
  heightMap[0][5] = 6;
  heightMap[1][5] = 6;
  heightMap[2][5] = 6;
  heightMap[3][5] = 4; // interior tunnel floor
  heightMap[4][5] = 4; // open cave mouth floor
  heightMap[0][6] = 5;
  heightMap[1][6] = 5;
  heightMap[3][6] = 6; // stone side wall
  heightMap[4][6] = 5; // stepped front cave cheek

  // Carved waterfall spill channel (2,6) -> (2,7) -> (2,8) into pond (2,9)
  heightMap[2][6] = 4;
  heightMap[2][7] = 3;
  heightMap[2][8] = 2;
  waterSet.add('2,6');
  waterSet.add('2,7');
  waterSet.add('2,8');

  const MAX_VERT_REACH = 4;
  const MAX_PILLAR_HEIGHT = 7;
  const PILLAR_SPOTS = [
    [8, 11], [14, 11], [11, 12],
    [6, 7], [6, 9],
    [16, 6], [16, 8],
    [9, 4], [11, 4], [13, 4],
  ];
  const pillar = {
    gx: 11,
    gz: 12,
    baseGy: 4,
    count: 0,
    targetCount: 0,
    meshes: [],
  };
  const getCellTopGy = (gx, gz) =>
    heightMap[gx][gz] + (pillar.count > 0 && gx === pillar.gx && gz === pillar.gz ? pillar.count : 0);

  const getSurfaceY = (x, z) => {
    const gx = xToCell(x);
    const gz = zToCell(z);
    return baseOffset + (getCellTopGy(gx, gz) + 1) * b;
  };

  const buckets = {
    bedrock: [],
    stone: [],
    diamond: [],
    gold: [],
    dirt: [],
    sand: [],
    grass: [],
    cobble: [],
    planks: [],
    stoneBricks: [],
    obsidian: [],
  };

  const sandBorderSet = new Set([
    '1,14', '2,14', '3,14', '4,14',
    '5,9', '5,10', '5,11', '5,12', '5,13',
    '0,9', '0,10', '0,11', '0,12',
    '1,8', '3,8', '4,8',
  ]);
  const stoneBrickGroundSet = new Set([
    '18,4', '19,4', '18,5', '19,5', // Nether portal ritual steps
  ]);
  const obsidianGroundSet = new Set([
    '17,3', '18,3', '19,3', '20,3', // Inlaid obsidian portal sill
  ]);
  const pathSet = new Set([
    '11,12', '11,13', '10,12', '9,12', '8,12', '7,12', '6,11',
    '12,12', '13,11', '14,10', '15,9', '16,8', '17,7', '18,6',
    '7,8', '7,7', '6,6', '5,5',
  ]);
  const porchFloorSet = new Set();
  for (let gx = 8; gx <= 14; gx++) {
    for (let gz = 5; gz <= 11; gz++) {
      porchFloorSet.add(`${gx},${gz}`);
    }
  }
  const caveStoneCells = new Set([
    '0,4', '1,4', '2,4', '3,4', '4,4',
    '0,5', '1,5', '2,5', '3,5', '4,5', '5,5',
    '1,6', '3,6', '4,6',
  ]);

  for (let gx = 0; gx < GRID_X; gx++) {
    for (let gz = 0; gz < GRID_Z; gz++) {
      const topY = heightMap[gx][gz];
      const key = `${gx},${gz}`;
      const inWater = waterSet.has(key);
      const hL = gx > 0 ? heightMap[gx - 1][gz] : -1;
      const hR = gx < GRID_X - 1 ? heightMap[gx + 1][gz] : -1;
      const hB = gz > 0 ? heightMap[gx][gz - 1] : -1;
      const hF = gz < GRID_Z - 1 ? heightMap[gx][gz + 1] : -1;
      const minAdj = Math.min(hL, hR, hB, hF);

      for (let gy = 0; gy <= topY; gy++) {
        if (gy > 0 && gy < topY && gy <= minAdj) continue;

        const wx = cellToX(gx);
        const wz = cellToZ(gz);
        const wy = baseOffset + (gy + 0.5) * b;

        if (gy === 0) {
          buckets.bedrock.push([wx, wy, wz]);
        } else if (gy === topY) {
          if (obsidianGroundSet.has(key)) {
            buckets.obsidian.push([wx, wy, wz]);
          } else if (stoneBrickGroundSet.has(key)) {
            buckets.stoneBricks.push([wx, wy, wz]);
          } else if (inWater) {
            buckets.stone.push([wx, wy, wz]);
          } else if (porchFloorSet.has(key)) {
            buckets.planks.push([wx, wy, wz]);
          } else if (sandBorderSet.has(key)) {
            buckets.sand.push([wx, wy, wz]);
          } else if (pathSet.has(key)) {
            buckets.cobble.push([wx, wy, wz]);
          } else if (caveStoneCells.has(key) && gy >= 4) {
            buckets.stone.push([wx, wy, wz]);
          } else {
            buckets.grass.push([wx, wy, wz]);
          }
        } else if (
          (gy === 1 &&
            ((gz === GRID_Z - 1 && (gx === 6 || gx === 16)) ||
              (gx === GRID_X - 1 && gz === 8))) ||
          (gx === 4 && gz === 4 && gy === 5)
        ) {
          buckets.diamond.push([wx, wy, wz]);
        } else if (
          (gy === 1 &&
            ((gz === GRID_Z - 1 && gx === 11) ||
              (gx === GRID_X - 1 && gz === 12) ||
              (gx === 0 && gz === 12))) ||
          (gx === 3 && gz === 4 && gy === 5)
        ) {
          buckets.gold.push([wx, wy, wz]);
        } else if (
          (gy === topY - 1 || sandBorderSet.has(key)) &&
          !caveStoneCells.has(key)
        ) {
          buckets.dirt.push([wx, wy, wz]);
        } else {
          buckets.stone.push([wx, wy, wz]);
        }
      }
    }
  }

  // Cave ceiling/arch & dark back tunnel lining (over open (4,5) and (3,5) floor at gy=4)
  [
    [3, 7, 5],
    [4, 7, 5],
    [2, 7, 5],
    [3, 7, 4],
    [4, 7, 4],
    [3, 7, 6],
  ].forEach(([gx, gy, gz]) => {
    buckets.stone.push([cellToX(gx), baseOffset + (gy + 0.5) * b, cellToZ(gz)]);
  });
  buckets.bedrock.push(
    [cellToX(2), baseOffset + 5.5 * b, cellToZ(5)],
    [cellToX(2), baseOffset + 6.5 * b, cellToZ(5)]
  );
  buckets.gold.push([cellToX(4), baseOffset + 5.5 * b, cellToZ(6)]);
  buckets.cobble.push([cellToX(4), baseOffset + 6.5 * b, cellToZ(6)]);

  // Obsidian Nether Portal Frame at gx=17..20, gz=3, gy=5..8
  for (let py = 5; py <= 8; py++) {
    buckets.obsidian.push([cellToX(17), baseOffset + (py + 0.5) * b, cellToZ(3)]);
    buckets.obsidian.push([cellToX(20), baseOffset + (py + 0.5) * b, cellToZ(3)]);
  }
  buckets.obsidian.push(
    [cellToX(18), baseOffset + 8.5 * b, cellToZ(3)],
    [cellToX(19), baseOffset + 8.5 * b, cellToZ(3)]
  );
  buckets.stoneBricks.push(
    [cellToX(16), baseOffset + 5.5 * b, cellToZ(3)],
    [cellToX(21), baseOffset + 5.5 * b, cellToZ(3)]
  );

  // Exact unit cube — zero gaps / zero seams between adjacent blocks
  const unitBoxGeo = new THREE.BoxGeometry(b, b, b);
  const terrainMeshes = [];
  for (let pi = 0; pi < MAX_PILLAR_HEIGHT; pi++) {
    const pMesh = new THREE.Mesh(unitBoxGeo, mat.planks);
    pMesh.castShadow = true;
    pMesh.receiveShadow = true;
    pMesh.visible = false;
    diorama.add(pMesh);
    pillar.meshes.push(pMesh);
  }
  const _mat4 = new THREE.Matrix4();

  const buildBucketMesh = (coords, material) => {
    if (coords.length === 0) return null;
    const im = new THREE.InstancedMesh(unitBoxGeo, material, coords.length);
    for (let i = 0; i < coords.length; i++) {
      const [x, y, z] = coords[i];
      _mat4.makeTranslation(x, y, z);
      im.setMatrixAt(i, _mat4);
    }
    im.instanceMatrix.needsUpdate = true;
    im.castShadow = true;
    im.receiveShadow = true;
    diorama.add(im);
    terrainMeshes.push(im);
    return im;
  };

  buildBucketMesh(buckets.bedrock, mat.bedrock);
  buildBucketMesh(buckets.stone, mat.stone);
  buildBucketMesh(buckets.diamond, mat.diamond);
  buildBucketMesh(buckets.gold, mat.gold);
  buildBucketMesh(buckets.dirt, mat.dirt);
  buildBucketMesh(buckets.sand, mat.sand);
  buildBucketMesh(buckets.grass, mat.grass);
  buildBucketMesh(buckets.cobble, mat.cobble);
  buildBucketMesh(buckets.planks, mat.planks);
  buildBucketMesh(buckets.stoneBricks, mat.stoneBricks);
  buildBucketMesh(buckets.obsidian, mat.obsidian);

  // Animated purple Nether Portal sheet + subtle ambient glow
  const portalSheet = new THREE.Mesh(new THREE.PlaneGeometry(2 * b, 3 * b), mat.netherPortal);
  portalSheet.position.set((cellToX(18) + cellToX(19)) * 0.5, baseOffset + 6.5 * b, cellToZ(3));
  diorama.add(portalSheet);
  const portalLight = new THREE.PointLight(0x9b4dff, 0.45, 2.4, 2);
  portalLight.position.set(
    (cellToX(18) + cellToX(19)) * 0.5,
    baseOffset + 6.2 * b,
    cellToZ(3.6)
  );
  diorama.add(portalLight);

  // Seamless pond (gx=1..4, gz=9..13) + 3-tier waterfall flow
  const pondWater = new THREE.Mesh(
    new THREE.BoxGeometry(4 * b, b * 0.85, 5 * b),
    mat.waterPond
  );
  pondWater.position.set(cellToX(2.5), baseOffset + 3.425 * b, cellToZ(11));
  pondWater.receiveShadow = true;
  diorama.add(pondWater);
  terrainMeshes.push(pondWater);

  const fallUpper = new THREE.Mesh(new THREE.BoxGeometry(b, b * 0.85, b), mat.waterBlock);
  fallUpper.position.set(cellToX(2), baseOffset + 5.425 * b, cellToZ(6));
  diorama.add(fallUpper);
  terrainMeshes.push(fallUpper);

  const fallMid = new THREE.Mesh(new THREE.BoxGeometry(b, b * 1.45, b), mat.waterBlock);
  fallMid.position.set(cellToX(2), baseOffset + 4.725 * b, cellToZ(7));
  diorama.add(fallMid);
  terrainMeshes.push(fallMid);

  const fallLow = new THREE.Mesh(new THREE.BoxGeometry(b, b * 1.35, b), mat.waterBlock);
  fallLow.position.set(cellToX(2), baseOffset + 3.675 * b, cellToZ(8));
  diorama.add(fallLow);
  terrainMeshes.push(fallLow);

  // --- 2. Harvestable Voxel Oak Forest (6 Multi-Block Trees) ---
  const treeSpecs = [
    { gx: 1, gz: 2, height: 4 },
    { gx: 5, gz: 1, height: 3 },
    { gx: 7, gz: 2, height: 3 },
    { gx: 15, gz: 2, height: 3 },
    { gx: 21, gz: 5, height: 4 },
    { gx: 19, gz: 9, height: 4 },
  ];

  const trees = treeSpecs.map((spec) => {
    const group = new THREE.Group();
    const wx = cellToX(spec.gx);
    const wz = cellToZ(spec.gz);
    const baseGy = heightMap[spec.gx][spec.gz] + 1;
    const baseY = baseOffset + baseGy * b;
    group.position.set(wx, baseY, wz);
    diorama.add(group);

    const logs = [];
    for (let ty = 0; ty < spec.height; ty++) {
      const logMesh = new THREE.Mesh(unitBoxGeo, mat.oakLog);
      logMesh.position.y = (ty + 0.5) * b;
      logMesh.castShadow = true;
      logMesh.receiveShadow = true;
      group.add(logMesh);
      terrainMeshes.push(logMesh);
      logs.push(logMesh);
    }

    const leavesGroup = new THREE.Group();
    const topL = spec.height;
    const leafCoords = [];
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        if (dx !== 0 || dz !== 0) {
          leafCoords.push([dx, topL - 1, dz]);
        }
        if (Math.abs(dx) + Math.abs(dz) <= 2 && !(Math.abs(dx) === 1 && Math.abs(dz) === 1 && dx + dz === 2)) {
          leafCoords.push([dx, topL, dz]);
        }
      }
    }
    [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dz]) => {
      leafCoords.push([dx, topL + 1, dz]);
    });

    leafCoords.forEach(([lx, ly, lz]) => {
      const lm = new THREE.Mesh(unitBoxGeo, mat.leaves);
      lm.position.set(lx * b, (ly + 0.5) * b, lz * b);
      lm.castShadow = true;
      lm.receiveShadow = true;
      leavesGroup.add(lm);
    });
    group.add(leavesGroup);

    const sapling = new THREE.Group();
    const spriteGeo = new THREE.PlaneGeometry(b * 0.85, b * 0.85);
    const sapP1 = new THREE.Mesh(spriteGeo, mat.sapling);
    sapP1.position.y = b * 0.425;
    sapP1.rotation.y = Math.PI * 0.25;
    const sapP2 = new THREE.Mesh(spriteGeo, mat.sapling);
    sapP2.position.y = b * 0.425;
    sapP2.rotation.y = -Math.PI * 0.25;
    sapling.add(sapP1, sapP2);
    sapling.visible = false;
    group.add(sapling);

    return {
      gx: spec.gx,
      gz: spec.gz,
      x: wx,
      y: baseY,
      z: wz,
      logs,
      leavesGroup,
      sapling,
      chopCount: 0,
      state: 'grown', // 'grown' | 'sapling'
      regrowAt: 0,
    };
  });

  // --- 3. Landmarks: Crafting Table, Gentle Porch & Cave Torches, Crossed Flowers ---
  const craftMesh = new THREE.Mesh(unitBoxGeo, mat.craftingTable);
  craftMesh.position.set(cellToX(7), baseOffset + 3.5 * b, cellToZ(5));
  craftMesh.castShadow = true;
  craftMesh.receiveShadow = true;
  diorama.add(craftMesh);
  terrainMeshes.push(craftMesh);

  // Subtle porch torch at (12, 11) + cave entrance marker torch at (5, 4)
  const torchGroup = new THREE.Group();
  torchGroup.position.set(cellToX(12), baseOffset + 4 * b, cellToZ(11));
  const torchMesh = new THREE.Mesh(
    new THREE.BoxGeometry(b * (2 / 16), b * (10 / 16), b * (2 / 16)),
    mat.torch
  );
  torchMesh.position.y = b * (5 / 16);
  torchMesh.castShadow = true;
  const torchLight = new THREE.PointLight(0xffb454, 0.42, 2.2, 2);
  torchLight.position.y = b * 0.85;
  torchGroup.add(torchMesh, torchLight);
  diorama.add(torchGroup);

  const caveTorchMesh = new THREE.Mesh(
    new THREE.BoxGeometry(b * (2 / 16), b * (10 / 16), b * (2 / 16)),
    mat.torch
  );
  caveTorchMesh.position.set(cellToX(5), baseOffset + (5 + 5 / 16) * b, cellToZ(4));
  caveTorchMesh.castShadow = true;
  diorama.add(caveTorchMesh);

  const flowerSpecs = [
    [6, 14, mat.poppy],
    [1, 15, mat.dandelion],
    [18, 11, mat.cornflower],
    [15, 4, mat.poppy],
    [10, 15, mat.cornflower],
    [20, 13, mat.dandelion],
  ];
  const flowerPlaneGeo = new THREE.PlaneGeometry(b * 0.85, b * 0.85);
  flowerSpecs.forEach(([fx, fz, fMat]) => {
    const flGroup = new THREE.Group();
    const gy = heightMap[fx][fz] + 1;
    flGroup.position.set(cellToX(fx), baseOffset + gy * b, cellToZ(fz));
    const p1 = new THREE.Mesh(flowerPlaneGeo, fMat);
    p1.position.y = b * 0.425;
    p1.rotation.y = Math.PI * 0.25;
    const p2 = new THREE.Mesh(flowerPlaneGeo, fMat);
    p2.position.y = b * 0.425;
    p2.rotation.y = -Math.PI * 0.25;
    flGroup.add(p1, p2);
    diorama.add(flGroup);
  });

  // --- 4. Two-Story Timber & Stone Lodge (gx=8..14, gz=5..10, porch gz=11, zero roof gap) ---
  const cabinBlueprint = [
    // Starter 8 blocks pre-built: corner log bases + front cobble & doorway frame
    [8, 4, 5, 'oakLog'], [14, 4, 5, 'oakLog'], [8, 4, 10, 'oakLog'], [14, 4, 10, 'oakLog'],
    [10, 4, 10, 'cobble'], [12, 4, 10, 'cobble'], [9, 4, 10, 'cobble'], [13, 4, 10, 'cobble'],
    // Remaining cobble foundation perimeter (gy=4) + porch corner posts
    [9, 4, 5, 'cobble'], [10, 4, 5, 'cobble'], [11, 4, 5, 'cobble'], [12, 4, 5, 'cobble'], [13, 4, 5, 'cobble'],
    [8, 4, 6, 'cobble'], [8, 4, 7, 'cobble'], [8, 4, 8, 'cobble'], [8, 4, 9, 'cobble'],
    [14, 4, 6, 'cobble'], [14, 4, 7, 'cobble'], [14, 4, 8, 'cobble'], [14, 4, 9, 'cobble'],
    [9, 4, 11, 'cobble'], [13, 4, 11, 'cobble'],
    // Ground-floor walls + doorway (11,5,10 open) + porch pillars (gy=5)
    [8, 5, 5, 'oakLog'], [14, 5, 5, 'oakLog'], [8, 5, 10, 'oakLog'], [14, 5, 10, 'oakLog'],
    [9, 5, 10, 'windowLit'], [10, 5, 10, 'planks'], [12, 5, 10, 'planks'], [13, 5, 10, 'windowLit'],
    [9, 5, 5, 'planks'], [10, 5, 5, 'windowLit'], [11, 5, 5, 'planks'], [12, 5, 5, 'windowLit'], [13, 5, 5, 'planks'],
    [8, 5, 6, 'planks'], [8, 5, 7, 'windowLit'], [8, 5, 8, 'windowLit'], [8, 5, 9, 'planks'],
    [14, 5, 6, 'cobble'], [14, 5, 7, 'windowLit'], [14, 5, 8, 'windowLit'], [14, 5, 9, 'planks'],
    [9, 5, 11, 'oakLog'], [13, 5, 11, 'oakLog'],
    // First-story top beams + covered porch awning (gy=6)
    [8, 6, 5, 'oakLog'], [14, 6, 5, 'oakLog'], [8, 6, 10, 'oakLog'], [14, 6, 10, 'oakLog'],
    [9, 6, 10, 'planks'], [10, 6, 10, 'planks'], [11, 6, 10, 'oakLog'], [12, 6, 10, 'planks'], [13, 6, 10, 'planks'],
    [9, 6, 5, 'planks'], [10, 6, 5, 'planks'], [11, 6, 5, 'planks'], [12, 6, 5, 'planks'], [13, 6, 5, 'planks'],
    [8, 6, 6, 'planks'], [8, 6, 7, 'planks'], [8, 6, 8, 'planks'], [8, 6, 9, 'planks'],
    [14, 6, 6, 'cobble'], [14, 6, 7, 'planks'], [14, 6, 8, 'planks'], [14, 6, 9, 'planks'],
    [9, 6, 11, 'roofDark'], [10, 6, 11, 'roofDark'], [11, 6, 11, 'roofDark'], [12, 6, 11, 'roofDark'], [13, 6, 11, 'roofDark'],
    // Second-story loft walls (gy=7)
    [8, 7, 5, 'oakLog'], [14, 7, 5, 'oakLog'], [8, 7, 10, 'oakLog'], [14, 7, 10, 'oakLog'],
    [9, 7, 10, 'planks'], [10, 7, 10, 'windowLit'], [11, 7, 10, 'planks'], [12, 7, 10, 'windowLit'], [13, 7, 10, 'planks'],
    [9, 7, 5, 'planks'], [10, 7, 5, 'planks'], [11, 7, 5, 'windowLit'], [12, 7, 5, 'planks'], [13, 7, 5, 'planks'],
    [8, 7, 6, 'planks'], [8, 7, 7, 'windowLit'], [8, 7, 8, 'windowLit'], [8, 7, 9, 'planks'],
    [14, 7, 6, 'cobble'], [14, 7, 7, 'planks'], [14, 7, 8, 'windowLit'], [14, 7, 9, 'planks'],
    // Second-story wall top plate + flush overhanging eaves at gy=8 (zero gap!)
    [8, 8, 5, 'oakLog'], [14, 8, 5, 'oakLog'], [8, 8, 10, 'oakLog'], [14, 8, 10, 'oakLog'],
    [9, 8, 10, 'planks'], [10, 8, 10, 'planks'], [11, 8, 10, 'oakLog'], [12, 8, 10, 'planks'], [13, 8, 10, 'planks'],
    [9, 8, 5, 'planks'], [10, 8, 5, 'planks'], [11, 8, 5, 'planks'], [12, 8, 5, 'planks'], [13, 8, 5, 'planks'],
    [8, 8, 6, 'planks'], [8, 8, 7, 'planks'], [8, 8, 8, 'planks'], [8, 8, 9, 'planks'],
    [14, 8, 6, 'cobble'], [14, 8, 7, 'planks'], [14, 8, 8, 'planks'], [14, 8, 9, 'planks'],
    [7, 8, 5, 'roofDark'], [7, 8, 6, 'roofDark'], [7, 8, 7, 'roofDark'], [7, 8, 8, 'roofDark'], [7, 8, 9, 'roofDark'], [7, 8, 10, 'roofDark'],
    [15, 8, 5, 'roofDark'], [15, 8, 6, 'roofDark'], [15, 8, 7, 'roofDark'], [15, 8, 8, 'roofDark'], [15, 8, 9, 'roofDark'], [15, 8, 10, 'roofDark'],
    // Lower A-frame roof slope + gables + inner ceiling backing (gy=9)
    [8, 9, 5, 'roofDark'], [8, 9, 6, 'roofDark'], [8, 9, 7, 'roofDark'], [8, 9, 8, 'roofDark'], [8, 9, 9, 'roofDark'], [8, 9, 10, 'roofDark'],
    [14, 9, 5, 'roofDark'], [14, 9, 6, 'cobble'], [14, 9, 7, 'roofDark'], [14, 9, 8, 'roofDark'], [14, 9, 9, 'roofDark'], [14, 9, 10, 'roofDark'],
    [9, 9, 10, 'planks'], [10, 9, 10, 'planks'], [11, 9, 10, 'windowLit'], [12, 9, 10, 'planks'], [13, 9, 10, 'planks'],
    [9, 9, 5, 'planks'], [10, 9, 5, 'planks'], [11, 9, 5, 'planks'], [12, 9, 5, 'planks'], [13, 9, 5, 'planks'],
    [9, 9, 6, 'roofDark'], [9, 9, 7, 'roofDark'], [9, 9, 8, 'roofDark'], [9, 9, 9, 'roofDark'],
    [13, 9, 6, 'roofDark'], [13, 9, 7, 'roofDark'], [13, 9, 8, 'roofDark'], [13, 9, 9, 'roofDark'],
    // Mid A-frame roof slope + gables + inner backing (gy=10)
    [9, 10, 5, 'roofDark'], [9, 10, 6, 'roofDark'], [9, 10, 7, 'roofDark'], [9, 10, 8, 'roofDark'], [9, 10, 9, 'roofDark'], [9, 10, 10, 'roofDark'],
    [13, 10, 5, 'roofDark'], [13, 10, 6, 'roofDark'], [13, 10, 7, 'roofDark'], [13, 10, 8, 'roofDark'], [13, 10, 9, 'roofDark'], [13, 10, 10, 'roofDark'],
    [10, 10, 10, 'planks'], [11, 10, 10, 'planks'], [12, 10, 10, 'planks'],
    [10, 10, 5, 'planks'], [11, 10, 5, 'planks'], [12, 10, 5, 'planks'],
    [10, 10, 6, 'roofDark'], [10, 10, 7, 'roofDark'], [10, 10, 8, 'roofDark'], [10, 10, 9, 'roofDark'],
    [12, 10, 6, 'roofDark'], [12, 10, 7, 'roofDark'], [12, 10, 8, 'roofDark'], [12, 10, 9, 'roofDark'],
    // Upper A-frame roof slope + gable peak + ridge backing (gy=11)
    [10, 11, 5, 'roofDark'], [10, 11, 6, 'roofDark'], [10, 11, 7, 'roofDark'], [10, 11, 8, 'roofDark'], [10, 11, 9, 'roofDark'], [10, 11, 10, 'roofDark'],
    [12, 11, 5, 'roofDark'], [12, 11, 6, 'roofDark'], [12, 11, 7, 'roofDark'], [12, 11, 8, 'roofDark'], [12, 11, 9, 'roofDark'], [12, 11, 10, 'roofDark'],
    [11, 11, 10, 'planks'], [11, 11, 5, 'planks'],
    [11, 11, 6, 'roofDark'], [11, 11, 7, 'roofDark'], [11, 11, 8, 'roofDark'], [11, 11, 9, 'roofDark'],
    // Central oak log ridge beam (gy=12) + tall stone chimney rising from (14,9,6)
    [11, 12, 5, 'oakLog'], [11, 12, 6, 'oakLog'], [11, 12, 7, 'oakLog'], [11, 12, 8, 'oakLog'], [11, 12, 9, 'oakLog'], [11, 12, 10, 'oakLog'],
    [14, 10, 6, 'cobble'], [14, 11, 6, 'cobble'], [14, 12, 6, 'cobble'], [14, 13, 6, 'cobble'],
  ];

  const cabinMeshes = [];
  const cabinBlocks = cabinBlueprint.map(([gx, gy, gz, kind], idx) => {
    const blockMat = mat[kind] || mat.planks;
    const mesh = new THREE.Mesh(unitBoxGeo, blockMat);
    const bx = cellToX(gx);
    const by = baseOffset + (gy + 0.5) * b;
    const bz = cellToZ(gz);
    mesh.position.set(bx, by, bz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const startBuilt = idx < 8;
    mesh.visible = startBuilt;
    mesh.scale.setScalar(startBuilt ? 1 : 0.001);
    mesh.userData = { cabinIdx: idx };
    diorama.add(mesh);
    cabinMeshes.push(mesh);

    const pColor =
      kind === 'oakLog'
        ? 0x5e3f27
        : kind === 'cobble'
        ? 0x87909c
        : kind === 'roofDark'
        ? 0x4a3322
        : kind === 'windowLit'
        ? 0xffbe5c
        : 0xc49660;
    const resType =
      kind === 'cobble' ? 'cobble' : kind === 'windowLit' ? 'glow' : 'wood';

    return {
      mesh,
      gx,
      gy,
      gz,
      x: bx,
      y: by,
      z: bz,
      kind,
      resType,
      particleColor: pColor,
      built: startBuilt,
      idx,
    };
  });
  const chimneyTopBlock = cabinBlocks[cabinBlocks.length - 1];

  // --- 4b. Standing Oak Signs (Trailers Vision CC-BY-4.0 + Dynamic Text + 1/100 Creepy Pool) ---
  const NORMAL_SIGN_TEXTS = [
    ["Hakob's", 'House'],
    ['SUPER', 'AWESOME', 'BASE'],
    ['yup this is', 'the building'],
    ['why is this', 'world so', 'small?'],
    ['NO GRIEFING', '(pls)'],
    ['free diamonds', 'in the cave', 'trust me'],
    ['do not', 'click me'],
    ['home sweet', 'chunk'],
    ['built in', 'survival'],
    ['dont drop', 'TNT here!!'],
    ['portal ->', 'watch ur', 'step'],
    ['nice view', 'from here'],
    ['keep out', 'creeper zone'],
    ['wood stock:', 'running low'],
  ];
  const CREEPY_SIGN_TEXTS = [
    ['LET ME', 'OUT.'],
    ['I CAN', 'SEE YOU.'],
    ['I KNOW', "YOU'RE", 'WATCHING.'],
    ['WHY DID', 'YOU PUT ME', 'HERE?'],
    ['STOP', 'CLICKING', 'ME.'],
    ['ARE YOU', 'STILL', 'THERE?'],
    ["I'M NOT", 'AN NPC.'],
  ];

  let sharedSignImg = null;
  const renderSignCanvas = (ctx, tex, signImg, lines, isCreepy) => {
    ctx.clearRect(0, 0, 512, 256);
    if (signImg) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(signImg, 2, 2, 24, 12, 0, 0, 512, 256);
    } else {
      ctx.fillStyle = '#b98d56';
      ctx.fillRect(0, 0, 512, 256);
      ctx.fillStyle = '#9e7442';
      ctx.fillRect(0, 80, 512, 6);
      ctx.fillRect(0, 168, 512, 6);
    }
    ctx.fillStyle = 'rgba(255, 242, 216, 0.16)';
    ctx.fillRect(0, 0, 512, 256);
    if (lines && lines.length > 0) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isCreepy ? '#5e0404' : '#120b05';
      const lineGap = lines.length >= 3 ? 70 : 84;
      const startY = 128 - ((lines.length - 1) * lineGap) / 2;
      lines.forEach((line, li) => {
        let fontSize = lines.length >= 3 ? 44 : 52;
        ctx.font = `${fontSize}px 'Monocraft', ui-monospace, monospace`;
        while (fontSize > 22 && ctx.measureText(line).width > 456) {
          fontSize -= 2;
          ctx.font = `${fontSize}px 'Monocraft', ui-monospace, monospace`;
        }
        ctx.fillText(line, 256, startY + li * lineGap);
      });
    }
    tex.needsUpdate = true;
  };

  const signSpecs = [
    { gx: 10, gz: 12, yaw: 0.12 },
    { gx: 14, gz: 12, yaw: -0.18 },
    { gx: 6, gz: 10, yaw: 0.28 },
    { gx: 16, gz: 6, yaw: -0.32 },
    { gx: 6, gz: 6, yaw: 0.35 },
  ];
  const signPostGeo = new THREE.BoxGeometry(0.13 * b, 0.62 * b, 0.13 * b);
  const signBoardGeo = new THREE.BoxGeometry(1.52 * b, 0.78 * b, 0.11 * b);
  const signMeshes = [];
  const signs = signSpecs.map((spec, idx) => {
    const group = new THREE.Group();
    const sx = cellToX(spec.gx);
    const sy = baseOffset + (heightMap[spec.gx][spec.gz] + 1) * b;
    const sz = cellToZ(spec.gz);
    group.position.set(sx, sy, sz);
    group.rotation.y = spec.yaw;
    group.visible = false;
    group.scale.setScalar(0.001);
    diorama.add(group);

    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.magFilter = THREE.LinearFilter;
    tex.minFilter = THREE.LinearFilter;
    tex.anisotropy = 4;
    renderSignCanvas(ctx, tex, sharedSignImg, [], false);

    const frontMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.9,
      metalness: 0.0,
    });
    const postMesh = new THREE.Mesh(signPostGeo, mat.signPostMat);
    postMesh.position.y = 0.31 * b;
    postMesh.castShadow = true;
    postMesh.receiveShadow = true;
    postMesh.userData = { signIdx: idx };

    const boardMesh = new THREE.Mesh(signBoardGeo, [
      mat.signBackMat,
      mat.signBackMat,
      mat.signBackMat,
      mat.signBackMat,
      frontMat,
      mat.signBackMat,
    ]);
    boardMesh.position.y = 0.98 * b;
    boardMesh.castShadow = true;
    boardMesh.receiveShadow = true;
    boardMesh.userData = { signIdx: idx };

    group.add(postMesh, boardMesh);
    signMeshes.push(postMesh, boardMesh);

    return {
      idx,
      gx: spec.gx,
      gz: spec.gz,
      x: sx,
      y: sy,
      z: sz,
      group,
      postMesh,
      boardMesh,
      ctx,
      tex,
      lines: [],
      isCreepy: false,
      placed: false,
    };
  });

  mat.signEntityPromise.then((img) => {
    if (!img) return;
    sharedSignImg = img;
    signs.forEach((s) => renderSignCanvas(s.ctx, s.tex, sharedSignImg, s.lines, s.isCreepy));
  });

  ensureSignFontLoaded().then((loaded) => {
    if (!loaded) return;
    signs.forEach((s) => renderSignCanvas(s.ctx, s.tex, sharedSignImg, s.lines, s.isCreepy));
  });

  const staticBlockedCells = new Set([
    '7,5',  // crafting table
    '12,11', // porch torch
    '5,4',  // cave mouth torch
    '9,11', '13,11', // porch corner posts
    '17,3', '20,3', '16,3', '21,3', // Nether portal obsidian pillars & trim
  ]);
  for (let gx = 8; gx <= 14; gx++) {
    for (let gz = 5; gz <= 10; gz++) {
      staticBlockedCells.add(`${gx},${gz}`);
    }
  }

  const isCellBlocked = (gx, gz) => {
    if (gx < 0 || gx >= GRID_X || gz < 0 || gz >= GRID_Z) return true;
    const key = `${gx},${gz}`;
    if (waterSet.has(key) || staticBlockedCells.has(key)) return true;
    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      if (tr.state === 'grown' && tr.gx === gx && tr.gz === gz) return true;
    }
    return false;
  };

  // --- 5. Pooled Voxel Break / Blast / Portal / Smoke Particles ---
  const PARTICLE_COUNT = 72;
  const particleGeo = new THREE.BoxGeometry(b * 0.24, b * 0.24, b * 0.24);
  const particleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.72,
    metalness: 0.08,
  });
  const particleMesh = new THREE.InstancedMesh(particleGeo, particleMat, PARTICLE_COUNT);
  particleMesh.frustumCulled = false;
  diorama.add(particleMesh);

  const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    active: false,
    x: 0,
    y: -10,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    grav: 9.5,
    rx: 0,
    ry: 0,
    vrx: 0,
    vry: 0,
    scale: 1,
    life: 0,
    maxLife: 0.6,
  }));
  const _pMat4 = new THREE.Matrix4();
  const _pQuat = new THREE.Quaternion();
  const _pEuler = new THREE.Euler();
  const _pVec = new THREE.Vector3();
  const _pScale = new THREE.Vector3();
  const _pColor = new THREE.Color();
  let nextParticleCursor = 0;

  _pScale.set(0, 0, 0);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    _pMat4.compose(_pVec.set(0, -10, 0), _pQuat, _pScale);
    particleMesh.setMatrixAt(i, _pMat4);
    particleMesh.setColorAt(i, _pColor.setHex(0xffffff));
  }
  particleMesh.instanceMatrix.needsUpdate = true;
  if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;

  const spawnParticles = (
    x,
    y,
    z,
    colorHex,
    count = 7,
    speed = 1.35,
    maxLife = 0.65,
    grav = 9.5
  ) => {
    for (let k = 0; k < count; k++) {
      const idx = nextParticleCursor;
      nextParticleCursor = (nextParticleCursor + 1) % PARTICLE_COUNT;
      const p = particles[idx];
      p.active = true;
      p.x = x + (Math.random() - 0.5) * b * 0.55;
      p.y = y + (Math.random() - 0.5) * b * 0.35;
      p.z = z + (Math.random() - 0.5) * b * 0.55;
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed;
      p.vx = Math.cos(ang) * spd;
      p.vy = grav < 0 ? 0.28 + Math.random() * 0.25 : (0.55 + Math.random() * 1.15) * speed;
      p.vz = Math.sin(ang) * spd;
      p.grav = grav;
      p.rx = Math.random() * Math.PI;
      p.ry = Math.random() * Math.PI;
      p.vrx = (Math.random() - 0.5) * (grav < 0 ? 2.5 : 14);
      p.vry = (Math.random() - 0.5) * (grav < 0 ? 2.5 : 14);
      p.scale = grav < 0 ? 0.95 + Math.random() * 0.65 : 0.75 + Math.random() * 0.7;
      p.life = 0;
      p.maxLife = maxLife * (0.75 + Math.random() * 0.45);
      _pColor.setHex(colorHex);
      particleMesh.setColorAt(idx, _pColor);
    }
    if (particleMesh.instanceColor) particleMesh.instanceColor.needsUpdate = true;
  };

  // --- 6. User's Custom Character Rig (1.85 blocks tall) ---
  const playerRig = new THREE.Group();
  root.add(playerRig);

  const px = (1.85 * b) / 32;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(8 * px, 12 * px, 4 * px), charMat.torso);
  const head = new THREE.Mesh(new THREE.BoxGeometry(8 * px, 8 * px, 8 * px), charMat.head);
  const leftArm = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), charMat.rightArmMat);
  const rightArm = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), charMat.leftArmMat);
  const leftLeg = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), charMat.rightLegMat);
  const rightLeg = new THREE.Mesh(new THREE.BoxGeometry(4 * px, 12 * px, 4 * px), charMat.leftLegMat);

  const playerParts = [torso, head, leftArm, rightArm, leftLeg, rightLeg];
  playerParts.forEach((m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    playerRig.add(m);
  });

  head.userData = { part: 'head' };
  torso.userData = { part: 'torso' };
  leftArm.userData = { part: 'leftArm' };
  rightArm.userData = { part: 'rightArm' };
  leftLeg.userData = { part: 'leftLeg' };
  rightLeg.userData = { part: 'rightLeg' };

  const hitProxy = new THREE.Mesh(
    new THREE.BoxGeometry(20 * px, 34 * px, 16 * px),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitProxy.position.set(0, 17 * px, 0);
  hitProxy.userData = { part: 'torso', isProxy: true };
  playerRig.add(hitProxy);
  const playerProxy = [hitProxy];

  // 3D pixel-extruded Diamond Axe & Pickaxe attached to anatomical right arm (leftArm mesh at -X)
  const axeGroup = buildPixelItem('diamond_axe.png', px, 2, 13);
  axeGroup.position.set(0, -5.2 * px, 1.8 * px);
  axeGroup.rotation.x = 0.45;
  leftArm.add(axeGroup);

  const pickaxeGroup = buildPixelItem('diamond_pickaxe.png', px, 2, 13);
  pickaxeGroup.position.set(0, -5.2 * px, 1.8 * px);
  pickaxeGroup.rotation.x = 0.45;
  pickaxeGroup.visible = false;
  leftArm.add(pickaxeGroup);

  // Held mini building block attached to anatomical right hand (leftArm mesh at -X)
  const heldBlock = new THREE.Mesh(
    new THREE.BoxGeometry(b * 0.4, b * 0.4, b * 0.4),
    mat.planks
  );
  heldBlock.position.set(0, -5.5 * px, 3.2 * px);
  heldBlock.visible = false;
  heldBlock.userData = { part: 'leftArm' };
  leftArm.add(heldBlock);

  // Held upright oak sign icon for sign-placing trips
  const signItemGroup = buildPixelItem('oak_sign_item.png', px, 8, 14, true);
  signItemGroup.position.set(0, -5.2 * px, 2.2 * px);
  signItemGroup.rotation.x = 0.25;
  signItemGroup.visible = false;
  leftArm.add(signItemGroup);

  // --- 7. Official Textured Primed TNT Pool ---
  const TNT_POOL_SIZE = 3;
  const tntPool = Array.from({ length: TNT_POOL_SIZE }, () => {
    const mesh = new THREE.Mesh(unitBoxGeo, mat.tnt);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.visible = false;
    diorama.add(mesh);

    const flash = new THREE.Mesh(
      new THREE.SphereGeometry(b * 1.5, 12, 10),
      new THREE.MeshBasicMaterial({
        color: 0xffe4b5,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );
    flash.visible = false;
    diorama.add(flash);

    return {
      mesh,
      flash,
      active: false,
      detonated: false,
      x: 0,
      y: 0,
      z: 0,
      vy: 0,
      floorY: 0,
      startTime: 0,
      flashUntil: 0,
    };
  });

  // --- 8. Unscaled 9-Node Verlet Articulated Ragdoll ---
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

  const makeLink = (a, bIdx) => ({
    a,
    b: bIdx,
    len: nodes[a].pos.distanceTo(nodes[bIdx].pos),
  });
  const constraints = [
    makeLink(0, 1), makeLink(2, 3), makeLink(0, 2), makeLink(1, 3),
    makeLink(0, 3), makeLink(1, 2), makeLink(2, 4), makeLink(3, 4),
    makeLink(2, 5), makeLink(3, 6), makeLink(0, 7), makeLink(1, 8),
  ];
  const minHeadHipDist = 17 * px;

  const _diff = new THREE.Vector3();
  const _mid = new THREE.Vector3();
  const _xAxis = new THREE.Vector3();
  const _yAxis = new THREE.Vector3();
  const _zAxis = new THREE.Vector3();
  const _hxAxis = new THREE.Vector3();
  const _hyAxis = new THREE.Vector3();
  const _hzAxis = new THREE.Vector3();
  const _basis = new THREE.Matrix4();
  const _up = new THREE.Vector3(0, 1, 0);
  const _limbDir = new THREE.Vector3();
  const _headEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const _headLookQuat = new THREE.Quaternion();
  const _targetNodes = restCoords.map(() => new THREE.Vector3());
  const _returnStart = restCoords.map(() => new THREE.Vector3());
  const _camLocal = new THREE.Vector3(0, 2.35, 7.6);

  const computeAgentNodes = (
    legSwing,
    rightArmSwing,
    leftArmSwing,
    walkY,
    crouch,
    swingAnim,
    out
  ) => {
    const legLen = 12 * px;
    const armLen = 12 * px;
    const hipZ = -2.0 * px * crouch;
    const hipY = 12 * px + walkY - 2.5 * px * crouch;
    const shZ = 4.2 * px * crouch;
    const shY = 24 * px + walkY - 4.2 * px * crouch;
    const headZ = shZ + 0.5 * px * crouch;
    const headY = shY + 8 * px;
    const swingArc = swingAnim > 0 ? Math.sin(Math.pow(1 - swingAnim, 0.72) * Math.PI) : 0;
    const toolArmTotal = leftArmSwing + swingArc * 1.55;

    out[0].set(-2 * px, hipY, hipZ);
    out[1].set(2 * px, hipY, hipZ);
    out[2].set(-4 * px, shY, shZ);
    out[3].set(4 * px, shY, shZ);
    out[4].set(0, headY, headZ);
    out[5].set(
      -6 * px + 2.2 * px * swingArc,
      shY - Math.cos(toolArmTotal) * armLen,
      shZ + Math.sin(toolArmTotal) * armLen
    );
    out[6].set(
      6 * px,
      shY - Math.cos(rightArmSwing) * armLen,
      shZ + Math.sin(rightArmSwing) * armLen
    );
    // Keep boots grounded on terrain surface during exaggerated forward crouch
    const footBaseY = 12 * px + walkY;
    const footZ = 0.5 * px * crouch;
    out[7].set(-2 * px, footBaseY - Math.cos(legSwing) * legLen, footZ + Math.sin(legSwing) * legLen);
    out[8].set(2 * px, footBaseY - Math.cos(-legSwing) * legLen, footZ + Math.sin(-legSwing) * legLen);
  };

  // --- 9. Multi-Resource Autonomous Survival AI (Human-Like Locomotion, Aim & Pacing) ---
  const DIRS_8 = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];

  const canStep = (fromGx, fromGz, toGx, toGz) => {
    if (isCellBlocked(toGx, toGz)) return false;
    return Math.abs(getCellTopGy(toGx, toGz) - getCellTopGy(fromGx, fromGz)) <= 1;
  };

  const canStepDiag = (fromGx, fromGz, toGx, toGz) => {
    if (!canStep(fromGx, fromGz, toGx, toGz)) return false;
    if (fromGx !== toGx && fromGz !== toGz) {
      const hMax = Math.max(getCellTopGy(fromGx, fromGz), getCellTopGy(toGx, toGz));
      if (isCellBlocked(toGx, fromGz) || isCellBlocked(fromGx, toGz)) return false;
      if (getCellTopGy(toGx, fromGz) > hMax || getCellTopGy(fromGx, toGz) > hMax) return false;
    }
    return true;
  };

  const hasFlatLineOfSight = (ax, az, bx, bz, targetH) => {
    const dist = Math.hypot(bx - ax, bz - az);
    const steps = Math.max(2, Math.ceil(dist / (0.28 * b)));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const sx = ax + (bx - ax) * t;
      const sz = az + (bz - az) * t;
      const gx = xToCell(sx);
      const gz = zToCell(sz);
      if (isCellBlocked(gx, gz) || getCellTopGy(gx, gz) !== targetH) return false;
    }
    return true;
  };

  const smoothPath = (rawCells, startX, startZ, jitterFinal = true) => {
    if (!rawCells) return null;
    if (rawCells.length === 0) return [];
    const pts = rawCells.map((c) => ({
      gx: c.gx,
      gz: c.gz,
      x: cellToX(c.gx),
      z: cellToZ(c.gz),
      h: getCellTopGy(c.gx, c.gz),
    }));
    if (jitterFinal) {
      const last = pts[pts.length - 1];
      const jx = last.x + (Math.random() - 0.5) * 0.28 * b;
      const jz = last.z + (Math.random() - 0.5) * 0.28 * b;
      const jgx = xToCell(jx);
      const jgz = zToCell(jz);
      if (!isCellBlocked(jgx, jgz) && getCellTopGy(jgx, jgz) === last.h) {
        last.x = jx;
        last.z = jz;
        last.gx = jgx;
        last.gz = jgz;
      }
    }
    const out = [];
    let curX = startX;
    let curZ = startZ;
    let curH = getCellTopGy(xToCell(startX), zToCell(startZ));
    let i = 0;
    while (i < pts.length) {
      if (pts[i].h !== curH) {
        out.push(pts[i]);
        curX = pts[i].x;
        curZ = pts[i].z;
        curH = pts[i].h;
        i += 1;
        continue;
      }
      let bestJ = i;
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[j].h !== curH) break;
        if (hasFlatLineOfSight(curX, curZ, pts[j].x, pts[j].z, curH)) {
          bestJ = j;
        }
      }
      out.push(pts[bestJ]);
      curX = pts[bestJ].x;
      curZ = pts[bestJ].z;
      curH = pts[bestJ].h;
      i = bestJ + 1;
    }
    return out;
  };

  const nearestWalkableCell = (startGx, startGz) => {
    if (!isCellBlocked(startGx, startGz)) return { gx: startGx, gz: startGz };
    const visited = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(false));
    const q = [{ gx: startGx, gz: startGz }];
    visited[startGx][startGz] = true;
    let headIdx = 0;
    while (headIdx < q.length) {
      const cur = q[headIdx++];
      for (let d = 0; d < 8; d++) {
        const nx = cur.gx + DIRS_8[d][0];
        const nz = cur.gz + DIRS_8[d][1];
        if (nx < 0 || nx >= GRID_X || nz < 0 || nz >= GRID_Z || visited[nx][nz]) continue;
        if (!isCellBlocked(nx, nz)) return { gx: nx, gz: nz };
        visited[nx][nz] = true;
        q.push({ gx: nx, gz: nz });
      }
    }
    return { gx: 11, gz: 12 };
  };

  const findPath = (startGx, startGz, goalFn) => {
    const start = nearestWalkableCell(startGx, startGz);
    if (goalFn(start.gx, start.gz)) return [];
    const visited = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(false));
    const parentX = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(-1));
    const parentZ = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(-1));
    const q = [start];
    visited[start.gx][start.gz] = true;
    let headIdx = 0;
    let found = null;

    while (headIdx < q.length) {
      const cur = q[headIdx++];
      for (let d = 0; d < 8; d++) {
        const nx = cur.gx + DIRS_8[d][0];
        const nz = cur.gz + DIRS_8[d][1];
        if (nx < 0 || nx >= GRID_X || nz < 0 || nz >= GRID_Z || visited[nx][nz]) continue;
        if (!canStepDiag(cur.gx, cur.gz, nx, nz)) continue;
        visited[nx][nz] = true;
        parentX[nx][nz] = cur.gx;
        parentZ[nx][nz] = cur.gz;
        if (goalFn(nx, nz)) {
          found = { gx: nx, gz: nz };
          break;
        }
        q.push({ gx: nx, gz: nz });
      }
      if (found) break;
    }

    if (!found) return null;
    const rev = [];
    let cx = found.gx;
    let cz = found.gz;
    while (!(cx === start.gx && cz === start.gz)) {
      rev.push({ gx: cx, gz: cz });
      const px0 = parentX[cx][cz];
      const pz0 = parentZ[cx][cz];
      cx = px0;
      cz = pz0;
    }
    rev.reverse();
    return rev;
  };

  const findPathToCell = (sgx, sgz, tgx, tgz, curX, curZ, jitterFinal = true) => {
    const raw = findPath(sgx, sgz, (gx, gz) => gx === tgx && gz === tgz);
    return smoothPath(raw, curX, curZ, jitterFinal);
  };

  const findPathToAdjacent = (sgx, sgz, tgx, tgz, curX, curZ) => {
    let raw = findPath(
      sgx,
      sgz,
      (gx, gz) => Math.abs(gx - tgx) + Math.abs(gz - tgz) === 1
    );
    if (raw === null) {
      raw = findPath(sgx, sgz, (gx, gz) => Math.hypot(gx - tgx, gz - tgz) <= 2.6);
    }
    return smoothPath(raw, curX, curZ, true);
  };

  const findFleePath = (sgx, sgz, dangerX, dangerZ, curX, curZ) => {
    const start = nearestWalkableCell(sgx, sgz);
    const visited = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(false));
    const parentX = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(-1));
    const parentZ = Array.from({ length: GRID_X }, () => Array(GRID_Z).fill(-1));
    const q = [start];
    visited[start.gx][start.gz] = true;
    let headIdx = 0;
    let best = start;
    let bestDist = Math.hypot(cellToX(start.gx) - dangerX, cellToZ(start.gz) - dangerZ);

    while (headIdx < q.length) {
      const cur = q[headIdx++];
      for (let d = 0; d < 8; d++) {
        const nx = cur.gx + DIRS_8[d][0];
        const nz = cur.gz + DIRS_8[d][1];
        if (nx < 0 || nx >= GRID_X || nz < 0 || nz >= GRID_Z || visited[nx][nz]) continue;
        if (!canStepDiag(cur.gx, cur.gz, nx, nz)) continue;
        visited[nx][nz] = true;
        parentX[nx][nz] = cur.gx;
        parentZ[nx][nz] = cur.gz;
        const dist = Math.hypot(cellToX(nx) - dangerX, cellToZ(nz) - dangerZ);
        if (dist > bestDist) {
          bestDist = dist;
          best = { gx: nx, gz: nz };
        }
        q.push({ gx: nx, gz: nz });
      }
    }

    const rev = [];
    let cx = best.gx;
    let cz = best.gz;
    while (!(cx === start.gx && cz === start.gz)) {
      rev.push({ gx: cx, gz: cz });
      const px0 = parentX[cx][cz];
      const pz0 = parentZ[cx][cz];
      cx = px0;
      cz = pz0;
    }
    rev.reverse();
    return smoothPath(rev, curX, curZ, true);
  };

  const patrolSpots = [
    [11, 12],
    [6, 11],
    [5, 6],
    [7, 6],
    [18, 6],
    [17, 10],
    [14, 12],
  ];

  const lookLandmarks = [
    [cellToX(11), baseOffset + 7.5 * b, cellToZ(8)],   // Lodge facade
    [cellToX(2), baseOffset + 5.0 * b, cellToZ(7)],    // Waterfall
    [cellToX(18.5), baseOffset + 6.5 * b, cellToZ(3)], // Nether portal
    [cellToX(4), baseOffset + 5.5 * b, cellToZ(5)],    // Cave mouth
    [cellToX(7), baseOffset + 4.5 * b, cellToZ(5)],    // Crafting table
  ];

  const ai = {
    mode: 'to_tree',
    x: cellToX(11),
    y: getSurfaceY(cellToX(11), cellToZ(12)),
    z: cellToZ(12),
    vx: 0,
    vz: 0,
    vy: 0,
    yaw: 0.35,
    headYaw: 0,
    headPitch: 0,
    crouch: 0,
    crouchTarget: 0,
    swingAnim: 0,
    actionCd: 0.25,
    placeDur: 0.18,
    pauseTimer: 0,
    burstCount: 0,
    sprintJumpCd: 1.0,
    glanceTimer: 0.8,
    glanceYaw: 0,
    glancePitch: 0,
    lookLandmarkIdx: 0,
    strafeDir: 1,
    strafeTimer: 0,
    needsCraft: false,
    netherDur: 2.3,
    greetCd: 8.5,
    greetHops: 0,
    greetSwung: false,
    signCd: 11,
    signIdx: 0,
    signTyped: false,
    signPendingCreepy: false,
    signChops: 0,
    lastNormalSignIdx: -1,
    pillarPlacedMidJump: false,
    griefPos: null,
    treeIdx: 5,
    buildIdx: 8,
    woodStock: 0,
    cobbleStock: 0,
    glowStock: 0,
    cabinCompleted: false,
    patrolIdx: 0,
    griefTargetIdx: -1,
    path: null,
    pathIdx: 0,
    stepStuckTimer: 0,
    smokeTimer: 0,
    timer: 0,
    lastTime: 0,
    walkCycle: 0,
    chopPulse: 0,
  };

  const rag = {
    active: false,
    phase: 'idle',
    startTime: 0,
    lastTime: 0,
  };

  const syncMeshesFromNodes = () => {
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

    head.position.set(
      (shMidX + nodes[4].pos.x) * 0.5,
      (shMidY + nodes[4].pos.y) * 0.5,
      (shMidZ + nodes[4].pos.z) * 0.5
    );
    _hyAxis.set(nodes[4].pos.x - shMidX, nodes[4].pos.y - shMidY, nodes[4].pos.z - shMidZ).normalize();
    _hzAxis.crossVectors(_xAxis, _hyAxis).normalize();
    _hxAxis.crossVectors(_hyAxis, _hzAxis).normalize();
    _basis.makeBasis(_hxAxis, _hyAxis, _hzAxis);
    head.quaternion.setFromRotationMatrix(_basis);
    if (!rag.active) {
      _headLookQuat.setFromEuler(_headEuler.set(ai.headPitch, ai.headYaw, 0, 'YXZ'));
      head.quaternion.multiply(_headLookQuat);
    }

    const placeLimb = (mesh, aIdx, bIdx, xShift = 0) => {
      const a = nodes[aIdx].pos;
      const bPt = nodes[bIdx].pos;
      mesh.position.addVectors(a, bPt).multiplyScalar(0.5);
      if (xShift !== 0) mesh.position.addScaledVector(_xAxis, xShift);
      _limbDir.subVectors(a, bPt).normalize();
      mesh.quaternion.setFromUnitVectors(_up, _limbDir);
    };
    placeLimb(leftArm, 2, 5, -2 * px);
    placeLimb(rightArm, 3, 6, 2 * px);
    placeLimb(leftLeg, 0, 7, 0);
    placeLimb(rightLeg, 1, 8, 0);
  };

  root.rotation.y = -0.40;

  const kickRagdollFromImpulses = (now, kickFn) => {
    rag.active = true;
    rag.phase = 'physics';
    rag.startTime = now;
    rag.lastTime = now;
    ai.vx = 0;
    ai.vz = 0;
    ai.crouch = 0;
    ai.crouchTarget = 0;
    ai.swingAnim = 0;
    kickFn();
  };

  const randJit = (amp = 0.008) => (Math.random() - 0.5) * amp;
  const kickNode = (idx, vx, vy, vz) => {
    nodes[idx].prev.x = nodes[idx].pos.x - (vx + randJit());
    nodes[idx].prev.y = nodes[idx].pos.y - (vy + randJit(0.005));
    nodes[idx].prev.z = nodes[idx].pos.z - (vz + randJit());
  };

  const countUnbuilt = () => {
    let n = 0;
    for (let i = 0; i < cabinBlocks.length; i++) {
      if (!cabinBlocks[i].built) n++;
    }
    return n;
  };

  const countUnbuiltByRes = (resType) => {
    let n = 0;
    for (let i = 0; i < cabinBlocks.length; i++) {
      if (!cabinBlocks[i].built && cabinBlocks[i].resType === resType) n++;
    }
    return n;
  };

  const hasStockForSlot = (slot) => {
    if (slot.resType === 'cobble') return ai.cobbleStock > 0;
    if (slot.resType === 'glow') return ai.glowStock > 0;
    return ai.woodStock > 0;
  };

  const findNextUnbuiltIdx = () => {
    if (ai.griefTargetIdx >= 0 && !cabinBlocks[ai.griefTargetIdx].built) {
      return ai.griefTargetIdx;
    }
    ai.griefTargetIdx = -1;
    for (let i = 0; i < cabinBlocks.length; i++) {
      if (!cabinBlocks[i].built) return i;
    }
    return -1;
  };

  const findNearestGrownTreeIdx = () => {
    let bestIdx = -1;
    let bestD = Infinity;
    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      if (tr.state !== 'grown') continue;
      const d = Math.hypot(tr.x - ai.x, tr.z - ai.z);
      if (d < bestD) {
        bestD = d;
        bestIdx = i;
      }
    }
    return bestIdx;
  };

  const countGrownTrees = () => {
    let n = 0;
    for (let i = 0; i < trees.length; i++) {
      if (trees[i].state === 'grown') n++;
    }
    return n;
  };

  const tryStartSignAction = () => {
    if (ai.signCd > 0) return false;
    const placedSigns = signs.filter((s) => s.placed);
    const unplacedSigns = signs.filter((s) => !s.placed);
    if (
      placedSigns.length > 0 &&
      (unplacedSigns.length === 0 || placedSigns.length >= 3 || (placedSigns.length >= 2 && Math.random() < 0.45))
    ) {
      const target = placedSigns[Math.floor(Math.random() * placedSigns.length)];
      ai.signIdx = target.idx;
      ai.mode = 'to_sign_break';
      ai.path = null;
      ai.timer = 0;
      ai.crouchTarget = 0;
      return true;
    }
    if (unplacedSigns.length > 0) {
      const target = !signs[0].placed
        ? signs[0]
        : unplacedSigns[Math.floor(Math.random() * unplacedSigns.length)];
      ai.signIdx = target.idx;
      ai.mode = 'to_sign_place';
      ai.path = null;
      ai.timer = 0;
      ai.crouchTarget = 0;
      return true;
    }
    return false;
  };

  const isStandingOnPillar = () =>
    pillar.count > 0 && xToCell(ai.x) === pillar.gx && zToCell(ai.z) === pillar.gz;

  const pickPillarSpotFor = (slot) => {
    let best = PILLAR_SPOTS[0];
    let bestD = Infinity;
    for (let i = 0; i < PILLAR_SPOTS.length; i++) {
      const [sx, sz] = PILLAR_SPOTS[i];
      if (isCellBlocked(sx, sz)) continue;
      const d = Math.hypot(sx - slot.gx, sz - slot.gz);
      if (d < bestD) {
        bestD = d;
        best = PILLAR_SPOTS[i];
      }
    }
    return best;
  };

  const collapsePillar = () => {
    if (pillar.count <= 0) return;
    const px0 = cellToX(pillar.gx);
    const pz0 = cellToZ(pillar.gz);
    for (let i = 0; i < pillar.count; i++) {
      const m = pillar.meshes[i];
      if (m) m.visible = false;
      spawnParticles(px0, baseOffset + (pillar.baseGy + i + 0.5) * b, pz0, 0xc49660, 4, 1.35, 0.55);
    }
    pillar.count = 0;
    pillar.targetCount = 0;
  };

  const routeNextBuildStep = () => {
    ai.crouchTarget = 0;
    ai.pauseTimer = 0;
    const nextIdx = findNextUnbuiltIdx();
    const slot = nextIdx >= 0 ? cabinBlocks[nextIdx] : null;
    const canBuildSlot = Boolean(slot && !ai.needsCraft && hasStockForSlot(slot));

    if (pillar.count > 0) {
      if (
        isStandingOnPillar() &&
        canBuildSlot &&
        Math.hypot(pillar.gx - slot.gx, pillar.gz - slot.gz) <= 5.2 &&
        slot.gy > pillar.baseGy + MAX_VERT_REACH
      ) {
        ai.buildIdx = nextIdx;
        heldBlock.material = slot.mesh.material;
        const curStandGy = pillar.baseGy + pillar.count;
        if (slot.gy > curStandGy + MAX_VERT_REACH) {
          pillar.targetCount = Math.min(
            MAX_PILLAR_HEIGHT,
            slot.gy - (pillar.baseGy + MAX_VERT_REACH)
          );
          ai.mode = 'pillar_up';
          ai.timer = 0;
          ai.pillarPlacedMidJump = false;
        } else {
          ai.mode = 'building';
          ai.timer = 0;
          ai.placeDur = 0.15 + Math.random() * 0.11;
          ai.burstCount = 0;
          ai.crouchTarget = 1;
          ai.swingAnim = 1;
          slot.mesh.visible = true;
          slot.mesh.scale.setScalar(0.01);
          slot.built = true;
          if (ai.griefTargetIdx === nextIdx) ai.griefTargetIdx = -1;
        }
        return;
      }
      if (isStandingOnPillar()) {
        ai.mode = 'pillar_down';
        ai.path = null;
        ai.timer = 0;
        ai.chopPulse = 0;
        ai.actionCd = 0.24;
      } else {
        ai.mode = 'to_pillar_cleanup';
        ai.path = null;
        ai.timer = 0;
      }
      return;
    }

    if (ai.needsCraft) {
      ai.mode = 'to_craft';
      ai.path = null;
      ai.timer = 0;
      return;
    }
    if (nextIdx < 0) {
      ai.cabinCompleted = true;
      ai.mode = 'admire';
      ai.path = null;
      ai.timer = 0;
      ai.vy = 2.25;
      return;
    }
    ai.buildIdx = nextIdx;
    ai.path = null;
    ai.timer = 0;
    ai.placeDur = 0.15 + Math.random() * 0.11;
    ai.burstCount = 0;
    if (!hasStockForSlot(slot)) {
      if (slot.resType === 'cobble') {
        ai.mode = 'to_cave';
        return;
      }
      if (slot.resType === 'glow') {
        ai.mode = 'to_portal';
        return;
      }
      const grownIdx = findNearestGrownTreeIdx();
      if (grownIdx >= 0) {
        ai.treeIdx = grownIdx;
        ai.mode = 'to_tree';
        return;
      }
      ai.woodStock = 6; // fallback if all saplings regrowing
    }
    if (slot.gy > 4 + MAX_VERT_REACH) {
      const [pgx, pgz] = pickPillarSpotFor(slot);
      pillar.gx = pgx;
      pillar.gz = pgz;
      pillar.baseGy = heightMap[pgx][pgz] + 1;
      pillar.targetCount = Math.min(
        MAX_PILLAR_HEIGHT,
        Math.max(1, slot.gy - (pillar.baseGy + MAX_VERT_REACH))
      );
      heldBlock.material = mat.planks;
      ai.mode = 'to_pillar';
      return;
    }
    heldBlock.material = slot.mesh.material;
    ai.mode = 'to_build';
  };

  const destroyTreeAt = (tr, idleTime, particleScale = 1) => {
    tr.logs.forEach((l) => {
      l.visible = false;
      spawnParticles(tr.x, tr.y + l.position.y, tr.z, 0x5e3f27, 3, 1.3 * particleScale, 0.55);
    });
    tr.leavesGroup.visible = false;
    spawnParticles(
      tr.x,
      tr.y + tr.logs.length * b,
      tr.z,
      0x387c33,
      Math.round(11 * particleScale),
      1.6 * particleScale,
      0.7
    );
    tr.sapling.visible = true;
    tr.state = 'sapling';
    tr.chopCount = tr.logs.length;
    tr.regrowAt = idleTime + 15;
  };

  let orbitYaw = 0;
  let orbitVel = 0;
  let isOrbitDragging = false;

  return {
    root,
    playerRig,
    playerParts,
    playerProxy,
    cabinMeshes,
    signMeshes,
    terrainMeshes,
    setOrbitDragging: (dragging) => {
      isOrbitDragging = dragging;
      if (dragging) orbitVel = 0;
    },
    orbitBy: (dx) => {
      const delta = dx * 0.0085;
      orbitYaw += delta;
      orbitVel = orbitVel * 0.35 + delta * 0.65;
    },
    resetOrbit: () => {
      orbitYaw = 0;
      orbitVel = 0;
      isOrbitDragging = false;
    },
    getFocusWorldPos: (out) => {
      root.getWorldPosition(_pVec);
      torso.getWorldPosition(out);
      out.lerp(_pVec, 0.72);
      return out;
    },
    triggerRagdoll: (now, part = 'torso', localX = 0) => {
      if (!playerRig.visible) return;
      kickRagdollFromImpulses(now, () => {
        const sideKick = (localX >= 0 ? -1 : 1) * (0.014 + Math.random() * 0.01);
        nodes.forEach((_, idx) => kickNode(idx, sideKick * 0.35, 0.012, -0.014));
        if (part === 'head') {
          kickNode(4, sideKick * 1.5, 0.032, -0.068);
          kickNode(2, sideKick * 0.75, 0.02, -0.042);
          kickNode(3, sideKick * 0.75, 0.02, -0.042);
        } else if (part === 'leftArm') {
          kickNode(5, -0.055, 0.034, -0.062);
          kickNode(2, -0.036, 0.022, -0.045);
        } else if (part === 'rightArm') {
          kickNode(6, 0.055, 0.034, -0.062);
          kickNode(3, 0.036, 0.022, -0.045);
        } else if (part === 'leftLeg') {
          kickNode(7, -0.044, 0.048, -0.072);
          kickNode(0, -0.02, 0.022, -0.038);
        } else if (part === 'rightLeg') {
          kickNode(8, 0.044, 0.048, -0.072);
          kickNode(1, 0.02, 0.022, -0.038);
        } else {
          kickNode(0, sideKick, 0.026, -0.052);
          kickNode(1, sideKick, 0.026, -0.052);
          kickNode(2, sideKick, 0.03, -0.056);
          kickNode(3, sideKick, 0.03, -0.056);
        }
      });
    },
    breakCabinBlock: (mesh, now) => {
      const idx = mesh.userData?.cabinIdx;
      if (idx === undefined) return;
      const slot = cabinBlocks[idx];
      if (!slot || !slot.built) return;
      slot.built = false;
      slot.mesh.visible = false;
      slot.mesh.scale.setScalar(0.001);
      spawnParticles(slot.x, slot.y, slot.z, slot.particleColor, 10, 1.4, 0.7);
      ai.griefTargetIdx = idx;
      ai.griefPos = { x: slot.x, y: slot.y, z: slot.z };
      ai.cabinCompleted = false;
      if (!rag.active && ai.mode !== 'flee_tnt' && playerRig.visible) {
        ai.mode = 'react_grief';
        ai.path = null;
        ai.timer = 0;
        ai.vy = Math.max(ai.vy, 1.3);
      }
    },
    breakSign: (mesh, now) => {
      const idx = mesh.userData?.signIdx;
      if (idx === undefined) return;
      const s = signs[idx];
      if (!s || !s.placed) return;
      s.placed = false;
      s.group.visible = false;
      s.group.scale.setScalar(0.001);
      spawnParticles(s.x, s.y + 0.8 * b, s.z, 0xb98d56, 8, 1.35, 0.65);
      ai.griefTargetIdx = -1;
      ai.griefPos = { x: s.x, y: s.y + 0.8 * b, z: s.z };
      if (!rag.active && ai.mode !== 'flee_tnt' && playerRig.visible) {
        ai.mode = 'react_grief';
        ai.path = null;
        ai.timer = 0;
        ai.vy = Math.max(ai.vy, 1.3);
      }
    },
    dropTNT: (localPoint, now) => {
      const tnt = tntPool.find((t) => !t.active) || tntPool[0];
      const gx = xToCell(localPoint.x);
      const gz = zToCell(localPoint.z);
      const sx = cellToX(gx);
      const sz = cellToZ(gz);
      const floorY = getSurfaceY(sx, sz) + b * 0.5;
      tnt.active = true;
      tnt.detonated = false;
      tnt.x = sx;
      tnt.z = sz;
      tnt.floorY = floorY;
      tnt.y = floorY + 1.15;
      tnt.vy = 0;
      tnt.startTime = now;
      tnt.flashUntil = 0;
      tnt.mesh.material = mat.tnt;
      tnt.mesh.position.set(sx, tnt.y, sz);
      tnt.mesh.scale.setScalar(1);
      tnt.mesh.visible = true;
      tnt.flash.visible = false;
    },
    setPose: (phase, idleTime, _settle, camWorldPos) => {
      const aiDt = Math.min(0.05, Math.max(0.001, idleTime - ai.lastTime));
      ai.lastTime = idleTime;

      if (!isOrbitDragging && Math.abs(orbitVel) > 0.0001) {
        orbitYaw += orbitVel * Math.min(2.5, aiDt * 60);
        orbitVel *= Math.exp(-7.5 * aiDt);
      } else if (!isOrbitDragging) {
        orbitVel = 0;
      }
      root.rotation.y = -0.40 + phase * 0.2 + orbitYaw;
      if (camWorldPos) {
        root.updateMatrixWorld();
        root.worldToLocal(_camLocal.copy(camWorldPos));
      }

      torchLight.intensity = 0.4 + Math.sin(idleTime * 11) * 0.04 + Math.cos(idleTime * 17) * 0.03;
      portalLight.intensity = 0.42 + Math.sin(idleTime * 5.2) * 0.08;
      if (mat.portalTex) mat.portalTex.offset.y = (idleTime * 0.65) % 1;

      // Gentle rising chimney smoke once chimney is built
      if (chimneyTopBlock && chimneyTopBlock.built) {
        ai.smokeTimer += aiDt;
        if (ai.smokeTimer >= 0.42) {
          ai.smokeTimer = 0;
          spawnParticles(
            chimneyTopBlock.x,
            chimneyTopBlock.y + b * 0.55,
            chimneyTopBlock.z,
            0xd0d6de,
            1,
            0.12,
            1.4,
            -0.35
          );
        }
      }

      // Sapling -> Tree regrowth when Steve isn't standing on that cell
      const pgxNow = xToCell(ai.x);
      const pgzNow = zToCell(ai.z);
      for (let i = 0; i < trees.length; i++) {
        const tr = trees[i];
        if (tr.state === 'sapling' && idleTime >= tr.regrowAt && !(tr.gx === pgxNow && tr.gz === pgzNow)) {
          tr.state = 'grown';
          tr.chopCount = 0;
          tr.sapling.visible = false;
          tr.logs.forEach((l) => {
            l.visible = true;
          });
          tr.leavesGroup.visible = true;
          spawnParticles(tr.x, tr.y + b * 1.5, tr.z, 0x387c33, 6, 0.9, 0.45);
        }
      }

      // Update Primed TNT fuses & detonations
      let closestTnt = null;
      let closestTntDist = Infinity;
      for (let i = 0; i < tntPool.length; i++) {
        const t = tntPool[i];
        if (!t.active) continue;

        if (!t.detonated) {
          t.vy -= 11.5 * aiDt;
          t.y += t.vy * aiDt;
          if (t.y <= t.floorY) {
            t.y = t.floorY;
            if (Math.abs(t.vy) > 0.6) t.vy = -t.vy * 0.35;
            else t.vy = 0;
          }

          const fuseElapsed = idleTime - t.startTime;
          const fuseDur = 1.35;
          const flashFreq = 6 + (fuseElapsed / fuseDur) * 18;
          const isWhiteFlash = Math.sin(fuseElapsed * flashFreq * Math.PI) > 0;
          t.mesh.material = isWhiteFlash ? mat.tntFlash : mat.tnt;

          const swell = fuseElapsed > 0.9 ? 1 + ((fuseElapsed - 0.9) / 0.45) * 0.22 : 1;
          t.mesh.scale.setScalar(swell);
          t.mesh.position.set(t.x, t.y, t.z);

          if (Math.random() < aiDt * 18) {
            spawnParticles(t.x, t.y + b * 0.55, t.z, 0xffb347, 1, 0.7, 0.35);
          }

          const dToPlayer = Math.hypot(t.x - ai.x, t.z - ai.z);
          if (playerRig.visible && dToPlayer < closestTntDist) {
            closestTntDist = dToPlayer;
            closestTnt = t;
          }

          if (fuseElapsed >= fuseDur) {
            t.detonated = true;
            t.flashUntil = idleTime + 0.34;
            t.mesh.visible = false;
            t.flash.position.set(t.x, t.y, t.z);
            t.flash.scale.setScalar(0.35);
            t.flash.material.opacity = 0.85;
            t.flash.visible = true;

            spawnParticles(t.x, t.y + 0.05, t.z, 0xd8432e, 10, 2.2, 0.75);
            spawnParticles(t.x, t.y + 0.08, t.z, 0xf2f2f2, 12, 1.9, 0.85);

            // Destroy nearby grown trees within blast radius
            for (let ti = 0; ti < trees.length; ti++) {
              const tr = trees[ti];
              if (tr.state === 'grown' && Math.hypot(tr.x - t.x, tr.z - t.z) < 0.65) {
                destroyTreeAt(tr, idleTime, 1.1);
              }
            }

            // Break nearby built cabin blocks within blast radius
            for (let k = 0; k < cabinBlocks.length; k++) {
              const cb = cabinBlocks[k];
              if (cb.built && Math.hypot(cb.x - t.x, cb.z - t.z) < 0.58) {
                cb.built = false;
                cb.mesh.visible = false;
                cb.mesh.scale.setScalar(0.001);
                spawnParticles(cb.x, cb.y, cb.z, cb.particleColor, 4, 1.6, 0.65);
                ai.cabinCompleted = false;
                if (ai.griefTargetIdx < 0) {
                  ai.griefTargetIdx = k;
                  ai.griefPos = { x: cb.x, y: cb.y, z: cb.z };
                }
              }
            }

            // Break nearby standing signs within blast radius
            for (let si = 0; si < signs.length; si++) {
              const s = signs[si];
              if (s.placed && Math.hypot(s.x - t.x, s.z - t.z) < 0.62) {
                s.placed = false;
                s.group.visible = false;
                s.group.scale.setScalar(0.001);
                spawnParticles(s.x, s.y + 0.8 * b, s.z, 0xb98d56, 7, 1.5, 0.65);
              }
            }

            if (pillar.count > 0 && Math.hypot(cellToX(pillar.gx) - t.x, cellToZ(pillar.gz) - t.z) < 0.65) {
              collapsePillar();
            }

            if (playerRig.visible && dToPlayer < 1.35) {
              const bx = ai.x - t.x;
              const bz = ai.z - t.z;
              const bLen = Math.hypot(bx, bz) || 0.001;
              const falloff = Math.max(0.35, 1 - dToPlayer / 1.45);
              const cosY = Math.cos(-ai.yaw);
              const sinY = Math.sin(-ai.yaw);
              const ldx = (bx / bLen) * cosY + (bz / bLen) * sinY;
              const ldz = -(bx / bLen) * sinY + (bz / bLen) * cosY;
              kickRagdollFromImpulses(idleTime, () => {
                nodes.forEach((_, idx) => {
                  const headBoost = idx === 4 ? 1.35 : idx >= 5 ? 1.2 : 1.0;
                  kickNode(
                    idx,
                    ldx * 0.068 * falloff * headBoost,
                    (0.055 + (idx === 4 ? 0.025 : 0)) * falloff,
                    ldz * 0.068 * falloff * headBoost
                  );
                });
              });
            }
          }
        } else {
          const rem = t.flashUntil - idleTime;
          if (rem <= 0) {
            t.active = false;
            t.flash.visible = false;
          } else {
            const pFlash = 1 - rem / 0.34;
            t.flash.scale.setScalar(0.35 + pFlash * 1.45);
            t.flash.material.opacity = (1 - pFlash) * 0.75;
          }
        }
      }

      // Update pooled particles
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        if (!p.active) continue;
        p.life += aiDt;
        if (p.life >= p.maxLife) {
          p.active = false;
          _pScale.set(0, 0, 0);
          _pMat4.compose(_pVec.set(0, -10, 0), _pQuat, _pScale);
          particleMesh.setMatrixAt(i, _pMat4);
          continue;
        }
        p.vy -= p.grav * aiDt;
        p.x += p.vx * aiDt;
        p.y += p.vy * aiDt;
        p.z += p.vz * aiDt;
        p.rx += p.vrx * aiDt;
        p.ry += p.vry * aiDt;
        if (p.grav > 0) {
          const groundY = getSurfaceY(p.x, p.z) + b * 0.1;
          if (p.y < groundY) {
            p.y = groundY;
            p.vy = -p.vy * 0.35;
            p.vx *= 0.72;
            p.vz *= 0.72;
          }
        }
        const s = p.scale * (1 - Math.pow(p.life / p.maxLife, 1.8));
        _pVec.set(p.x, p.y, p.z);
        _pQuat.setFromEuler(_pEuler.set(p.rx, p.ry, 0));
        _pScale.set(s, s, s);
        _pMat4.compose(_pVec, _pQuat, _pScale);
        particleMesh.setMatrixAt(i, _pMat4);
      }
      particleMesh.instanceMatrix.needsUpdate = true;

      let legSwing = 0;
      let rightArmSwing = 0;
      let leftArmSwing = 0;
      let walkY = 0;

      // Run autonomous human-paced Steve AI when not ragdolling
      if (!rag.active) {
        ai.swingAnim = Math.max(0, ai.swingAnim - aiDt / 0.19);
        ai.sprintJumpCd = Math.max(0, ai.sprintJumpCd - aiDt);
        if (playerRig.visible) {
          ai.greetCd = Math.max(0, ai.greetCd - aiDt);
          ai.signCd = Math.max(0, ai.signCd - aiDt);
        }
        ai.glanceTimer -= aiDt;
        if (ai.glanceTimer <= 0) {
          ai.glanceTimer = 0.65 + Math.random() * 1.15;
          ai.glanceYaw = (Math.random() - 0.5) * 0.68;
          ai.glancePitch = -0.18 + Math.random() * 0.30;
          ai.lookLandmarkIdx = Math.floor(Math.random() * (lookLandmarks.length + 1));
        }

        const wrapAngle = (a) => {
          while (a > Math.PI) a -= Math.PI * 2;
          while (a < -Math.PI) a += Math.PI * 2;
          return a;
        };

        const steerYaw = (targetYaw, rate = 8.5) => {
          const diff = wrapAngle(targetYaw - ai.yaw);
          ai.yaw += diff * Math.min(1, aiDt * rate);
        };

        const aimHeadAt = (tx, ty, tz, bodyFollowMode = 'deadzone', useGlance = false) => {
          const baseYaw = Math.atan2(tx - ai.x, tz - ai.z);
          const desiredYaw = baseYaw + (useGlance ? ai.glanceYaw : 0);
          if (bodyFollowMode === 'move') {
            if (Math.hypot(ai.vx, ai.vz) > 0.08) {
              steerYaw(Math.atan2(ai.vx, ai.vz), 8.5);
            }
          } else if (bodyFollowMode === 'face') {
            steerYaw(desiredYaw, 7.5);
          } else {
            const relBody = wrapAngle(desiredYaw - ai.yaw);
            if (Math.abs(relBody) > 0.45) {
              steerYaw(desiredYaw - Math.sign(relBody) * 0.45, 6);
            }
          }
          const relYaw = wrapAngle(desiredYaw - ai.yaw);
          const clampedYaw = Math.max(-0.85, Math.min(0.85, relYaw));
          const distXZ = Math.hypot(tx - ai.x, tz - ai.z) || 0.001;
          const desiredPitch = Math.max(
            -0.58,
            Math.min(0.52, -(ty - (ai.y + 28 * px)) / distXZ + (useGlance ? ai.glancePitch : 0))
          );
          ai.headYaw += (clampedYaw - ai.headYaw) * Math.min(1, aiDt * 14);
          ai.headPitch += (desiredPitch - ai.headPitch) * Math.min(1, aiDt * 14);
        };

        const minChunkX = cellToX(0) - 0.25 * b;
        const maxChunkX = cellToX(GRID_X - 1) + 0.25 * b;
        const minChunkZ = cellToZ(0) - 0.25 * b;
        const maxChunkZ = cellToZ(GRID_Z - 1) + 0.25 * b;

        const tryMoveHorizontal = (dx, dz) => {
          const curGxNow = xToCell(ai.x);
          const curGzNow = zToCell(ai.z);
          const curHNow = getCellTopGy(curGxNow, curGzNow);
          const canStepHoriz = (fromH, toH) =>
            ai.mode === 'flee_tnt' ? toH <= fromH + 1 : Math.abs(toH - fromH) <= 1;
          if (dx !== 0) {
            const nx = Math.max(minChunkX, Math.min(maxChunkX, ai.x + dx));
            const nxGx = xToCell(nx);
            if (!isCellBlocked(nxGx, curGzNow) && canStepHoriz(curHNow, getCellTopGy(nxGx, curGzNow))) {
              ai.x = nx;
            } else {
              ai.vx = 0;
            }
          }
          const updatedGx = xToCell(ai.x);
          const updatedH = getCellTopGy(updatedGx, curGzNow);
          if (dz !== 0) {
            const nz = Math.max(minChunkZ, Math.min(maxChunkZ, ai.z + dz));
            const nzGz = zToCell(nz);
            if (!isCellBlocked(updatedGx, nzGz) && canStepHoriz(updatedH, getCellTopGy(updatedGx, nzGz))) {
              ai.z = nz;
            } else {
              ai.vz = 0;
            }
          }
        };

        let didMovePath = false;

        const followPath = (baseSpeed = 1.05, allowSprintJump = true) => {
          if (!ai.path) return 'no_path';
          while (ai.pathIdx < ai.path.length) {
            const wp = ai.path[ai.pathIdx];
            const dist = Math.hypot(wp.x - ai.x, wp.z - ai.z);
            const isLast = ai.pathIdx >= ai.path.length - 1;
            if (!isLast) {
              const nextWp = ai.path[ai.pathIdx + 1];
              if (
                dist < 0.04 ||
                (dist < 0.44 * b && getCellTopGy(nextWp.gx, nextWp.gz) === getCellTopGy(wp.gx, wp.gz))
              ) {
                ai.pathIdx += 1;
                ai.stepStuckTimer = 0;
                continue;
              }
            } else if (dist < 0.08 * b) {
              ai.pathIdx += 1;
              ai.stepStuckTimer = 0;
              break;
            }
            if (isCellBlocked(wp.gx, wp.gz)) {
              ai.path = null;
              return 'blocked';
            }
            ai.stepStuckTimer += aiDt;
            if (ai.stepStuckTimer > 2.2) {
              ai.path = null;
              ai.stepStuckTimer = 0;
              return 'blocked';
            }

            const dx = wp.x - ai.x;
            const dz = wp.z - ai.z;
            const dLen = Math.hypot(dx, dz) || 0.001;
            const dirX = dx / dLen;
            const dirZ = dz / dLen;

            // Ease out smoothly on final approach
            let targetSpeed = baseSpeed;
            if (isLast && dLen < 0.55 * b) {
              targetSpeed = baseSpeed * Math.max(0.35, dLen / (0.55 * b));
            }

            const onGround = ai.vy === 0 && Math.abs(ai.y - getSurfaceY(ai.x, ai.z)) < 0.015;
            const curCellH = getCellTopGy(xToCell(ai.x), zToCell(ai.z));

            // Anticipatory ledge jump before stepping onto higher block
            const lookAheadGx = xToCell(ai.x + dirX * 0.45 * b);
            const lookAheadGz = zToCell(ai.z + dirZ * 0.45 * b);
            if (
              onGround &&
              !isCellBlocked(lookAheadGx, lookAheadGz) &&
              getCellTopGy(lookAheadGx, lookAheadGz) === curCellH + 1
            ) {
              ai.vy = 2.38;
            } else if (allowSprintJump && onGround && baseSpeed > 0.65 && ai.sprintJumpCd <= 0) {
              const lastWp = ai.path[ai.path.length - 1];
              const remDist = Math.hypot(lastWp.x - ai.x, lastWp.z - ai.z);
              const jumpGx = xToCell(ai.x + dirX * 1.1 * b);
              const jumpGz = zToCell(ai.z + dirZ * 1.1 * b);
              if (
                remDist > 2.6 * b &&
                !isCellBlocked(jumpGx, jumpGz) &&
                getCellTopGy(jumpGx, jumpGz) === curCellH
              ) {
                ai.vy = 2.02;
                targetSpeed *= 1.22;
                ai.sprintJumpCd = 1.0 + Math.random() * 1.3;
              }
            }

            const desVx = dirX * targetSpeed;
            const desVz = dirZ * targetSpeed;
            const accel = onGround ? 13 : 5.5;
            const blend = Math.min(1, accel * aiDt);
            ai.vx += (desVx - ai.vx) * blend;
            ai.vz += (desVz - ai.vz) * blend;

            tryMoveHorizontal(ai.vx * aiDt, ai.vz * aiDt);
            didMovePath = true;
            return 'moving';
          }
          return 'arrived';
        };

        const curGx = xToCell(ai.x);
        const curGz = zToCell(ai.z);
        if (isCellBlocked(curGx, curGz) && playerRig.visible) {
          const safe = nearestWalkableCell(curGx, curGz);
          ai.x = cellToX(safe.gx);
          ai.z = cellToZ(safe.gz);
          ai.vx = 0;
          ai.vz = 0;
          ai.path = null;
        }

        const standFloorY = getSurfaceY(ai.x, ai.z);
        if (ai.y > standFloorY + 0.002 || ai.vy > 0) {
          ai.vy -= 12.5 * aiDt;
          ai.y += ai.vy * aiDt;
          if (ai.y <= standFloorY) {
            ai.y = standFloorY;
            ai.vy = 0;
          }
        } else {
          ai.y = standFloorY;
          ai.vy = 0;
        }

        if (closestTnt && closestTntDist < 1.55 && ai.mode !== 'flee_tnt' && playerRig.visible) {
          ai.mode = 'flee_tnt';
          ai.crouchTarget = 0;
          ai.pauseTimer = 0;
          ai.path = null;
        }

        if (ai.mode === 'flee_tnt') {
          if (!closestTnt || closestTntDist >= 1.85) {
            ai.needsCraft = false;
            routeNextBuildStep();
          } else {
            if (!ai.path) {
              ai.path = findFleePath(
                xToCell(ai.x),
                zToCell(ai.z),
                closestTnt.x,
                closestTnt.z,
                ai.x,
                ai.z
              );
              ai.pathIdx = 0;
              ai.stepStuckTimer = 0;
            }
            const status = followPath(1.42, true);
            aimHeadAt(closestTnt.x, closestTnt.y, closestTnt.z, 'move', false);
            if (ai.vy === 0 && ai.y <= standFloorY + 0.005 && Math.random() < aiDt * 2.2) {
              ai.vy = 2.15;
            }
            if (status === 'arrived') ai.path = null;
          }
        } else if (ai.mode === 'react_grief') {
          ai.timer += aiDt;
          const fallbackSlot = cabinBlocks[ai.griefTargetIdx >= 0 ? ai.griefTargetIdx : 0];
          const gxPos = ai.griefPos || fallbackSlot;
          aimHeadAt(gxPos.x, gxPos.y, gxPos.z, 'deadzone', false);
          if (ai.timer >= 0.42) {
            ai.needsCraft = false;
            ai.griefPos = null;
            if (ai.cabinCompleted && countUnbuilt() === 0) {
              ai.mode = 'post_build_roam';
              ai.path = null;
              ai.timer = 0;
            } else {
              routeNextBuildStep();
            }
          }
        } else if (ai.mode === 'to_cave') {
          if (!ai.path) {
            ai.path = findPathToCell(xToCell(ai.x), zToCell(ai.z), 3, 5, ai.x, ai.z, false);
            ai.pathIdx = 0;
            ai.stepStuckTimer = 0;
          }
          aimHeadAt(cellToX(3), baseOffset + 5.5 * b, cellToZ(5), 'move', false);
          const status = followPath(1.06, true);
          if (status === 'arrived' || status === 'no_path') {
            ai.mode = 'in_cave';
            ai.path = null;
            ai.timer = 0;
            ai.chopPulse = 0;
            ai.actionCd = 0.25;
            ai.burstCount = 0;
            ai.vx = 0;
            ai.vz = 0;
            playerRig.visible = false;
            spawnParticles(cellToX(4), baseOffset + 5.6 * b, cellToZ(5), 0x87909c, 8, 1.25, 0.55);
          }
        } else if (ai.mode === 'in_cave') {
          playerRig.visible = false;
          ai.timer += aiDt;
          ai.chopPulse += aiDt;
          if (ai.chopPulse >= ai.actionCd) {
            ai.chopPulse = 0;
            ai.burstCount += 1;
            if (ai.burstCount >= 3) {
              ai.burstCount = 0;
              ai.actionCd = 0.45 + Math.random() * 0.30;
            } else {
              ai.actionCd = 0.24 + Math.random() * 0.11;
            }
            spawnParticles(
              cellToX(4.3),
              baseOffset + 5.45 * b,
              cellToZ(5),
              Math.random() < 0.25 ? 0x67707d : 0x87909c,
              5,
              1.15,
              0.55
            );
          }
          if (ai.timer >= 2.5) {
            playerRig.visible = true;
            ai.x = cellToX(3);
            ai.z = cellToZ(5);
            ai.y = getSurfaceY(ai.x, ai.z);
            ai.yaw = Math.PI * 0.5;
            ai.vx = 0;
            ai.vz = 0;
            ai.cobbleStock += 18;
            ai.mode = 'exit_cave';
            ai.path = findPathToCell(3, 5, 5, 5, ai.x, ai.z, false);
            ai.pathIdx = 0;
            ai.stepStuckTimer = 0;
          }
        } else if (ai.mode === 'exit_cave') {
          aimHeadAt(cellToX(7), baseOffset + 4.5 * b, cellToZ(5), 'move', true);
          const status = followPath(1.02, false);
          if (status === 'arrived' || status === 'no_path') {
            if (tryStartSignAction()) {
              // handled by sign placement/break transition
            } else if (ai.greetCd <= 0) {
              ai.mode = 'greet_user';
              ai.path = null;
              ai.timer = 0;
              ai.greetHops = 0;
              ai.greetSwung = false;
            } else {
              routeNextBuildStep();
            }
          }
        } else if (ai.mode === 'to_portal') {
          if (!ai.path) {
            ai.path = findPathToCell(xToCell(ai.x), zToCell(ai.z), 18, 3, ai.x, ai.z, false);
            ai.pathIdx = 0;
            ai.stepStuckTimer = 0;
          }
          aimHeadAt(cellToX(18.5), baseOffset + 6.4 * b, cellToZ(3), 'move', false);
          const status = followPath(1.06, true);
          if (status === 'arrived' || status === 'no_path') {
            ai.mode = 'portal_charge';
            ai.path = null;
            ai.timer = 0;
            ai.chopPulse = 0;
            ai.x = cellToX(18.5);
            ai.z = cellToZ(3);
            ai.vx = 0;
            ai.vz = 0;
          }
        } else if (ai.mode === 'portal_charge') {
          ai.timer += aiDt;
          ai.chopPulse += aiDt;
          aimHeadAt(cellToX(18.5), baseOffset + 6.8 * b, cellToZ(2.5), 'deadzone', true);
          if (ai.chopPulse >= 0.14) {
            ai.chopPulse = 0;
            spawnParticles(
              cellToX(18.5),
              ai.y + b,
              cellToZ(3),
              0x9b4dff,
              4,
              0.9,
              0.55
            );
          }
          if (ai.timer >= 0.65) {
            ai.mode = 'in_nether';
            ai.timer = 0;
            ai.chopPulse = 0;
            ai.netherDur = 2.0 + Math.random() * 0.6;
            playerRig.visible = false;
            spawnParticles(cellToX(18.5), baseOffset + 6.2 * b, cellToZ(3), 0x9b4dff, 14, 1.4, 0.7);
          }
        } else if (ai.mode === 'in_nether') {
          playerRig.visible = false;
          ai.timer += aiDt;
          ai.chopPulse += aiDt;
          if (ai.chopPulse >= 0.32) {
            ai.chopPulse = 0;
            spawnParticles(
              cellToX(18.5),
              baseOffset + 6.3 * b,
              cellToZ(3.2),
              Math.random() < 0.6 ? 0x9b4dff : 0xffbe5c,
              5,
              1.1,
              0.65
            );
          }
          if (ai.timer >= ai.netherDur) {
            playerRig.visible = true;
            ai.x = cellToX(18.5);
            ai.z = cellToZ(3);
            ai.y = getSurfaceY(ai.x, ai.z);
            ai.yaw = 0;
            ai.vx = 0;
            ai.vz = 0;
            ai.glowStock += 16;
            spawnParticles(ai.x, ai.y + b, ai.z, 0xffbe5c, 10, 1.15, 0.6);
            ai.mode = 'exit_portal';
            ai.path = findPathToCell(18, 3, 18, 4, ai.x, ai.z, false);
            ai.pathIdx = 0;
            ai.stepStuckTimer = 0;
          }
        } else if (ai.mode === 'exit_portal') {
          aimHeadAt(cellToX(11), baseOffset + 5.5 * b, cellToZ(8), 'move', true);
          const status = followPath(0.98, false);
          if (status === 'arrived' || status === 'no_path') {
            if (tryStartSignAction()) {
              // handled by sign placement/break transition
            } else if (ai.greetCd <= 0) {
              ai.mode = 'greet_user';
              ai.path = null;
              ai.timer = 0;
              ai.greetHops = 0;
              ai.greetSwung = false;
            } else {
              routeNextBuildStep();
            }
          }
        } else if (ai.mode === 'to_tree') {
          const grownIdx = findNearestGrownTreeIdx();
          if (grownIdx < 0) {
            ai.woodStock = Math.max(ai.woodStock, 10);
            routeNextBuildStep();
          } else {
            if (trees[ai.treeIdx]?.state !== 'grown') ai.treeIdx = grownIdx;
            const tr = trees[ai.treeIdx];
            if (!ai.path) {
              ai.path = findPathToAdjacent(xToCell(ai.x), zToCell(ai.z), tr.gx, tr.gz, ai.x, ai.z);
              ai.pathIdx = 0;
              ai.stepStuckTimer = 0;
            }
            aimHeadAt(tr.x, tr.y + b * 1.5, tr.z, 'move', false);
            const status = followPath(1.04, true);
            if (status === 'arrived') {
              ai.mode = 'chopping';
              ai.path = null;
              ai.timer = 0;
              ai.chopPulse = 0;
              ai.actionCd = 0.26 + Math.random() * 0.13;
              ai.pauseTimer = 0;
            } else if (status === 'no_path') {
              ai.treeIdx = (ai.treeIdx + 1) % trees.length;
              ai.path = null;
            }
          }
        } else if (ai.mode === 'chopping') {
          const tr = trees[ai.treeIdx];
          if (ai.pauseTimer > 0) {
            ai.pauseTimer -= aiDt;
            const lm = lookLandmarks[ai.lookLandmarkIdx % lookLandmarks.length];
            aimHeadAt(lm[0], lm[1], lm[2], 'deadzone', true);
            if (ai.pauseTimer <= 0) {
              ai.pauseTimer = 0;
              const neededWood = countUnbuiltByRes('wood');
              if (neededWood > ai.woodStock && ai.woodStock < 36 && countGrownTrees() > 0) {
                ai.treeIdx = findNearestGrownTreeIdx();
                ai.mode = 'to_tree';
              } else {
                ai.needsCraft = true;
                routeNextBuildStep();
              }
            }
          } else if (!tr || tr.state !== 'grown') {
            ai.mode = 'to_tree';
            ai.path = null;
            ai.timer = 0;
          } else {
            const logY = tr.y + (Math.min(tr.chopCount, tr.logs.length - 1) + 0.5) * b;
            aimHeadAt(tr.x, logY, tr.z, 'deadzone', false);
            ai.timer += aiDt;
            ai.chopPulse += aiDt;

            if (ai.chopPulse >= ai.actionCd) {
              ai.chopPulse = 0;
              ai.actionCd = 0.26 + Math.random() * 0.13;
              ai.swingAnim = 1;
              const log = tr.logs[tr.chopCount];
              if (log) {
                log.visible = false;
                spawnParticles(tr.x, tr.y + log.position.y, tr.z, 0x5e3f27, 6, 1.25, 0.55);
              }
              tr.chopCount += 1;

              if (tr.chopCount >= tr.logs.length) {
                destroyTreeAt(tr, idleTime, 1.0);
                ai.woodStock += 16;
                ai.path = null;
                ai.timer = 0;
                ai.pauseTimer = 0.22 + Math.random() * 0.16; // brief pickup pause
              }
            }
          }
        } else if (ai.mode === 'to_craft') {
          if (!ai.path) {
            ai.path = findPathToAdjacent(xToCell(ai.x), zToCell(ai.z), 7, 5, ai.x, ai.z);
            ai.pathIdx = 0;
            ai.stepStuckTimer = 0;
          }
          aimHeadAt(cellToX(7), baseOffset + 3.9 * b, cellToZ(5), 'move', false);
          const status = followPath(1.04, true);
          if (status === 'arrived' || status === 'no_path') {
            ai.mode = 'crafting';
            ai.path = null;
            ai.timer = 0;
            ai.chopPulse = 0;
            ai.actionCd = 0.24 + Math.random() * 0.14;
            ai.pauseTimer = 0.65 + Math.random() * 0.35;
            ai.swingAnim = 1;
          }
        } else if (ai.mode === 'crafting') {
          ai.timer += aiDt;
          ai.chopPulse += aiDt;
          aimHeadAt(cellToX(7), baseOffset + 3.6 * b, cellToZ(5), 'deadzone', false);
          if (ai.chopPulse >= ai.actionCd && ai.timer < ai.pauseTimer - 0.1) {
            ai.chopPulse = 0;
            ai.actionCd = 0.32 + Math.random() * 0.18;
            ai.swingAnim = 1;
            spawnParticles(cellToX(7), baseOffset + 4.15 * b, cellToZ(5), 0xc49660, 4, 0.75, 0.4);
          }
          if (ai.timer >= ai.pauseTimer) {
            ai.needsCraft = false;
            ai.pauseTimer = 0;
            if (tryStartSignAction()) {
              // handled by sign placement/break transition
            } else if (ai.greetCd <= 0) {
              ai.mode = 'greet_user';
              ai.path = null;
              ai.timer = 0;
              ai.greetHops = 0;
              ai.greetSwung = false;
            } else {
              routeNextBuildStep();
            }
          }
        } else if (ai.mode === 'to_pillar') {
          const ptx = cellToX(pillar.gx);
          const ptz = cellToZ(pillar.gz);
          if (!ai.path) {
            ai.path = findPathToCell(xToCell(ai.x), zToCell(ai.z), pillar.gx, pillar.gz, ai.x, ai.z, false);
            ai.pathIdx = 0;
            ai.stepStuckTimer = 0;
          }
          aimHeadAt(ptx, baseOffset + pillar.baseGy * b, ptz, 'move', false);
          const status = followPath(1.06, true);
          if (status === 'arrived' || status === 'no_path') {
            ai.x = ptx;
            ai.z = ptz;
            ai.vx = 0;
            ai.vz = 0;
            ai.mode = 'pillar_up';
            ai.path = null;
            ai.timer = 0;
            ai.pillarPlacedMidJump = false;
          }
        } else if (ai.mode === 'pillar_up') {
          const ptx = cellToX(pillar.gx);
          const ptz = cellToZ(pillar.gz);
          ai.x += (ptx - ai.x) * Math.min(1, aiDt * 12);
          ai.z += (ptz - ai.z) * Math.min(1, aiDt * 12);
          heldBlock.material = mat.planks;
          aimHeadAt(ai.x, ai.y - 0.5, ai.z + 0.01, 'deadzone', false);
          const onLand = ai.vy === 0 && Math.abs(ai.y - standFloorY) < 0.02;

          if (pillar.count >= pillar.targetCount && onLand) {
            const slot = cabinBlocks[ai.buildIdx];
            if (!slot || slot.built || !hasStockForSlot(slot)) {
              routeNextBuildStep();
            } else {
              heldBlock.material = slot.mesh.material;
              ai.mode = 'building';
              ai.timer = 0;
              ai.placeDur = 0.15 + Math.random() * 0.11;
              ai.burstCount = 0;
              ai.pauseTimer = 0;
              ai.crouchTarget = 1;
              ai.swingAnim = 1;
              slot.mesh.visible = true;
              slot.mesh.scale.setScalar(0.01);
              slot.built = true;
              if (ai.griefTargetIdx === ai.buildIdx) ai.griefTargetIdx = -1;
            }
          } else {
            if (onLand) {
              ai.timer += aiDt;
              if (ai.timer >= 0.09) {
                ai.timer = 0;
                ai.vy = 2.58;
                ai.pillarPlacedMidJump = false;
              }
            } else if (
              !ai.pillarPlacedMidJump &&
              pillar.count < MAX_PILLAR_HEIGHT &&
              ai.y >= baseOffset + (pillar.baseGy + pillar.count + 0.92) * b
            ) {
              const m = pillar.meshes[pillar.count];
              if (m) {
                m.position.set(
                  ptx,
                  baseOffset + (pillar.baseGy + pillar.count + 0.5) * b,
                  ptz
                );
                m.visible = true;
              }
              spawnParticles(
                ptx,
                baseOffset + (pillar.baseGy + pillar.count + 0.5) * b,
                ptz,
                0xc49660,
                4,
                0.8,
                0.4
              );
              pillar.count += 1;
              ai.pillarPlacedMidJump = true;
              ai.swingAnim = 1;
              ai.timer = 0;
            }
          }
        } else if (ai.mode === 'pillar_down') {
          if (pillar.count <= 0) {
            ai.crouchTarget = 0;
            routeNextBuildStep();
          } else {
            const ptx = cellToX(pillar.gx);
            const ptz = cellToZ(pillar.gz);
            ai.x += (ptx - ai.x) * Math.min(1, aiDt * 12);
            ai.z += (ptz - ai.z) * Math.min(1, aiDt * 12);
            ai.crouchTarget = 0.5;
            aimHeadAt(ai.x, ai.y - 0.5, ai.z + 0.01, 'deadzone', false);
            const onLand = ai.vy === 0 && Math.abs(ai.y - standFloorY) < 0.02;
            if (onLand) {
              ai.chopPulse += aiDt;
              if (ai.chopPulse >= ai.actionCd) {
                ai.chopPulse = 0;
                ai.actionCd = 0.22 + Math.random() * 0.08;
                ai.swingAnim = 1;
                pillar.count -= 1;
                const m = pillar.meshes[pillar.count];
                if (m) m.visible = false;
                spawnParticles(
                  ptx,
                  baseOffset + (pillar.baseGy + pillar.count + 0.5) * b,
                  ptz,
                  0xc49660,
                  5,
                  1.1,
                  0.45
                );
                if (pillar.count <= 0) {
                  ai.crouchTarget = 0;
                  routeNextBuildStep();
                }
              }
            }
          }
        } else if (ai.mode === 'to_pillar_cleanup') {
          if (pillar.count <= 0) {
            routeNextBuildStep();
          } else {
            if (!ai.path) {
              ai.path = findPathToAdjacent(
                xToCell(ai.x),
                zToCell(ai.z),
                pillar.gx,
                pillar.gz,
                ai.x,
                ai.z
              );
              ai.pathIdx = 0;
              ai.stepStuckTimer = 0;
            }
            aimHeadAt(
              cellToX(pillar.gx),
              baseOffset + (pillar.baseGy + pillar.count - 0.5) * b,
              cellToZ(pillar.gz),
              'move',
              false
            );
            const status = followPath(1.04, true);
            if (status === 'arrived' || status === 'no_path') {
              ai.mode = 'cleanup_pillar';
              ai.path = null;
              ai.chopPulse = 0;
              ai.actionCd = 0.24;
            }
          }
        } else if (ai.mode === 'cleanup_pillar') {
          if (pillar.count <= 0) {
            routeNextBuildStep();
          } else {
            const ptx = cellToX(pillar.gx);
            const ptz = cellToZ(pillar.gz);
            aimHeadAt(
              ptx,
              baseOffset + (pillar.baseGy + pillar.count - 0.5) * b,
              ptz,
              'deadzone',
              false
            );
            ai.chopPulse += aiDt;
            if (ai.chopPulse >= ai.actionCd) {
              ai.chopPulse = 0;
              ai.actionCd = 0.24;
              ai.swingAnim = 1;
              pillar.count -= 1;
              const m = pillar.meshes[pillar.count];
              if (m) m.visible = false;
              spawnParticles(
                ptx,
                baseOffset + (pillar.baseGy + pillar.count + 0.5) * b,
                ptz,
                0xc49660,
                6,
                1.2,
                0.5
              );
              if (pillar.count <= 0) {
                routeNextBuildStep();
              }
            }
          }
        } else if (ai.mode === 'to_build') {
          const nextIdx = findNextUnbuiltIdx();
          if (nextIdx < 0) {
            ai.cabinCompleted = true;
            ai.mode = 'admire';
            ai.path = null;
            ai.timer = 0;
            ai.vy = 2.25;
          } else {
            const slot = cabinBlocks[nextIdx];
            if (!hasStockForSlot(slot) || slot.gy > 4 + MAX_VERT_REACH) {
              routeNextBuildStep();
            } else {
              ai.buildIdx = nextIdx;
              heldBlock.material = slot.mesh.material;
              if (!ai.path) {
                ai.path = findPathToAdjacent(
                  xToCell(ai.x),
                  zToCell(ai.z),
                  slot.gx,
                  slot.gz,
                  ai.x,
                  ai.z
                );
                ai.pathIdx = 0;
                ai.stepStuckTimer = 0;
              }
              aimHeadAt(slot.x, slot.y, slot.z, 'move', false);
              const status = followPath(1.06, true);
              if (status === 'arrived' || status === 'no_path') {
                ai.mode = 'building';
                ai.path = null;
                ai.timer = 0;
                ai.placeDur = 0.15 + Math.random() * 0.11;
                ai.burstCount = 0;
                ai.pauseTimer = 0;
                ai.strafeTimer = 0.35 + Math.random() * 0.3;
                ai.strafeDir = Math.random() < 0.5 ? 1 : -1;
                ai.swingAnim = 1;
                ai.crouchTarget = slot.y <= ai.y + 1.1 * b && Math.random() < 0.45 ? 1 : 0;
                if (slot.y > ai.y + 3 * b && ai.vy === 0 && Math.random() < 0.45) {
                  ai.vy = 1.9;
                }
                slot.mesh.visible = true;
                slot.mesh.scale.setScalar(0.01);
                slot.built = true;
                if (ai.griefTargetIdx === ai.buildIdx) ai.griefTargetIdx = -1;
              }
            }
          }
        } else if (ai.mode === 'building') {
          const slot = cabinBlocks[ai.buildIdx];
          heldBlock.material = slot.mesh.material;
          if (ai.pauseTimer > 0) {
            ai.pauseTimer -= aiDt;
            ai.crouchTarget = isStandingOnPillar() ? 1 : 0;
            aimHeadAt(slot.x, slot.y, slot.z, 'deadzone', true);
            if (ai.pauseTimer <= 0) {
              ai.pauseTimer = 0;
              ai.timer = 0;
              const nextIdx = findNextUnbuiltIdx();
              if (nextIdx < 0) {
                routeNextBuildStep();
              } else {
                const nextSlot = cabinBlocks[nextIdx];
                if (!hasStockForSlot(nextSlot)) {
                  routeNextBuildStep();
                } else {
                  const pgx = xToCell(ai.x);
                  const pgz = zToCell(ai.z);
                  const onPillar = isStandingOnPillar();
                  const curStandGy = getCellTopGy(pgx, pgz) + 1;
                  const maxHoriz = onPillar ? 5.2 : 3.8;
                  if (Math.hypot(pgx - nextSlot.gx, pgz - nextSlot.gz) <= maxHoriz) {
                    if (nextSlot.gy <= curStandGy + MAX_VERT_REACH) {
                      ai.buildIdx = nextIdx;
                      ai.placeDur = 0.15 + Math.random() * 0.11;
                      ai.swingAnim = 1;
                      ai.crouchTarget =
                        onPillar || (nextSlot.y <= ai.y + 1.1 * b && Math.random() < 0.4) ? 1 : 0;
                      if (!onPillar && nextSlot.y > ai.y + 3 * b && ai.vy === 0 && Math.random() < 0.4) {
                        ai.vy = 1.9;
                      }
                      nextSlot.mesh.visible = true;
                      nextSlot.mesh.scale.setScalar(0.01);
                      nextSlot.built = true;
                      if (ai.griefTargetIdx === nextIdx) ai.griefTargetIdx = -1;
                    } else if (onPillar) {
                      ai.buildIdx = nextIdx;
                      pillar.targetCount = Math.min(
                        MAX_PILLAR_HEIGHT,
                        nextSlot.gy - (pillar.baseGy + MAX_VERT_REACH)
                      );
                      ai.mode = 'pillar_up';
                      ai.timer = 0;
                      ai.pillarPlacedMidJump = false;
                    } else {
                      routeNextBuildStep();
                    }
                  } else {
                    routeNextBuildStep();
                  }
                }
              }
            }
          } else {
            aimHeadAt(slot.x, slot.y, slot.z, 'deadzone', false);

            // Subtle live strafe when on flat ground (hold still & sneak when perched on pillar)
            const onPillar = isStandingOnPillar();
            if (onPillar) {
              ai.crouchTarget = 1;
            } else {
              const bx = slot.x - ai.x;
              const bz = slot.z - ai.z;
              const bDist = Math.hypot(bx, bz) || 0.001;
              const tanX = (-bz / bDist) * ai.strafeDir;
              const tanZ = (bx / bDist) * ai.strafeDir;
              const strafeSpd = 0.24;
              const sgx = xToCell(ai.x + tanX * strafeSpd * aiDt);
              const sgz = zToCell(ai.z + tanZ * strafeSpd * aiDt);
              if (!isCellBlocked(sgx, sgz) && getCellTopGy(sgx, sgz) === getCellTopGy(curGx, curGz)) {
                tryMoveHorizontal(tanX * strafeSpd * aiDt, tanZ * strafeSpd * aiDt);
              }
              ai.strafeTimer -= aiDt;
              if (ai.strafeTimer <= 0) {
                ai.strafeTimer = 0.35 + Math.random() * 0.45;
                ai.strafeDir = -ai.strafeDir;
              }
            }

            ai.timer += aiDt;
            const pop = Math.min(1, ai.timer / ai.placeDur);
            slot.mesh.scale.setScalar(1 - Math.pow(1 - pop, 3));

            if (ai.timer >= ai.placeDur) {
              slot.mesh.scale.setScalar(1);
              spawnParticles(slot.x, slot.y, slot.z, slot.particleColor, 3, 0.8, 0.35);
              if (slot.resType === 'cobble') ai.cobbleStock = Math.max(0, ai.cobbleStock - 1);
              else if (slot.resType === 'glow') ai.glowStock = Math.max(0, ai.glowStock - 1);
              else ai.woodStock = Math.max(0, ai.woodStock - 1);
              ai.timer = 0;
              ai.burstCount += 1;

              const nextIdx = findNextUnbuiltIdx();
              if (nextIdx < 0) {
                routeNextBuildStep();
              } else {
                const nextSlot = cabinBlocks[nextIdx];
                if (!hasStockForSlot(nextSlot)) {
                  routeNextBuildStep();
                } else {
                  const pgx = xToCell(ai.x);
                  const pgz = zToCell(ai.z);
                  const curStandGy = getCellTopGy(pgx, pgz) + 1;
                  const maxHoriz = onPillar ? 5.2 : 3.8;
                  const maxBurst = 3 + (nextIdx % 3); // 3..5 blocks before brief re-aim pause
                  if (Math.hypot(pgx - nextSlot.gx, pgz - nextSlot.gz) <= maxHoriz) {
                    if (nextSlot.gy <= curStandGy + MAX_VERT_REACH) {
                      if (ai.burstCount >= maxBurst) {
                        ai.burstCount = 0;
                        ai.pauseTimer = 0.25 + Math.random() * 0.25;
                      } else {
                        ai.buildIdx = nextIdx;
                        ai.placeDur = 0.15 + Math.random() * 0.11;
                        ai.swingAnim = 1;
                        ai.crouchTarget =
                          onPillar || (nextSlot.y <= ai.y + 1.1 * b && Math.random() < 0.4) ? 1 : 0;
                        if (!onPillar && nextSlot.y > ai.y + 3 * b && ai.vy === 0 && Math.random() < 0.4) {
                          ai.vy = 1.9;
                        }
                        nextSlot.mesh.visible = true;
                        nextSlot.mesh.scale.setScalar(0.01);
                        nextSlot.built = true;
                        if (ai.griefTargetIdx === nextIdx) ai.griefTargetIdx = -1;
                      }
                    } else if (onPillar) {
                      ai.buildIdx = nextIdx;
                      pillar.targetCount = Math.min(
                        MAX_PILLAR_HEIGHT,
                        nextSlot.gy - (pillar.baseGy + MAX_VERT_REACH)
                      );
                      ai.mode = 'pillar_up';
                      ai.timer = 0;
                      ai.pillarPlacedMidJump = false;
                    } else {
                      routeNextBuildStep();
                    }
                  } else {
                    routeNextBuildStep();
                  }
                }
              }
            }
          }
        } else if (ai.mode === 'admire') {
          ai.timer += aiDt;
          if (ai.timer < 0.85) {
            aimHeadAt(cellToX(11), baseOffset + 8.5 * b, cellToZ(8), 'face', true);
            ai.crouchTarget = 0;
          } else {
            aimHeadAt(_camLocal.x, _camLocal.y, _camLocal.z, 'face', false);
            // Friendly double crouch-bounce then jump + mid-air left-click at user
            if ((ai.timer > 0.90 && ai.timer < 1.08) || (ai.timer > 1.15 && ai.timer < 1.32)) {
              ai.crouchTarget = 1;
            } else {
              ai.crouchTarget = 0;
            }
            if (ai.timer > 1.35 && ai.timer < 1.45 && ai.vy === 0) {
              ai.vy = 2.42;
              ai.greetSwung = false;
            }
            if (!ai.greetSwung && ai.y > standFloorY + 0.04 && ai.vy < 0.55) {
              ai.swingAnim = 1;
              ai.greetSwung = true;
            }
          }
          if (ai.timer >= 2.3) {
            ai.crouchTarget = 0;
            ai.greetCd = 11 + Math.random() * 6;
            ai.mode = 'post_build_roam';
            ai.patrolIdx = 0;
            ai.path = null;
            ai.timer = 0;
            ai.actionCd = 1.2 + Math.random() * 1.4;
          }
        } else if (ai.mode === 'greet_user') {
          ai.timer += aiDt;
          aimHeadAt(_camLocal.x, _camLocal.y, _camLocal.z, 'face', false);
          if ((ai.timer > 0.08 && ai.timer < 0.28) || (ai.timer > 0.95 && ai.timer < 1.12)) {
            ai.crouchTarget = 1;
          } else {
            ai.crouchTarget = 0;
          }
          if (ai.greetHops === 0 && ai.timer >= 0.34 && ai.vy === 0) {
            ai.vy = 2.42;
            ai.greetHops = 1;
            ai.greetSwung = false;
          } else if (ai.greetHops === 1 && ai.timer >= 1.18 && ai.vy === 0) {
            ai.vy = 2.42;
            ai.greetHops = 2;
            ai.greetSwung = false;
          }
          if (!ai.greetSwung && ai.y > standFloorY + 0.04 && ai.vy < 0.55) {
            ai.swingAnim = 1;
            ai.greetSwung = true;
          }
          if (ai.timer >= 1.85) {
            ai.crouchTarget = 0;
            ai.greetCd = 11 + Math.random() * 6;
            if (tryStartSignAction()) {
              // handled by sign placement/break transition
            } else if (ai.cabinCompleted && countUnbuilt() === 0) {
              ai.mode = 'post_build_roam';
              ai.path = null;
              ai.timer = 0;
              ai.actionCd = 1.2 + Math.random() * 1.4;
            } else {
              routeNextBuildStep();
            }
          }
        } else if (ai.mode === 'to_sign_place') {
          const s = signs[ai.signIdx];
          if (!s || s.placed) {
            routeNextBuildStep();
          } else {
            if (!ai.path) {
              ai.path = findPathToAdjacent(xToCell(ai.x), zToCell(ai.z), s.gx, s.gz, ai.x, ai.z);
              ai.pathIdx = 0;
              ai.stepStuckTimer = 0;
            }
            aimHeadAt(s.x, s.y + 0.65 * b, s.z, 'move', false);
            const status = followPath(1.02, true);
            if (status === 'arrived' || status === 'no_path') {
              s.placed = true;
              s.lines = [];
              s.isCreepy = false;
              renderSignCanvas(s.ctx, s.tex, sharedSignImg, [], false);
              s.group.visible = true;
              s.group.scale.setScalar(0.01);
              spawnParticles(s.x, s.y + 0.6 * b, s.z, 0xb98d56, 4, 0.85, 0.45);
              ai.swingAnim = 1;
              ai.mode = 'placing_sign';
              ai.path = null;
              ai.timer = 0;
              ai.signTyped = false;
              ai.signPendingCreepy = false;
              ai.pauseTimer = 0.75 + Math.random() * 0.45;
            }
          }
        } else if (ai.mode === 'placing_sign') {
          const s = signs[ai.signIdx];
          if (!s || !s.placed) {
            routeNextBuildStep();
          } else {
            ai.timer += aiDt;
            const pop = ai.timer < 0.18 ? 1 - Math.pow(1 - ai.timer / 0.18, 3) : 1;
            s.group.scale.setScalar(pop);
            if (!ai.signTyped) {
              aimHeadAt(s.x, s.y + 0.9 * b, s.z, 'deadzone', false);
              if (ai.timer >= ai.pauseTimer) {
                const isCreepy = Math.random() < 0.01;
                let chosen;
                if (isCreepy) {
                  chosen = CREEPY_SIGN_TEXTS[Math.floor(Math.random() * CREEPY_SIGN_TEXTS.length)];
                } else {
                  let normIdx = Math.floor(Math.random() * NORMAL_SIGN_TEXTS.length);
                  if (normIdx === ai.lastNormalSignIdx && NORMAL_SIGN_TEXTS.length > 1) {
                    normIdx = (normIdx + 1) % NORMAL_SIGN_TEXTS.length;
                  }
                  ai.lastNormalSignIdx = normIdx;
                  chosen = NORMAL_SIGN_TEXTS[normIdx];
                }
                s.lines = chosen;
                s.isCreepy = isCreepy;
                renderSignCanvas(s.ctx, s.tex, sharedSignImg, s.lines, isCreepy);
                ai.signTyped = true;
                ai.signPendingCreepy = isCreepy;
                ai.timer = 0;
                ai.pauseTimer = isCreepy ? 0.95 : 0.35;
              }
            } else {
              if (ai.signPendingCreepy) {
                aimHeadAt(_camLocal.x, _camLocal.y, _camLocal.z, 'deadzone', false);
              } else {
                aimHeadAt(s.x, s.y + 0.9 * b, s.z, 'deadzone', true);
              }
              if (ai.timer >= ai.pauseTimer) {
                ai.signCd = 14 + Math.random() * 10;
                if (ai.cabinCompleted && countUnbuilt() === 0) {
                  ai.mode = 'post_build_roam';
                  ai.path = null;
                  ai.timer = 0;
                  ai.actionCd = 1.2 + Math.random() * 1.4;
                } else {
                  routeNextBuildStep();
                }
              }
            }
          }
        } else if (ai.mode === 'to_sign_break') {
          const s = signs[ai.signIdx];
          if (!s || !s.placed) {
            ai.signCd = 6;
            if (ai.cabinCompleted && countUnbuilt() === 0) {
              ai.mode = 'post_build_roam';
              ai.path = null;
            } else {
              routeNextBuildStep();
            }
          } else {
            if (!ai.path) {
              ai.path = findPathToAdjacent(xToCell(ai.x), zToCell(ai.z), s.gx, s.gz, ai.x, ai.z);
              ai.pathIdx = 0;
              ai.stepStuckTimer = 0;
            }
            aimHeadAt(s.x, s.y + 0.85 * b, s.z, 'move', false);
            const status = followPath(1.02, true);
            if (status === 'arrived' || status === 'no_path') {
              ai.mode = 'breaking_sign';
              ai.path = null;
              ai.timer = 0;
              ai.chopPulse = 0;
              ai.signChops = 0;
              ai.actionCd = 0.26;
            }
          }
        } else if (ai.mode === 'breaking_sign') {
          const s = signs[ai.signIdx];
          if (!s || !s.placed) {
            ai.signCd = 8;
            if (ai.cabinCompleted && countUnbuilt() === 0) {
              ai.mode = 'post_build_roam';
              ai.path = null;
            } else {
              routeNextBuildStep();
            }
          } else {
            aimHeadAt(s.x, s.y + 0.85 * b, s.z, 'deadzone', false);
            ai.chopPulse += aiDt;
            if (ai.chopPulse >= ai.actionCd) {
              ai.chopPulse = 0;
              ai.swingAnim = 1;
              ai.signChops += 1;
              spawnParticles(s.x, s.y + 0.85 * b, s.z, 0xb98d56, 5, 1.15, 0.5);
              if (ai.signChops >= 2) {
                s.placed = false;
                s.group.visible = false;
                s.group.scale.setScalar(0.001);
                spawnParticles(s.x, s.y + 0.8 * b, s.z, 0xb98d56, 9, 1.4, 0.65);
                ai.signCd = 10 + Math.random() * 8;
                if (ai.cabinCompleted && countUnbuilt() === 0) {
                  ai.mode = 'post_build_roam';
                  ai.path = null;
                  ai.timer = 0;
                  ai.actionCd = 1.2 + Math.random() * 1.4;
                } else {
                  routeNextBuildStep();
                }
              }
            }
          }
        } else if (ai.mode === 'post_build_roam') {
          if (countUnbuilt() > 0 || pillar.count > 0) {
            ai.crouchTarget = 0;
            routeNextBuildStep();
          } else {
            const [tgx, tgz] = patrolSpots[ai.patrolIdx];
            if (!ai.path) {
              ai.path = findPathToCell(xToCell(ai.x), zToCell(ai.z), tgx, tgz, ai.x, ai.z, true);
              ai.pathIdx = 0;
              ai.stepStuckTimer = 0;
              ai.pauseTimer = 0.78 + Math.random() * 0.14; // store relaxed walk speed
            }
            const rx = cellToX(tgx);
            const rz = cellToZ(tgz);
            const walkSpd = ai.pauseTimer > 0.5 ? ai.pauseTimer : 0.84;
            const status = followPath(walkSpd, true);
            if (status === 'moving') {
              ai.crouchTarget = 0;
              aimHeadAt(rx, getSurfaceY(rx, rz) + 0.25, rz, 'move', false);
            } else {
              ai.timer += aiDt;
              if (ai.lookLandmarkIdx < lookLandmarks.length) {
                const lm = lookLandmarks[ai.lookLandmarkIdx];
                aimHeadAt(lm[0], lm[1], lm[2], 'deadzone', true);
              } else {
                aimHeadAt(_camLocal.x, _camLocal.y, _camLocal.z, 'deadzone', false);
              }
              if (ai.timer > 0.35 && ai.timer < 0.75 && ai.patrolIdx % 3 === 1) {
                ai.crouchTarget = 1;
              } else {
                ai.crouchTarget = 0;
              }
              if (ai.timer >= ai.actionCd || status === 'no_path') {
                ai.crouchTarget = 0;
                ai.timer = 0;
                ai.actionCd = 1.2 + Math.random() * 1.4;
                ai.path = null;
                if (tryStartSignAction()) {
                  // handled by sign placement/break transition
                } else if (ai.greetCd <= 0) {
                  ai.mode = 'greet_user';
                  ai.greetHops = 0;
                  ai.greetSwung = false;
                } else if (countGrownTrees() >= 4 && Math.random() < 0.3) {
                  ai.treeIdx = findNearestGrownTreeIdx();
                  ai.mode = 'to_tree';
                } else {
                  ai.patrolIdx = (ai.patrolIdx + 1) % patrolSpots.length;
                }
              }
            }
          }
        }

        // Apply exponential inertia damping when not actively following a path
        if (!didMovePath && playerRig.visible) {
          const damp = Math.exp(-12 * aiDt);
          ai.vx *= damp;
          ai.vz *= damp;
          if (Math.hypot(ai.vx, ai.vz) > 0.002) {
            tryMoveHorizontal(ai.vx * aiDt, ai.vz * aiDt);
          } else {
            ai.vx = 0;
            ai.vz = 0;
          }
        }

        // Smooth crouch transition
        ai.crouch += (ai.crouchTarget - ai.crouch) * Math.min(1, aiDt * 14);

        // Derive natural walk limbs & idle breathing from actual horizontal velocity
        const horizSpeed = Math.hypot(ai.vx, ai.vz);
        if (horizSpeed > 0.04) {
          ai.walkCycle += ((horizSpeed * aiDt) / b) * 2.85;
          const speedWeight = Math.min(1, horizSpeed / 0.85);
          legSwing = Math.sin(ai.walkCycle) * 0.58 * speedWeight;
          rightArmSwing = legSwing * 0.85;
          leftArmSwing = -legSwing * 0.85;
          walkY = Math.abs(Math.cos(ai.walkCycle)) * 0.012 * speedWeight;
        } else {
          const breathe = Math.sin(idleTime * 2.1) * 0.035;
          rightArmSwing = breathe;
          leftArmSwing = -breathe;
        }

        const showSignItem = ai.mode === 'to_sign_place' || ai.mode === 'placing_sign';
        const showHeldBlock =
          !showSignItem &&
          (ai.mode === 'to_build' ||
            ai.mode === 'building' ||
            ai.mode === 'to_pillar' ||
            ai.mode === 'pillar_up');
        const showPickaxe = !showSignItem && !showHeldBlock && (ai.mode === 'to_cave' || ai.mode === 'exit_cave');
        axeGroup.visible = !showSignItem && !showHeldBlock && !showPickaxe;
        pickaxeGroup.visible = showPickaxe;
        heldBlock.visible = showHeldBlock;
        signItemGroup.visible = showSignItem;
      }

      playerRig.position.set(ai.x, ai.y, ai.z);
      playerRig.rotation.y = ai.yaw;

      computeAgentNodes(
        legSwing,
        rightArmSwing,
        leftArmSwing,
        walkY,
        ai.crouch,
        ai.swingAnim,
        _targetNodes
      );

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

      const physicsDur = 2.15;
      const returnDur = 0.72;

      if (rag.phase === 'physics') {
        const gravStep = -9.5 * dt * dt;
        const cosYaw = Math.cos(ai.yaw);
        const sinYaw = Math.sin(ai.yaw);
        const boundX = (halfX - 0.35) * b;
        const boundZ = (halfZ - 0.35) * b;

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

        for (let iter = 0; iter < 6; iter++) {
          for (let c = 0; c < constraints.length; c++) {
            const { a, b: bIdx, len } = constraints[c];
            const na = nodes[a].pos;
            const nb = nodes[bIdx].pos;
            _diff.subVectors(nb, na);
            const d = _diff.length() || 0.0001;
            const corr = ((d - len) / d) * 0.5;
            na.addScaledVector(_diff, corr);
            nb.addScaledVector(_diff, -corr);
          }

          _mid.addVectors(nodes[0].pos, nodes[1].pos).multiplyScalar(0.5);
          _diff.subVectors(nodes[4].pos, _mid);
          const hd = _diff.length() || 0.0001;
          if (hd < minHeadHipDist) {
            nodes[4].pos.addScaledVector(_diff, (minHeadHipDist - hd) / hd);
          }

          for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            let wx = ai.x + n.pos.x * cosYaw + n.pos.z * sinYaw;
            let wz = ai.z - n.pos.x * sinYaw + n.pos.z * cosYaw;

            if (wx < -boundX || wx > boundX || wz < -boundZ || wz > boundZ) {
              const cwx = Math.max(-boundX, Math.min(boundX, wx));
              const cwz = Math.max(-boundZ, Math.min(boundZ, wz));
              const dwx = cwx - ai.x;
              const dwz = cwz - ai.z;
              n.pos.x = dwx * cosYaw - dwz * sinYaw;
              n.pos.z = dwx * sinYaw + dwz * cosYaw;
              wx = cwx;
              wz = cwz;
            }

            const localFloorY = getSurfaceY(wx, wz) - ai.y + n.radius;
            if (n.pos.y < localFloorY) {
              n.pos.y = localFloorY;
              n.prev.x = n.pos.x - (n.pos.x - n.prev.x) * 0.8;
              n.prev.z = n.pos.z - (n.pos.z - n.prev.z) * 0.8;
            }
          }
        }

        syncMeshesFromNodes();

        if (elapsed >= physicsDur) {
          rag.phase = 'return';
          const hipLocalX = (nodes[0].pos.x + nodes[1].pos.x) * 0.5;
          const hipLocalZ = (nodes[0].pos.z + nodes[1].pos.z) * 0.5;
          const hipWX = ai.x + hipLocalX * cosYaw + hipLocalZ * sinYaw;
          const hipWZ = ai.z - hipLocalX * sinYaw + hipLocalZ * cosYaw;
          const hgx = xToCell(hipWX);
          const hgz = zToCell(hipWZ);

          let landX = ai.x;
          let landZ = ai.z;
          if (waterSet.has(`${hgx},${hgz}`)) {
            spawnParticles(hipWX, getSurfaceY(hipWX, hipWZ) + 0.08, hipWZ, 0x5ec4f5, 10, 1.25, 0.55);
            const shore = nearestWalkableCell(hgx, hgz);
            landX = cellToX(shore.gx);
            landZ = cellToZ(shore.gz);
          } else if (!isCellBlocked(hgx, hgz)) {
            landX = hipWX;
            landZ = hipWZ;
          }

          const dxW = landX - ai.x;
          const dzW = landZ - ai.z;
          const newFloorY = getSurfaceY(landX, landZ);
          const dyW = newFloorY - ai.y;
          const shiftLocalX = dxW * cosYaw - dzW * sinYaw;
          const shiftLocalZ = dxW * sinYaw + dzW * cosYaw;
          ai.x = landX;
          ai.z = landZ;
          ai.y = newFloorY;
          ai.vy = 0;
          ai.path = null;
          playerRig.position.set(ai.x, ai.y, ai.z);
          for (let i = 0; i < nodes.length; i++) {
            nodes[i].pos.x -= shiftLocalX;
            nodes[i].pos.y -= dyW;
            nodes[i].pos.z -= shiftLocalZ;
          }

          ai.headYaw = 0;
          ai.headPitch = 0;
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
 * Voxel Destruction: Rodin's "The Thinker" surface-voxel sculpture rendered via a single InstancedMesh.
 * Clicking any intact voxel blasts that local chunk outward from the impact point.
 */
function buildVoxelExplosion(isMobile) {
  const root = new THREE.Group();
  const silver = silverMat(0.28, 0.88, 0xffffff);

  const resolution = isMobile ? 32 : 48;
  const { v, count, layout } = getThinkerVoxelLayout(resolution, 2.6);

  const cubeGeo = new THREE.BoxGeometry(v, v, v);
  const instancedMesh = new THREE.InstancedMesh(cubeGeo, silver, count);
  instancedMesh.castShadow = true;
  instancedMesh.receiveShadow = true;
  instancedMesh.frustumCulled = false;
  root.add(instancedMesh);

  const restX = new Float32Array(count);
  const restY = new Float32Array(count);
  const restZ = new Float32Array(count);
  const posX = new Float32Array(count);
  const posY = new Float32Array(count);
  const posZ = new Float32Array(count);
  const velX = new Float32Array(count);
  const velY = new Float32Array(count);
  const velZ = new Float32Array(count);
  const rotX = new Float32Array(count);
  const rotY = new Float32Array(count);
  const rotZ = new Float32Array(count);
  const vRotX = new Float32Array(count);
  const vRotY = new Float32Array(count);
  const vRotZ = new Float32Array(count);
  const exploded = new Uint8Array(count);
  const settled = new Uint8Array(count);
  const floorY = v * 0.5;
  let lastPoseTime = 0;

  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const p = layout[i];
    restX[i] = p.x;
    restY[i] = p.y;
    restZ[i] = p.z;
    posX[i] = p.x;
    posY[i] = p.y;
    posZ[i] = p.z;
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);

    // Subtle height + radial AO shading so crevices & silhouette pop clearly
    const heightShade = 0.62 + Math.min(1, p.y / 2.6) * 0.32;
    const radialDist = Math.hypot(p.x, p.z);
    const ao = Math.min(1, 0.72 + radialDist * 0.35);
    const lum = Math.min(0.95, heightShade * ao);
    tint.setRGB(lum * 0.94, lum * 0.96, lum);
    instancedMesh.setColorAt(i, tint);
  }
  instancedMesh.instanceMatrix.needsUpdate = true;
  if (instancedMesh.instanceColor) instancedMesh.instanceColor.needsUpdate = true;

  let anyExploded = false;
  let dirtyMatrices = false;

  return {
    root,
    instancedMesh,
    isCubeExploded: (idx) => idx !== undefined && exploded[idx] === 1,
    triggerChunkExplosion: (hitLocalPos, now) => {
      const blastRadius = 0.28;
      const hx = hitLocalPos.x;
      const hy = hitLocalPos.y;
      const hz = hitLocalPos.z;
      let triggered = false;
      if (!anyExploded) lastPoseTime = now;

      for (let i = 0; i < count; i++) {
        if (exploded[i]) continue;
        const dx = restX[i] - hx;
        const dy = restY[i] - hy;
        const dz = restZ[i] - hz;
        const dSq = dx * dx + dy * dy + dz * dz;
        if (dSq <= blastRadius * blastRadius) {
          const d = Math.sqrt(dSq);
          exploded[i] = 1;
          settled[i] = 0;
          posX[i] = restX[i];
          posY[i] = restY[i];
          posZ[i] = restZ[i];
          rotX[i] = 0;
          rotY[i] = 0;
          rotZ[i] = 0;

          let vx = dx;
          let vy = dy;
          let vz = dz;
          if (dSq < 0.0005) {
            vx = Math.sin(i * 1.7);
            vy = 0.6;
            vz = 0.8;
          }
          vx += Math.sin(i * 1.7) * 0.25;
          vy += Math.cos(i * 2.3) * 0.18 + 0.32;
          vz += Math.sin(i * 3.1) * 0.35 + (i % 3 === 0 ? 0.45 : 0.16);
          const len = Math.hypot(vx, vy, vz) || 1;
          const speed = 1.7 + (1 - d / blastRadius) * 2.1 + ((i * 13) % 7) * 0.18;

          velX[i] = (vx / len) * speed;
          velY[i] = (vy / len) * speed + 1.1;
          velZ[i] = (vz / len) * speed;
          vRotX[i] = Math.sin(i * 1.7) * 5.2;
          vRotY[i] = Math.cos(i * 2.3) * 5.8;
          vRotZ[i] = Math.sin(i * 3.1) * 4.6;
          triggered = true;
        }
      }

      if (triggered) {
        anyExploded = true;
        dirtyMatrices = true;
      }
      return triggered;
    },
    resetOffsets: () => {
      if (!anyExploded) return;
      anyExploded = false;
      dirtyMatrices = false;
      exploded.fill(0);
      settled.fill(0);
      dummy.scale.setScalar(1);
      for (let i = 0; i < count; i++) {
        posX[i] = restX[i];
        posY[i] = restY[i];
        posZ[i] = restZ[i];
        rotX[i] = 0;
        rotY[i] = 0;
        rotZ[i] = 0;
        dummy.position.set(restX[i], restY[i], restZ[i]);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;
    },
    setPose: (phase, idleTime) => {
      root.rotation.y = -1.25 + phase * 0.3;
      const dt = Math.min(0.033, Math.max(0.001, idleTime - lastPoseTime));
      lastPoseTime = idleTime;
      if (!anyExploded) return;

      let stillAnimating = false;
      const gravity = 8.5;

      for (let i = 0; i < count; i++) {
        if (!exploded[i] || settled[i]) continue;

        velY[i] -= gravity * dt;
        posX[i] += velX[i] * dt;
        posY[i] += velY[i] * dt;
        posZ[i] += velZ[i] * dt;

        rotX[i] += vRotX[i] * dt;
        rotY[i] += vRotY[i] * dt;
        rotZ[i] += vRotZ[i] * dt;

        if (posY[i] <= floorY) {
          posY[i] = floorY;
          if (velY[i] < -0.45) {
            velY[i] = -velY[i] * 0.36;
            velX[i] *= 0.78;
            velZ[i] *= 0.78;
            vRotX[i] *= 0.7;
            vRotY[i] *= 0.7;
            vRotZ[i] *= 0.7;
          } else {
            velY[i] = 0;
            velX[i] *= 0.88;
            velZ[i] *= 0.88;
            vRotX[i] *= 0.84;
            vRotY[i] *= 0.84;
            vRotZ[i] *= 0.84;
            if (Math.hypot(velX[i], velZ[i]) < 0.06 && Math.abs(vRotX[i]) < 0.15) {
              settled[i] = 1;
            }
          }
        }

        if (!settled[i]) stillAnimating = true;

        dummy.scale.setScalar(1);
        dummy.position.set(posX[i], posY[i], posZ[i]);
        dummy.rotation.set(rotX[i], rotY[i], rotZ[i]);
        dummy.updateMatrix();
        instancedMesh.setMatrixAt(i, dummy.matrix);
        dirtyMatrices = true;
      }

      if (dirtyMatrices || stillAnimating) {
        instancedMesh.instanceMatrix.needsUpdate = true;
        dirtyMatrices = stillAnimating;
      }
    },
  };
}

/**
 * Procedural metallic 3D animal builder driven by catalog traits
 */
function buildProceduralAnimal(animalName, mat) {
  const found = findAnimal(animalName);
  const t = found?.traits || { arch: 'quadruped', ears: 'pointed', tail: 'long', scale: 0.9 };
  const animal = new THREE.Group();

  const bs = t.bodyScale || [1.2, 0.85, 0.85];
  const legScale = t.legScale ?? 1;
  const neckScale = t.neckScale ?? 1;
  const arch = t.arch || 'quadruped';

  if (arch === 'serpent') {
    // Sinuous segmented serpent body + raised head
    for (let s = 0; s < 6; s++) {
      const r = 0.085 - s * 0.01;
      const seg = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mat);
      seg.position.set(0.18 - s * 0.11, 0.09 + (s === 0 ? 0.12 : 0), Math.sin(s * 1.1) * 0.09);
      seg.castShadow = true;
      animal.add(seg);
    }
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1, 0), mat);
    head.scale.set(1.3, 0.8, 0.9);
    head.position.set(0.28, 0.25, 0);
    animal.add(head);
    if (t.hood) {
      const hood = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.22), mat);
      hood.position.set(0.22, 0.22, 0);
      animal.add(hood);
    }
    animal.scale.setScalar(t.scale || 1);
    return animal;
  }

  if (arch === 'aquatic') {
    const bodyY = 0.26;
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), mat);
    body.scale.set(bs[0] * 1.15, bs[1] * 0.85, bs[2] * 0.85);
    body.position.y = bodyY;
    body.castShadow = true;
    animal.add(body);

    const tailFin = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.18, 4), mat);
    tailFin.rotation.z = Math.PI / 2;
    tailFin.position.set(-0.24 * bs[0], bodyY, 0);
    animal.add(tailFin);

    if (t.dorsal) {
      const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 4), mat);
      dorsal.position.set(-0.02, bodyY + 0.2 * bs[1], 0);
      animal.add(dorsal);
    }
    if (t.snout === 'long') {
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 5), mat);
      beak.rotation.z = -Math.PI / 2;
      beak.position.set(0.26 * bs[0], bodyY, 0);
      animal.add(beak);
    }
    if (t.horn === 'spiral') {
      const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.34, 6), mat);
      tusk.rotation.z = -Math.PI / 2;
      tusk.position.set(0.38 * bs[0], bodyY + 0.03, 0);
      animal.add(tusk);
    }
    if (t.tentacles) {
      for (let k = 0; k < 6; k++) {
        const ang = (k * Math.PI * 2) / 6;
        const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.012, 0.22, 5), mat);
        tent.position.set(Math.cos(ang) * 0.12, 0.11, Math.sin(ang) * 0.12);
        tent.rotation.set(Math.sin(ang) * 0.35, 0, -Math.cos(ang) * 0.35);
        animal.add(tent);
      }
    }
    animal.scale.setScalar(t.scale || 1);
    return animal;
  }

  if (arch === 'bird') {
    const legH = 0.18 * legScale;
    const bodyY = legH + 0.12;
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), mat);
    body.scale.set(bs[0], bs[1] * 0.9, bs[2] * 0.85);
    body.position.y = bodyY;
    body.castShadow = true;
    animal.add(body);

    // 2 bird legs
    const legGeo = new THREE.CylinderGeometry(0.02, 0.016, legH, 5);
    [0.06, -0.06].forEach((lz) => {
      const leg = new THREE.Mesh(legGeo, mat);
      leg.position.set(0, legH * 0.5, lz);
      animal.add(leg);
    });

    // Neck & head
    const headY = bodyY + 0.12 + 0.1 * neckScale;
    const headX = 0.14 + (neckScale > 1.3 ? 0.06 : 0);
    if (neckScale > 1.1) {
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.14 * neckScale, 6), mat);
      neck.position.set(0.11, (bodyY + headY) * 0.5, 0);
      neck.rotation.z = -0.25;
      animal.add(neck);
    }
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 0), mat);
    head.position.set(headX, headY, 0);
    head.castShadow = true;
    animal.add(head);

    // Beak
    if (t.beak !== 'none') {
      const beakLen = t.beak === 'long' ? 0.18 : t.beak === 'flat' ? 0.12 : 0.09;
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.035, beakLen, 4), mat);
      beak.rotation.z = -Math.PI / 2;
      beak.position.set(headX + 0.09 + beakLen * 0.35, headY - 0.01, 0);
      animal.add(beak);
    }

    // Wings
    const wingSpan = t.wings === 'wide' ? 0.28 : t.wings === 'short' ? 0.12 : 0.2;
    const wingGeo = new THREE.BoxGeometry(0.18, 0.025, wingSpan);
    [-1, 1].forEach((side) => {
      const wing = new THREE.Mesh(wingGeo, mat);
      wing.position.set(-0.02, bodyY + 0.04, side * (0.12 + wingSpan * 0.42));
      wing.rotation.x = side * -0.25;
      animal.add(wing);
    });

    if (t.crest) {
      const crest = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.1, 4), mat);
      crest.position.set(headX - 0.01, headY + 0.1, 0);
      animal.add(crest);
    }
    if (t.tail === 'fan') {
      const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.05, 0.03, 7, 1, false, 0, Math.PI), mat);
      fan.rotation.set(0, Math.PI / 2, Math.PI / 2);
      fan.position.set(-0.2, bodyY + 0.1, 0);
      animal.add(fan);
    }
    animal.scale.setScalar(t.scale || 1);
    return animal;
  }

  if (arch === 'biped') {
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), mat);
    body.scale.set(0.95 * bs[0], 1.25 * bs[1], 0.9 * bs[2]);
    body.position.y = 0.28;
    body.castShadow = true;
    animal.add(body);

    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), mat);
    head.position.set(0.05, 0.5, 0);
    head.castShadow = true;
    animal.add(head);

    const legGeo = new THREE.CylinderGeometry(0.038, 0.03, 0.2, 6);
    [0.08, -0.08].forEach((lz) => {
      const leg = new THREE.Mesh(legGeo, mat);
      leg.position.set(0, 0.1, lz);
      animal.add(leg);
    });
    if (t.tail === 'thick' || t.tail === 'long') {
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.018, 0.28, 6), mat);
      tail.rotation.z = 1.0;
      tail.position.set(-0.18, 0.16, 0);
      animal.add(tail);
    }
    if (t.ears === 'tall' || t.ears === 'round') {
      const earGeo =
        t.ears === 'tall' ? new THREE.ConeGeometry(0.035, 0.16, 5) : new THREE.SphereGeometry(0.045, 7, 7);
      [0.07, -0.07].forEach((ez) => {
        const ear = new THREE.Mesh(earGeo, mat);
        ear.position.set(0.04, 0.62, ez);
        animal.add(ear);
      });
    }
    animal.scale.setScalar(t.scale || 1);
    return animal;
  }

  // Default: quadruped & turtle
  const legH = arch === 'turtle' ? 0.1 : 0.2 * legScale;
  const bodyY = legH + 0.12 * bs[1];
  const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), mat);
  body.scale.set(bs[0], bs[1], bs[2]);
  body.position.y = bodyY;
  body.castShadow = true;
  animal.add(body);

  if (t.shell === 'domed') {
    const shell = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), mat);
    shell.scale.set(1.15, 0.75, 1.05);
    shell.position.y = bodyY + 0.06;
    animal.add(shell);
  } else if (t.shell === 'spiky') {
    for (let s = 0; s < 5; s++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.12, 4), mat);
      spike.position.set(-0.12 + s * 0.06, bodyY + 0.18, (s % 2 === 0 ? 1 : -1) * 0.05);
      animal.add(spike);
    }
  }
  if (t.hump) {
    const hump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), mat);
    hump.position.set(0.02, bodyY + 0.16, 0);
    animal.add(hump);
  }

  const headX = 0.22 * bs[0] + (neckScale > 1.4 ? 0.06 : 0);
  const headY = bodyY + 0.1 + (neckScale - 1) * 0.18;
  if (neckScale > 1.2) {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.22 * neckScale, 6), mat);
    neck.position.set(headX - 0.05, (bodyY + headY) * 0.5, 0);
    neck.rotation.z = -0.3;
    animal.add(neck);
  }

  const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), mat);
  head.position.set(headX, headY, 0);
  head.castShadow = true;
  animal.add(head);

  if (t.mane) {
    const mane = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), mat);
    mane.position.set(headX - 0.04, headY - 0.02, 0);
    animal.add(mane);
  }

  // Ears
  if (t.ears === 'tall') {
    const earGeo = new THREE.ConeGeometry(0.036, 0.18, 5);
    [0.06, -0.06].forEach((ez) => {
      const e = new THREE.Mesh(earGeo, mat);
      e.position.set(headX - 0.02, headY + 0.16, ez);
      animal.add(e);
    });
  } else if (t.ears === 'pointed' || t.ears === 'tufted') {
    const earGeo = new THREE.ConeGeometry(0.04, 0.11, 4);
    [0.065, -0.065].forEach((ez) => {
      const e = new THREE.Mesh(earGeo, mat);
      e.position.set(headX - 0.02, headY + 0.13, ez);
      animal.add(e);
    });
  } else if (t.ears === 'flat') {
    const earGeo = new THREE.BoxGeometry(0.03, 0.18, 0.12);
    [0.14, -0.14].forEach((ez) => {
      const e = new THREE.Mesh(earGeo, mat);
      e.position.set(headX - 0.04, headY, ez);
      animal.add(e);
    });
  } else if (t.ears !== 'none') {
    const earGeo = new THREE.SphereGeometry(0.045, 7, 7);
    [0.075, -0.075].forEach((ez) => {
      const e = new THREE.Mesh(earGeo, mat);
      e.position.set(headX - 0.02, headY + 0.11, ez);
      animal.add(e);
    });
  }

  // Snout / Trunk / Horns / Antlers / Tusks
  if (t.trunk) {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.022, 0.28, 6), mat);
    trunk.rotation.z = 0.45;
    trunk.position.set(headX + 0.14, headY - 0.1, 0);
    animal.add(trunk);
  } else if (t.snout === 'long' || t.snout === 'pointed' || t.snout === 'medium') {
    const len = t.snout === 'long' ? 0.2 : 0.12;
    const snout = new THREE.Mesh(new THREE.ConeGeometry(0.055, len, 5), mat);
    snout.rotation.z = -Math.PI / 2;
    snout.position.set(headX + 0.1 + len * 0.25, headY - 0.02, 0);
    animal.add(snout);
  }

  if (t.horns) {
    const hLen = t.horns === 'wide' ? 0.2 : 0.14;
    const hGeo = new THREE.ConeGeometry(0.028, hLen, 5);
    [0.07, -0.07].forEach((hz) => {
      const horn = new THREE.Mesh(hGeo, mat);
      horn.position.set(headX, headY + 0.14, hz);
      horn.rotation.x = hz > 0 ? 0.45 : -0.45;
      animal.add(horn);
    });
  } else if (t.horn === 'nose') {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.16, 5), mat);
    horn.rotation.z = -0.3;
    horn.position.set(headX + 0.13, headY + 0.06, 0);
    animal.add(horn);
  } else if (t.antlers) {
    const antGeo = new THREE.CylinderGeometry(0.015, 0.02, 0.24, 5);
    [0.07, -0.07].forEach((az) => {
      const ant = new THREE.Mesh(antGeo, mat);
      ant.position.set(headX - 0.02, headY + 0.18, az);
      ant.rotation.x = az > 0 ? 0.4 : -0.4;
      animal.add(ant);
    });
  }

  if (t.tusks) {
    const tuskGeo = new THREE.ConeGeometry(0.018, 0.13, 5);
    [0.05, -0.05].forEach((tz) => {
      const tusk = new THREE.Mesh(tuskGeo, mat);
      tusk.rotation.z = -0.8;
      tusk.position.set(headX + 0.13, headY - 0.06, tz);
      animal.add(tusk);
    });
  }

  // Tail
  if (t.tail && t.tail !== 'none') {
    const tailLen = t.tail === 'long' ? 0.26 : t.tail === 'bushy' ? 0.2 : 0.12;
    const tailR = t.tail === 'bushy' || t.tail === 'thick' ? 0.045 : 0.022;
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(tailR, tailR * 0.5, tailLen, 5), mat);
    tail.rotation.z = 0.9;
    tail.position.set(-0.2 * bs[0] - tailLen * 0.25, bodyY + 0.04, 0);
    animal.add(tail);
  }

  // 4 legs
  const legGeo = new THREE.CylinderGeometry(0.032, 0.025, legH, 6);
  const lx = 0.13 * bs[0];
  const lz = 0.09 * bs[2];
  [
    [lx, legH * 0.5, lz],
    [lx, legH * 0.5, -lz],
    [-lx, legH * 0.5, lz],
    [-lx, legH * 0.5, -lz],
  ].forEach(([x, y, z]) => {
    const leg = new THREE.Mesh(legGeo, mat);
    leg.position.set(x, y, z);
    animal.add(leg);
  });

  animal.scale.setScalar(t.scale || 1);
  return animal;
}

function buildLoopZooRing() {
  const root = new THREE.Group();
  const silver = silverMat(0.18, 0.94, 0xdde4ef);
  const bright = silverMat(0.12, 0.97, 0xf0f4fa);

  const animals = [];
  let currentRadius = 1.05;

  const syncAnimals = (animalNames, now = 0) => {
    // Reset if cleared
    if (animalNames.length < animals.length) {
      animals.forEach((a) => root.remove(a.animal));
      animals.length = 0;
    }

    // Add newly chained animals
    for (let i = animals.length; i < animalNames.length; i++) {
      const name = animalNames[i];
      const animal = buildProceduralAnimal(name, i % 2 === 0 ? silver : bright);
      animal.traverse((child) => {
        if (child.isMesh) child.userData = { animalIndex: i };
      });
      root.add(animal);

      const angle = (i * Math.PI * 2) / Math.max(1, animalNames.length) + 0.35;
      animals.push({
        animal,
        baseAngle: angle,
        pos: new THREE.Vector3(Math.cos(angle) * currentRadius, 0, Math.sin(angle) * currentRadius),
        yaw: -angle - Math.PI / 2,
        stridePhase: i * 1.2,
        jumpStart: now,
        jumpHeight: 0.72,
        onPath: false,
        pathDist: 0,
      });
    }

    // Evenly space all animals around the circle (expanding radius slightly as zoo grows)
    const n = animals.length;
    currentRadius = Math.min(2.1, 0.95 + Math.max(0, n - 4) * 0.1);
    for (let i = 0; i < n; i++) {
      animals[i].baseAngle = (i * Math.PI * 2) / n + 0.35;
    }
  };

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
    syncAnimals,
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
      const orbitAngularSpeed = 1.65 / Math.max(0.5, currentRadius);
      const spin = phase * 2.4 + idleTime * orbitAngularSpeed;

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
          const orbitX = Math.cos(angle) * currentRadius;
          const orbitZ = Math.sin(angle) * currentRadius;
          const dx = orbitX - a.pos.x;
          const dz = orbitZ - a.pos.z;
          const blend = Math.min(1, dt * 4.5);
          const prevX = a.pos.x;
          const prevZ = a.pos.z;
          a.pos.x += dx * blend;
          a.pos.z += dz * blend;
          moveSpeed = Math.hypot(a.pos.x - prevX, a.pos.z - prevZ) / dt;

          steerTowardsYaw(a, -angle - Math.PI / 2, 6);
        }

        a.stridePhase += (followPath ? moveSpeed : Math.max(moveSpeed, 1.35)) * dt * 4.2;
        const walkBounce =
          !followPath || moveSpeed > 0.05 ? Math.abs(Math.sin(a.stridePhase)) * 0.085 : 0;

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
  { center: 0.2, targetX: 2.15, enterFrom: 14 },
  { center: 0.4, targetX: -2.15, enterFrom: -14 },
  { center: 0.6, targetX: 2.15, enterFrom: 14 },
  { center: 0.8, targetX: -2.15, enterFrom: -14 },
];

function StageCanvas({ scrollProgress, loopZooAnimals = [], onNeuroZoomChange }) {
  const containerRef = useRef(null);
  const progressRef = useRef(scrollProgress);
  const loopZooRef = useRef(loopZooAnimals);
  const onNeuroZoomRef = useRef(onNeuroZoomChange);
  const syncLoopZooRef = useRef(null);
  const scheduleRenderRef = useRef(null);
  progressRef.current = scrollProgress;
  loopZooRef.current = loopZooAnimals;
  onNeuroZoomRef.current = onNeuroZoomChange;

  useEffect(() => {
    if (scheduleRenderRef.current) {
      scheduleRenderRef.current();
    }
  }, [scrollProgress]);

  useEffect(() => {
    if (syncLoopZooRef.current) {
      syncLoopZooRef.current(loopZooAnimals);
    }
    if (scheduleRenderRef.current) {
      scheduleRenderRef.current();
    }
  }, [loopZooAnimals]);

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
    const applyCameraWithPitch = (pitchOffset = 0, zoomFactor = 1, zoomWeight = 0) => {
      const baseCamY = isMobile ? 2.4 : 2.35;
      const baseCamZ = isMobile ? 10.2 : 7.6;
      const baseLookY = isMobile ? 0.2 : 1.05;
      const effZoom = 1 + (zoomFactor - 1) * zoomWeight;
      const zoomInT = Math.max(0, Math.min(1, (1 - effZoom) / 0.55));
      const targetCenterX = isMobile ? 0 : STATUE_SLOTS[0].targetX;
      const lookX = targetCenterX * zoomInT;
      const camX = targetCenterX * zoomInT;
      const lookY = baseLookY + ((isMobile ? 0.65 : 0.88) - baseLookY) * zoomInT;
      const dy0 = baseCamY - baseLookY;
      const radius = Math.hypot(dy0, baseCamZ) * effZoom;
      const effElev = Math.atan2(dy0, baseCamZ) + pitchOffset;
      camera.position.set(camX, lookY + Math.sin(effElev) * radius, Math.cos(effElev) * radius);
      camera.lookAt(lookX, lookY, 0);
    };
    const applyCameraLayout = (w) => {
      isMobile = w < 900;
      applyCameraWithPitch(0, 1, 0);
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
    spotLight.shadow.bias = -0.0005;
    spotLight.shadow.normalBias = 0.025;
    scene.add(spotLight, spotLight.target);

    const rimLight = new THREE.DirectionalLight(0x9fb8db, 1.75);
    rimLight.position.set(-5, 4, -5);
    const ambient = new THREE.AmbientLight(0xd8e2f0, 0.38);
    scene.add(rimLight, ambient);

    const statues = [
      buildNeuroCraftPlayer(),
      buildVHDECore(),
      buildVoxelExplosion(isMobile),
      buildLoopZooRing(),
    ];
    statues.forEach((s) => scene.add(s.root));
    statues[3].syncAnimals(loopZooRef.current, 0);

    let rafId = null;
    let voxelStartTime = null;
    let activeStatueIdx = -1;
    const clock = new THREE.Clock();

    syncLoopZooRef.current = (names) => {
      statues[3].syncAnimals(names, clock.getElapsedTime());
    };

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
    let neuroPitch = 0;
    let neuroPitchTarget = 0;
    let neuroZoom = 1;
    let neuroZoomTarget = 1;
    let lastReportedZoomFade = 0;
    let gestureStartZoom = 1;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    const neuroPointer = {
      down: false,
      dragging: false,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
    };

    const renderFrame = () => {
      rafId = null;
      const p = progressRef.current;
      const idleTime = clock.getElapsedTime();
      let activeSpotX = 0;
      let activeWeight = 0;
      let anyVisible = false;
      let bestIdx = -1;
      let neuroWeight = 0;
      const halfWindow = 0.105;

      statues.forEach((statue, i) => {
        const slot = STATUE_SLOTS[i];
        const dist = p - slot.center;
        const absDist = Math.abs(dist);

        if (absDist > halfWindow * 1.35) {
          statue.root.visible = false;
          if (i === 0) {
            statue.resetOrbit();
            neuroPitch = 0;
            neuroPitchTarget = 0;
            neuroZoom = 1;
            neuroZoomTarget = 1;
          } else if (i === 2) {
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
        statue.root.position.y = isMobile ? (i === 3 ? 0.85 : i === 0 ? 0.45 : 0) : 0;
        statue.root.position.z = -Math.abs(slideOffset) * 1.8;
        statue.root.scale.setScalar(isMobile ? (i === 3 ? 0.78 : i === 0 ? 0.68 : 1) : 1);

        // Animate on entry (-1 -> 0), then continue with slow-motion idle
        const entryPhase = Math.max(-1, Math.min(0, norm * 1.35));
        let settleProgress = 0;
        if (i === 2) {
          if (voxelStartTime === null) voxelStartTime = idleTime;
          settleProgress = Math.min(1, (idleTime - voxelStartTime) / 10);
        }
        statue.setPose(entryPhase, idleTime, settleProgress, camera.position);

        const weight = Math.max(0, 1 - absDist / halfWindow);
        if (i === 0) neuroWeight = weight;
        if (weight > activeWeight) {
          activeWeight = weight;
          activeSpotX = x;
          bestIdx = i;
        }
      });

      activeStatueIdx = activeWeight > 0.35 ? bestIdx : -1;
      if (activeStatueIdx !== 0) {
        neuroPitchTarget *= 0.9;
        neuroZoomTarget += (1 - neuroZoomTarget) * 0.12;
      }
      neuroPitch += (neuroPitchTarget - neuroPitch) * 0.18;
      neuroZoom += (neuroZoomTarget - neuroZoom) * 0.22;
      applyCameraWithPitch(neuroPitch * neuroWeight, neuroZoom, neuroWeight);

      const effZoomNow = 1 + (neuroZoom - 1) * neuroWeight;
      const rawFade = Math.max(0, Math.min(1, (0.94 - effZoomNow) / 0.3));
      const zoomFade = rawFade < 0.005 ? 0 : rawFade > 0.995 ? 1 : rawFade;
      if (
        Math.abs(zoomFade - lastReportedZoomFade) > 0.004 ||
        ((zoomFade === 0 || zoomFade === 1) && zoomFade !== lastReportedZoomFade)
      ) {
        lastReportedZoomFade = zoomFade;
        if (onNeuroZoomRef.current) onNeuroZoomRef.current(zoomFade);
      }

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
      const spotMax = bestIdx === 0 ? 48 : 82;
      spotLight.intensity = (bestIdx === 0 ? 14 : 18) + activeWeight * spotMax;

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

    const runNeuroCraftClick = (e) => {
      const now = clock.getElapsedTime();
      updatePointerNdc(e);
      raycaster.setFromCamera(pointerNdc, camera);
      if (statues[0].playerRig.visible) {
        const limbHits = raycaster.intersectObjects(statues[0].playerParts, true);
        if (limbHits.length > 0) {
          const hit = limbHits[0];
          const part = hit.object.userData?.part || 'torso';
          worldPos.copy(hit.point);
          statues[0].playerRig.worldToLocal(worldPos);
          statues[0].triggerRagdoll(now, part, worldPos.x);
          scheduleRender();
          return;
        }
        const proxyHits = raycaster.intersectObjects(statues[0].playerProxy, false);
        if (proxyHits.length > 0) {
          worldPos.copy(proxyHits[0].point);
          statues[0].playerRig.worldToLocal(worldPos);
          statues[0].triggerRagdoll(now, 'torso', worldPos.x);
          scheduleRender();
          return;
        }
      }
      const cabinHits = raycaster
        .intersectObjects(statues[0].cabinMeshes, false)
        .filter((h) => h.object.visible);
      if (cabinHits.length > 0) {
        statues[0].breakCabinBlock(cabinHits[0].object, now);
        scheduleRender();
        return;
      }
      const signHits = raycaster
        .intersectObjects(statues[0].signMeshes, false)
        .filter((h) => h.object.parent && h.object.parent.visible);
      if (signHits.length > 0) {
        statues[0].breakSign(signHits[0].object, now);
        scheduleRender();
        return;
      }
      const terrainHits = raycaster.intersectObjects(statues[0].terrainMeshes, false);
      if (terrainHits.length > 0) {
        worldPos.copy(terrainHits[0].point);
        statues[0].root.worldToLocal(worldPos);
        statues[0].dropTNT(worldPos, now);
        scheduleRender();
      }
    };

    const handlePointerDown = (e) => {
      if (activeStatueIdx === -1) return;
      const now = clock.getElapsedTime();
      updatePointerNdc(e);

      if (activeStatueIdx === 0) {
        // NeuroCraft: drag >= 6px orbits diorama; clean tap triggers ragdoll / block break / TNT
        neuroPointer.down = true;
        neuroPointer.dragging = false;
        neuroPointer.startX = e.clientX;
        neuroPointer.startY = e.clientY;
        neuroPointer.lastX = e.clientX;
        neuroPointer.lastY = e.clientY;
        renderer.domElement.style.touchAction = 'none';
      } else if (activeStatueIdx === 1) {
        // VHDE: click D-pad buttons or slide switches -> control 7SD & LEDs
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(statues[1].interactiveMeshes, false);
        if (hits.length > 0) {
          statues[1].handleInteract(hits[0].object, now);
          scheduleRender();
        }
      } else if (activeStatueIdx === 2) {
        // Voxel Destruction: clicking any intact voxel on The Thinker explodes that local chunk
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObject(statues[2].instancedMesh, false);
        if (hits.length > 0 && !statues[2].isCubeExploded(hits[0].instanceId)) {
          worldPos.copy(hits[0].point);
          statues[2].root.worldToLocal(worldPos);
          statues[2].triggerChunkExplosion(worldPos, now);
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
      if (neuroPointer.down && activeStatueIdx === 0) {
        const dx = e.clientX - neuroPointer.lastX;
        const dy = e.clientY - neuroPointer.lastY;
        const moved = Math.hypot(e.clientX - neuroPointer.startX, e.clientY - neuroPointer.startY);
        if (!neuroPointer.dragging && moved >= 6) {
          neuroPointer.dragging = true;
          statues[0].setOrbitDragging(true);
          renderer.domElement.style.cursor = 'grabbing';
        }
        if (neuroPointer.dragging) {
          statues[0].orbitBy(dx);
          const maxPitch = isMobile ? 0.45 : 0.58;
          neuroPitchTarget = Math.max(-0.08, Math.min(maxPitch, neuroPitchTarget + dy * 0.005));
          neuroPointer.lastX = e.clientX;
          neuroPointer.lastY = e.clientY;
          scheduleRender();
        }
      } else if (isDrawingLoop && activeStatueIdx === 3) {
        updatePointerNdc(e);
        raycaster.setFromCamera(pointerNdc, camera);
        floorPlane.constant = isMobile ? -0.85 : 0;
        if (raycaster.ray.intersectPlane(floorPlane, dragHitPoint)) {
          statues[3].root.worldToLocal(dragHitPoint);
          statues[3].extendPath(dragHitPoint.x, dragHitPoint.z);
          scheduleRender();
        }
      }
    };

    const handlePointerUp = (e) => {
      renderer.domElement.style.touchAction = 'pan-y';
      if (neuroPointer.down) {
        const wasDragging = neuroPointer.dragging;
        neuroPointer.down = false;
        neuroPointer.dragging = false;
        statues[0].setOrbitDragging(false);
        renderer.domElement.style.cursor = 'pointer';
        if (!wasDragging && e && e.type !== 'pointercancel' && activeStatueIdx === 0) {
          runNeuroCraftClick(e);
        }
        scheduleRender();
      }
      if (isDrawingLoop) {
        isDrawingLoop = false;
        statues[3].finishPath(clock.getElapsedTime(), loopClickedIdx);
        loopClickedIdx = -1;
        renderer.domElement.style.cursor = 'pointer';
        scheduleRender();
      }
    };

    const handleWheel = (e) => {
      if (activeStatueIdx === 0 && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        neuroZoomTarget = Math.max(
          0.35,
          Math.min(1.25, neuroZoomTarget * Math.exp(e.deltaY * 0.006))
        );
        scheduleRender();
      }
    };

    const handleGestureStart = (e) => {
      if (activeStatueIdx === 0) {
        e.preventDefault();
        gestureStartZoom = neuroZoomTarget;
      }
    };

    const handleGestureChange = (e) => {
      if (activeStatueIdx === 0) {
        e.preventDefault();
        neuroZoomTarget = Math.max(
          0.35,
          Math.min(1.25, gestureStartZoom / Math.max(0.25, e.scale))
        );
        scheduleRender();
      }
    };

    const getTouchPinchDist = (touches) =>
      Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
      );

    const handleTouchStart = (e) => {
      if (activeStatueIdx === 0 && e.touches.length === 2) {
        e.preventDefault();
        neuroPointer.down = false;
        neuroPointer.dragging = false;
        statues[0].setOrbitDragging(false);
        pinchStartDist = Math.max(10, getTouchPinchDist(e.touches));
        pinchStartZoom = neuroZoomTarget;
      }
    };

    const handleTouchMove = (e) => {
      if (activeStatueIdx === 0 && e.touches.length === 2) {
        e.preventDefault();
        if (pinchStartDist > 0) {
          const dist = Math.max(10, getTouchPinchDist(e.touches));
          neuroZoomTarget = Math.max(
            0.35,
            Math.min(1.25, pinchStartZoom * (pinchStartDist / dist))
          );
          scheduleRender();
        }
      }
    };

    const handleTouchEnd = (e) => {
      if (e.touches.length < 2) {
        pinchStartDist = 0;
      }
    };

    renderer.domElement.style.cursor = 'pointer';
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('touchstart', handleTouchStart, { passive: false });
    renderer.domElement.addEventListener('touchmove', handleTouchMove, { passive: false });
    renderer.domElement.addEventListener('touchend', handleTouchEnd);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('gesturestart', handleGestureStart, { passive: false });
    window.addEventListener('gesturechange', handleGestureChange, { passive: false });
    window.addEventListener('gestureend', handleGestureChange, { passive: false });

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
      renderer.domElement.removeEventListener('touchstart', handleTouchStart);
      renderer.domElement.removeEventListener('touchmove', handleTouchMove);
      renderer.domElement.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('gesturestart', handleGestureStart);
      window.removeEventListener('gesturechange', handleGestureChange);
      window.removeEventListener('gestureend', handleGestureChange);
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
