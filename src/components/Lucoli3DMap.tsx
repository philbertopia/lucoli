"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Plus, Minus } from "lucide-react";
import blockData from "@/data/redhook-block.json";

type CameraPresetKey = "overview";

interface CameraPreset {
  key: CameraPresetKey;
  label: string;
  tip: string;
  position: [number, number, number];
  target: [number, number, number];
}

// Compute exact geometric center of Lucoli (excluding duplicate closing vertex)
const lucoliBldg = blockData.buildings.find((b) => b.isLucoli);
const lucoliUniquePts = lucoliBldg ? lucoliBldg.points.slice(0, -1) : [[0, 0]];
const LUCOLI_CX =
  lucoliUniquePts.reduce((s, p) => s + p[0], 0) / lucoliUniquePts.length;
const LUCOLI_CZ =
  lucoliUniquePts.reduce((s, p) => s + p[1], 0) / lucoliUniquePts.length;

const LUCOLI_ANCHOR = new THREE.Vector3(LUCOLI_CX, 9.5, LUCOLI_CZ);

// 1 unit = 1 meter, centered near Lucoli
const CAMERA_PRESETS: CameraPreset[] = [
  {
    key: "overview",
    label: "Center",
    tip: "True-to-scale Red Hook Village—follow the glowing route off US Route 9 into the parking courtyard behind Misto Eats.",
    position: [-118, 104, -76],
    target: [-12, 2, 2],
  },
];

function createPolygonShape(points: number[][]): THREE.Shape {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], -points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], -points[i][1]);
  }
  shape.closePath();
  return shape;
}

/** High-DPI, auto-measured street decal lying flat on road asphalt */
function createRoadSignDecal(
  text: string,
  options?: { color?: string; bgColor?: string; heightMeters?: number }
): THREE.Mesh {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const font = "700 54px Georgia, serif";
  let textWidth = 600;
  if (ctx) {
    ctx.font = font;
    textWidth = ctx.measureText(text).width;
  }

  const padX = 72;
  const cw = Math.max(256, Math.ceil(textWidth + padX * 2));
  const ch = 128;
  canvas.width = cw;
  canvas.height = ch;

  if (ctx) {
    ctx.clearRect(0, 0, cw, ch);
    if (options?.bgColor) {
      ctx.fillStyle = options.bgColor;
      ctx.fillRect(0, 12, cw, ch - 24);
      ctx.strokeStyle = "rgba(200, 169, 110, 0.55)";
      ctx.lineWidth = 3;
      ctx.strokeRect(2, 14, cw - 4, ch - 28);
    }
    ctx.font = font;
    ctx.fillStyle = options?.color ?? "#f4ede0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cw / 2, ch / 2 + 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  const hM = options?.heightMeters ?? 7.5;
  const wM = hM * (cw / ch);

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(wM, hM),
    new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/** Compact, upright architectural micro-sign on a thin brass stem */
function createBuildingMicroSign(
  text: string,
  x: number,
  roofY: number,
  z: number
): THREE.Group {
  const group = new THREE.Group();

  const stemHeight = 2.6;
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, stemHeight, 8),
    new THREE.MeshBasicMaterial({
      color: "#c8a96e",
      transparent: true,
      opacity: 0.75,
    })
  );
  stem.position.set(x, roofY + stemHeight / 2, z);
  group.add(stem);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const font = "600 44px Georgia, serif";
  let textWidth = 360;
  if (ctx) {
    ctx.font = font;
    textWidth = ctx.measureText(text).width;
  }

  const padX = 48;
  const cw = Math.max(220, Math.ceil(textWidth + padX * 2));
  const ch = 104;
  canvas.width = cw;
  canvas.height = ch;

  if (ctx) {
    ctx.fillStyle = "rgba(23, 18, 15, 0.9)";
    ctx.fillRect(0, 0, cw, ch);
    ctx.strokeStyle = "rgba(200, 169, 110, 0.75)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, cw - 4, ch - 4);

    ctx.font = font;
    ctx.fillStyle = "#faf5eb";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cw / 2, ch / 2 + 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: true,
    })
  );
  const worldH = 3.8;
  const worldW = worldH * (cw / ch);
  sprite.scale.set(worldW, worldH, 1);
  sprite.position.set(x, roofY + stemHeight + worldH / 2, z);
  group.add(sprite);

  return group;
}

/** Low-poly parked car silhouette for courtyard realism */
function createParkedCar(color: string): THREE.Group {
  const car = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.85, 4.1),
    new THREE.MeshStandardMaterial({ color, roughness: 0.65 })
  );
  body.position.y = 0.5;
  body.castShadow = true;
  car.add(body);

  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.65, 0.65, 2.1),
    new THREE.MeshStandardMaterial({ color: "#221c18", roughness: 0.5 })
  );
  cabin.position.set(0, 1.15, -0.15);
  cabin.castShadow = true;
  car.add(cabin);

  return car;
}

/** Zebra crosswalk helper */
function createCrosswalk(
  x: number,
  z: number,
  rotY: number,
  width = 11.5
): THREE.Group {
  const group = new THREE.Group();
  const stripeMat = new THREE.MeshBasicMaterial({
    color: "#f4ede0",
    transparent: true,
    opacity: 0.82,
  });
  for (let offset = -width / 2 + 1; offset <= width / 2 - 1; offset += 1.65) {
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.04, 2.8),
      stripeMat
    );
    stripe.position.set(offset, 0, 0);
    group.add(stripe);
  }
  group.position.set(x, 0.43, z);
  group.rotation.y = rotY;
  return group;
}

/** Custom true-to-life 3D architectural model of Lucoli (7476 S Broadway) */
function createLucoliBuilding(): THREE.Group {
  const group = new THREE.Group();

  // Long axis ~15.8m (Z), depth ~6.6m (X), front facade facing -X (parking lot)
  const lenZ = 15.8;
  const depthX = 6.6;
  const wallH = 3.2;

  const sidingMat = new THREE.MeshStandardMaterial({
    color: "#b4c0c2", // Pale sage-grey clapboard siding
    roughness: 0.82,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: "#f2efe9", // Crisp white trim
    roughness: 0.7,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: "#232326", // Dark charcoal shingled roof
    roughness: 0.88,
  });
  const windowMat = new THREE.MeshStandardMaterial({
    color: "#2b211a",
    emissive: "#ff9b42",
    emissiveIntensity: 0.55,
    roughness: 0.3,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: "#c8ccd1", // Brushed stainless chimney flues
    metalness: 0.75,
    roughness: 0.3,
  });

  // 1. Main Building Body
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(depthX, wallH, lenZ),
    sidingMat
  );
  body.position.y = wallH / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Subtle white horizontal fascia & corner trim
  const fascia = new THREE.Mesh(
    new THREE.BoxGeometry(depthX + 0.35, 0.24, lenZ + 0.35),
    trimMat
  );
  fascia.position.y = wallH;
  group.add(fascia);

  // 2. Main Gabled Roof (triangular prism extruded along Z)
  const roofH = 1.9;
  const overhang = 0.45;
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-(depthX / 2 + overhang), 0);
  roofShape.lineTo(0, roofH);
  roofShape.lineTo(depthX / 2 + overhang, 0);
  roofShape.closePath();

  const mainRoofGeo = new THREE.ExtrudeGeometry(roofShape, {
    depth: lenZ + overhang * 2,
    bevelEnabled: false,
  });
  const mainRoof = new THREE.Mesh(mainRoofGeo, roofMat);
  mainRoof.position.set(0, wallH, -(lenZ / 2 + overhang));
  mainRoof.castShadow = true;
  group.add(mainRoof);

  // 3. Front Cross-Gable Peak over Entrance (facing -X into parking lot)
  const gableW = 4.6;
  const gableH = 1.6;
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-gableW / 2, 0);
  gableShape.lineTo(0, gableH);
  gableShape.lineTo(gableW / 2, 0);
  gableShape.closePath();

  const crossGable = new THREE.Mesh(
    new THREE.ExtrudeGeometry(gableShape, { depth: 3.8, bevelEnabled: false }),
    sidingMat
  );
  crossGable.rotation.y = -Math.PI / 2;
  crossGable.position.set(-0.2, wallH, -1.8);
  crossGable.castShadow = true;
  group.add(crossGable);

  // Dark roof cap on cross-gable
  const gableRoof = new THREE.Mesh(
    new THREE.ExtrudeGeometry(gableShape, { depth: 4.1, bevelEnabled: false }),
    roofMat
  );
  gableRoof.rotation.y = -Math.PI / 2;
  gableRoof.scale.set(1.08, 1.08, 1);
  gableRoof.position.set(-0.05, wallH + 0.08, -1.8);
  gableRoof.castShadow = true;
  group.add(gableRoof);

  // Dark LUCOLI sculptural sign plaque in the front gable
  const signPlaque = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.55, 2.2),
    new THREE.MeshStandardMaterial({ color: "#1c1815", roughness: 0.6 })
  );
  signPlaque.position.set(-depthX / 2 - 0.12, wallH + 0.45, -1.8);
  group.add(signPlaque);

  // 4. Bright Yellow Front Door (Signature Landmark)
  const doorFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 2.35, 1.4),
    trimMat
  );
  doorFrame.position.set(-depthX / 2 - 0.04, 1.18, -1.8);
  group.add(doorFrame);

  const yellowDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 2.15, 1.1),
    new THREE.MeshStandardMaterial({ color: "#e2b224", roughness: 0.45 })
  );
  yellowDoor.position.set(-depthX / 2 - 0.06, 1.08, -1.8);
  group.add(yellowDoor);

  // 5. White-Framed Storefront Picture Windows (Warm Oven Glow Inside)
  const windowZPositions = [-5.2, 1.5, 4.4];
  for (const wz of windowZPositions) {
    const wFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 1.75, 2.35),
      trimMat
    );
    wFrame.position.set(-depthX / 2 - 0.03, 1.45, wz);
    group.add(wFrame);

    const wGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 1.5, 2.1),
      windowMat
    );
    wGlass.position.set(-depthX / 2 - 0.04, 1.45, wz);
    group.add(wGlass);
  }

  // Wooden bench in front of right windows
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.5, 2.6),
    new THREE.MeshStandardMaterial({ color: "#5c4938", roughness: 0.85 })
  );
  bench.position.set(-depthX / 2 - 0.55, 0.25, 3.0);
  bench.castShadow = true;
  group.add(bench);

  // Red "BRICK OVEN" accent sign on left wall
  const brickOvenSign = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.55, 1.6),
    new THREE.MeshStandardMaterial({ color: "#9c3219", roughness: 0.5 })
  );
  brickOvenSign.position.set(-depthX / 2 - 0.08, 2.2, -6.2);
  group.add(brickOvenSign);

  // 6. Two Brushed Stainless-Steel Brick-Oven Chimney Stacks
  for (const cz of [1.8, 4.5]) {
    const stack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 2.2, 12),
      steelMat
    );
    stack.position.set(0.4, wallH + roofH + 0.4, cz);
    stack.castShadow = true;
    group.add(stack);

    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.14, 12),
      steelMat
    );
    cap.position.set(0.4, wallH + roofH + 1.55, cz);
    group.add(cap);
  }

  return group;
}

/** Find midpoint & readable plane rotation.z along a named OSM road */
function getRoadPlacement(
  roadName: string
): { x: number; z: number; rotZ: number } | null {
  const matches = blockData.roads.filter((r) => r.name === roadName);
  if (matches.length === 0) return null;

  let bestSeg: { x: number; z: number; dx: number; dz: number; d: number } | null =
    null;

  for (const road of matches) {
    for (let i = 0; i < road.points.length - 1; i++) {
      const [x1, z1] = road.points[i];
      const [x2, z2] = road.points[i + 1];
      const len = Math.hypot(x2 - x1, z2 - z1);
      if (len < 12) continue;
      const mx = (x1 + x2) / 2;
      const mz = (z1 + z2) / 2;
      const d = Math.hypot(mx, mz);
      if (!bestSeg || d < bestSeg.d) {
        bestSeg = { x: mx, z: mz, dx: x2 - x1, dz: z2 - z1, d };
      }
    }
  }

  if (!bestSeg) return null;
  let rotZ = -Math.atan2(bestSeg.dz, bestSeg.dx);
  while (rotZ > Math.PI / 2) rotZ -= Math.PI;
  while (rotZ < -Math.PI / 2) rotZ += Math.PI;
  return { x: bestSeg.x, z: bestSeg.z, rotZ };
}

export default function Lucoli3DMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lucoliLabelRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const presetGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
  } | null>(null);

  const [activePreset, setActivePreset] = useState<CameraPresetKey>("overview");

  const applyPreset = (preset: CameraPreset) => {
    setActivePreset(preset.key);
    presetGoalRef.current = {
      pos: new THREE.Vector3(...preset.position),
      target: new THREE.Vector3(...preset.target),
    };
  };

  const adjustZoom = (factor: number) => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!camera || !controls) return;
    presetGoalRef.current = null;

    const offset = camera.position.clone().sub(controls.target);
    const currentDist = offset.length();
    const nextDist = THREE.MathUtils.clamp(currentDist * factor, 32, 210);
    offset.setLength(nextDist);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 460;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#140f0c");
    scene.fog = new THREE.Fog("#140f0c", 230, 440);

    // Camera
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.5, 650);
    camera.position.set(...CAMERA_PRESETS[0].position);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(-14, 2, 6);
    controls.enableZoom = false; // Never hijack page scroll
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = 1.24;
    controls.update();
    controlsRef.current = controls;

    // Lighting
    const hemiLight = new THREE.HemisphereLight("#faeed9", "#2a2019", 1.08);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#fff2da", 1.55);
    sunLight.position.set(85, 125, 75);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 340;
    sunLight.shadow.camera.left = -180;
    sunLight.shadow.camera.right = 180;
    sunLight.shadow.camera.top = 180;
    sunLight.shadow.camera.bottom = -180;
    scene.add(sunLight);

    // Warm brick-oven glow centered accurately on Lucoli
    const ovenGlow = new THREE.PointLight("#ff703d", 42, 30, 1.5);
    ovenGlow.position.set(LUCOLI_CX, 7, LUCOLI_CZ);
    scene.add(ovenGlow);

    // Architectural Village Turf Ground
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(560, 560),
      new THREE.MeshStandardMaterial({ color: "#1e261a", roughness: 0.96 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(400, 40, "#9a7b3e", "#2b3324");
    grid.position.y = 0.03;
    (grid.material as THREE.Material).opacity = 0.18;
    (grid.material as THREE.Material).transparent = true;
    scene.add(grid);

    // Pond Behind Red Hook Public Library + Soft Shoreline Rim
    const pondPoints = [
      [-42, 92],
      [-5, 84],
      [24, 108],
      [38, 142],
      [12, 168],
      [-24, 172],
      [-48, 138],
    ];
    const shoreShape = new THREE.Shape();
    shoreShape.moveTo(-46, -89);
    shoreShape.quadraticCurveTo(-5, -80, 27, -106);
    shoreShape.quadraticCurveTo(42, -142, 14, -171);
    shoreShape.quadraticCurveTo(-26, -175, -52, -138);
    shoreShape.closePath();

    const shoreMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shoreShape, { depth: 0.06, bevelEnabled: false }),
      new THREE.MeshStandardMaterial({ color: "#2b3826", roughness: 0.95 })
    );
    shoreMesh.rotation.x = -Math.PI / 2;
    shoreMesh.position.y = 0.02;
    scene.add(shoreMesh);

    const pondShape = new THREE.Shape();
    pondShape.moveTo(pondPoints[0][0], -pondPoints[0][1]);
    pondShape.quadraticCurveTo(-5, -84, 24, -108);
    pondShape.quadraticCurveTo(38, -142, 12, -168);
    pondShape.quadraticCurveTo(-24, -172, -48, -138);
    pondShape.closePath();

    const pondMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(pondShape, { depth: 0.1, bevelEnabled: false }),
      new THREE.MeshStandardMaterial({
        color: "#1b343b",
        roughness: 0.25,
        metalness: 0.18,
      })
    );
    pondMesh.rotation.x = -Math.PI / 2;
    pondMesh.position.y = 0.05;
    pondMesh.receiveShadow = true;
    scene.add(pondMesh);

    // 1. Render Named External Parking Lots (KeyBank, Municipal) + ONE Unified Courtyard Lot
    const parkingMat = new THREE.MeshStandardMaterial({
      color: "#3a322b",
      roughness: 0.92,
    });
    for (const lot of blockData.parking) {
      if (lot.points.length < 3) continue;
      // Skip the partial unnamed OSM courtyard lot; we render the unified courtyard below
      const isPartialCourtyard = lot.points.some(
        (pt) => Math.abs(pt[0] - -17.72) < 1 && Math.abs(pt[1] - -0.47) < 1
      );
      if (isPartialCourtyard) continue;

      const shape = createPolygonShape(lot.points);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.14,
        bevelEnabled: false,
      });
      const mesh = new THREE.Mesh(geo, parkingMat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.06;
      mesh.receiveShadow = true;

      const edges = new THREE.EdgesGeometry(geo);
      const border = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: "#9a7b3e",
          transparent: true,
          opacity: 0.4,
        })
      );
      mesh.add(border);
      scene.add(mesh);
    }

    // Single unified courtyard parking lot (front apron + rear courtyard, zero overlap/seams)
    const unifiedCourtyardPts = [
      [-30.59, 27.04],
      [-31.5, 23.0],
      [-23.2, -9.6],
      [-20.4, -14.6],
      [-4.0, -24.5],
      [8.5, -16.0],
      [10.0, -6.5],
      [16.92, 15.5],
      [10.46, 29.31],
      [40.74, 43.27],
      [20.19, 86.61],
      [2.38, 77.89],
      [16.82, 48.91],
    ];
    const courtyardShape = createPolygonShape(unifiedCourtyardPts);
    const courtyardGeo = new THREE.ExtrudeGeometry(courtyardShape, {
      depth: 0.14,
      bevelEnabled: false,
    });
    const courtyardMesh = new THREE.Mesh(courtyardGeo, parkingMat);
    courtyardMesh.rotation.x = -Math.PI / 2;
    courtyardMesh.position.y = 0.06;
    courtyardMesh.receiveShadow = true;

    const courtyardBorder = new THREE.LineSegments(
      new THREE.EdgesGeometry(courtyardGeo),
      new THREE.LineBasicMaterial({
        color: "#9a7b3e",
        transparent: true,
        opacity: 0.4,
      })
    );
    courtyardMesh.add(courtyardBorder);
    scene.add(courtyardMesh);

    // Properly aligned (-0.52 rad) parking stalls & parked cars in front of Lucoli
    const frontStalls = new THREE.Group();
    frontStalls.position.set(-14.5, 0.22, 4.5);
    frontStalls.rotation.y = -0.52;
    const stallLineMat = new THREE.MeshBasicMaterial({
      color: "#f4ede0",
      transparent: true,
      opacity: 0.72,
    });
    const carColors = ["#c8bfb2", "#4d555e", "#7a6f64", "#4b5945"];
    for (let i = 0, z = -9; z <= 9; z += 3.6, i++) {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(4.4, 0.04, 0.2),
        stallLineMat
      );
      line.position.set(0, 0, z);
      frontStalls.add(line);

      if (i % 2 === 0 && z < 8) {
        const car = createParkedCar(carColors[i % carColors.length]);
        car.position.set(0, 0, z + 1.8);
        car.rotation.y = Math.PI / 2;
        frontStalls.add(car);
      }
    }
    scene.add(frontStalls);

    // South courtyard parking row (near FullCity Consulting)
    const southStalls = new THREE.Group();
    southStalls.position.set(0, 0.22, 36);
    southStalls.rotation.y = -0.45;
    for (let j = 0; j < 4; j++) {
      const car = createParkedCar(carColors[(j + 1) % carColors.length]);
      car.position.set(j * 4.2, 0, 0);
      southStalls.add(car);
    }
    scene.add(southStalls);

    // 2. Render Real Red Hook Roads + Sidewalks
    const majorRoadMat = new THREE.MeshStandardMaterial({
      color: "#574e45",
      roughness: 0.85,
    });
    const sidewalkMat = new THREE.MeshStandardMaterial({
      color: "#766c60",
      roughness: 0.9,
    });
    const minorRoadMat = new THREE.MeshStandardMaterial({
      color: "#473e37",
      roughness: 0.88,
    });
    const serviceRoadMat = new THREE.MeshStandardMaterial({
      color: "#3f3730",
      roughness: 0.9,
    });
    const curbLineMat = new THREE.MeshBasicMaterial({
      color: "#c8a96e",
      transparent: true,
      opacity: 0.45,
    });
    const centerStripeMat = new THREE.MeshBasicMaterial({
      color: "#e6c373",
      transparent: true,
      opacity: 0.9,
    });

    for (const road of blockData.roads) {
      const pts = road.points;
      const isMajor =
        road.highway === "trunk" ||
        road.highway === "primary" ||
        road.highway === "secondary";
      const isService = road.highway === "service";
      const rMat = isMajor
        ? majorRoadMat
        : isService
          ? serviceRoadMat
          : minorRoadMat;
      const roadHeight = isMajor ? 0.36 : isService ? 0.18 : 0.28;
      const roadY = roadHeight / 2 + 0.06;

      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, z1] = pts[i];
        const [x2, z2] = pts[i + 1];
        const dx = x2 - x1;
        const dz = z2 - z1;
        const len = Math.hypot(dx, dz);
        if (len < 0.2) continue;

        const angle = Math.atan2(dx, dz);
        const mx = (x1 + x2) / 2;
        const mz = (z1 + z2) / 2;

        // Raised stone sidewalk skirt under major roads
        if (isMajor) {
          const sw = new THREE.Mesh(
            new THREE.BoxGeometry(road.width + 3.2, 0.24, len),
            sidewalkMat
          );
          sw.position.set(mx, 0.14, mz);
          sw.rotation.y = angle;
          sw.receiveShadow = true;
          scene.add(sw);
        }

        const seg = new THREE.Mesh(
          new THREE.BoxGeometry(road.width, roadHeight, len),
          rMat
        );
        seg.position.set(mx, roadY, mz);
        seg.rotation.y = angle;
        seg.receiveShadow = true;
        scene.add(seg);

        const joint = new THREE.Mesh(
          new THREE.CylinderGeometry(
            road.width / 2,
            road.width / 2,
            roadHeight,
            16
          ),
          rMat
        );
        joint.position.set(x1, roadY, z1);
        joint.receiveShadow = true;
        scene.add(joint);

        if (isMajor) {
          const centerLine = new THREE.Mesh(
            new THREE.BoxGeometry(0.45, roadHeight + 0.04, len),
            centerStripeMat
          );
          centerLine.position.set(mx, roadY, mz);
          centerLine.rotation.y = angle;
          scene.add(centerLine);

          const curbOffset = road.width / 2 - 0.18;
          const nx = Math.cos(angle) * curbOffset;
          const nz = -Math.sin(angle) * curbOffset;
          for (const side of [-1, 1]) {
            const curb = new THREE.Mesh(
              new THREE.BoxGeometry(0.28, roadHeight + 0.03, len),
              curbLineMat
            );
            curb.position.set(mx + nx * side, roadY, mz + nz * side);
            curb.rotation.y = angle;
            scene.add(curb);
          }
        }
      }
    }

    // White Crosswalks at Key Route 9 Intersections (from Google Maps Screenshot)
    scene.add(createCrosswalk(-5.5, -86, -0.52, 11.5)); // Route 9 & Market St
    scene.add(createCrosswalk(10.5, -96, 1.25, 9.5)); // E. Market St crosswalk
    scene.add(createCrosswalk(-59, -7, -0.52, 11.5)); // Route 9 at Burnett & White

    // Miniature Traffic Signal at Route 9 & Market St (NY-199)
    const signalGroup = new THREE.Group();
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.28, 7.2, 8),
      new THREE.MeshStandardMaterial({ color: "#2b2623", metalness: 0.5 })
    );
    pole.position.y = 3.6;
    pole.castShadow = true;
    signalGroup.add(pole);

    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.22, 0.22),
      new THREE.MeshStandardMaterial({ color: "#2b2623", metalness: 0.5 })
    );
    arm.position.set(-3.2, 6.8, 0);
    signalGroup.add(arm);

    const signalHead = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 1.6, 0.7),
      new THREE.MeshStandardMaterial({ color: "#1c1815" })
    );
    signalHead.position.set(-4.8, 6.1, 0);
    signalGroup.add(signalHead);

    const amberLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 8, 8),
      new THREE.MeshBasicMaterial({ color: "#f5b041" })
    );
    amberLamp.position.set(-4.8, 6.1, 0.36);
    signalGroup.add(amberLamp);

    signalGroup.position.set(6, 0.2, -90);
    scene.add(signalGroup);

    // 3. Animated 3D Navigation Routes from US Route 9
    const routeSouthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-63.8, 0.42, -0.6),
      new THREE.Vector3(-56.1, 0.42, 3.8),
      new THREE.Vector3(-21.7, 0.42, 23.5),
      new THREE.Vector3(-8.5, 0.42, 4.5),
      new THREE.Vector3(-4.5, 0.42, -1.0),
    ]);
    const routeNorthCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-42.5, 0.42, -32.0),
      new THREE.Vector3(-35.1, 0.42, -27.0),
      new THREE.Vector3(-12.0, 0.42, -14.5),
      new THREE.Vector3(-4.1, 0.42, -10.7),
      new THREE.Vector3(-4.5, 0.42, -1.0),
    ]);

    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(routeSouthCurve, 40, 0.42, 8, false),
        new THREE.MeshBasicMaterial({
          color: "#e28569",
          transparent: true,
          opacity: 0.9,
        })
      )
    );
    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(routeNorthCurve, 32, 0.34, 8, false),
        new THREE.MeshBasicMaterial({
          color: "#e6c373",
          transparent: true,
          opacity: 0.72,
        })
      )
    );

    const pulseSphereGeo = new THREE.SphereGeometry(0.85, 12, 12);
    const pulseSphereMat = new THREE.MeshBasicMaterial({ color: "#fff1d6" });
    const beaconSouth = new THREE.Mesh(pulseSphereGeo, pulseSphereMat);
    const beaconNorth = new THREE.Mesh(pulseSphereGeo, pulseSphereMat);
    scene.add(beaconSouth);
    scene.add(beaconNorth);

    // 4. High-DPI Street Labels Computed Directly from Real Road Geometry
    const roadLabels: {
      osmName: string;
      display: string;
      color?: string;
      bgColor?: string;
      heightMeters: number;
      y: number;
    }[] = [
      {
        osmName: "South Broadway",
        display: "US ROUTE 9 · S. BROADWAY",
        color: "#faf5eb",
        bgColor: "rgba(23, 18, 15, 0.85)",
        heightMeters: 8.5,
        y: 0.48,
      },
      {
        osmName: "West Market Street",
        display: "W. MARKET ST · NY-199",
        color: "#e6c373",
        bgColor: "rgba(23, 18, 15, 0.8)",
        heightMeters: 7.2,
        y: 0.48,
      },
      {
        osmName: "East Market Street",
        display: "E. MARKET ST · NY-199",
        color: "#e6c373",
        bgColor: "rgba(23, 18, 15, 0.8)",
        heightMeters: 7.2,
        y: 0.48,
      },
      {
        osmName: "Tobacco Lane",
        display: "TOBACCO LN",
        color: "#e6c373",
        bgColor: "rgba(23, 18, 15, 0.78)",
        heightMeters: 5.5,
        y: 0.42,
      },
      {
        osmName: "Elizabeth Street",
        display: "ELIZABETH ST",
        color: "#dfd5c7",
        bgColor: "rgba(23, 18, 15, 0.75)",
        heightMeters: 5.5,
        y: 0.42,
      },
    ];

    for (const rl of roadLabels) {
      const pos = getRoadPlacement(rl.osmName);
      if (!pos) continue;
      const decal = createRoadSignDecal(rl.display, {
        color: rl.color,
        bgColor: rl.bgColor,
        heightMeters: rl.heightMeters,
      });
      decal.position.set(pos.x, rl.y, pos.z);
      decal.rotation.z = pos.rotZ;
      scene.add(decal);
    }

    const parkingLabel = createRoadSignDecal("PARKING LOT", {
      color: "#f4ede0",
      bgColor: "rgba(23, 18, 15, 0.75)",
      heightMeters: 5.0,
    });
    parkingLabel.position.set(-4, 0.28, 22);
    parkingLabel.rotation.z = -0.52;
    scene.add(parkingLabel);

    // 5. Extrude Real Building Footprints + Custom Lucoli Building Model
    const wallPalette = ["#a89984", "#988974", "#b5a793", "#8d7c6b"];
    const gableRoofPalette = ["#3d3530", "#4b3e37", "#343b3e", "#54483f"];

    blockData.buildings.forEach((bldg, idx) => {
      if (bldg.points.length < 3) return;

      // Render detailed true-to-life Lucoli storefront model
      if (bldg.isLucoli) {
        const lucoliModel = createLucoliBuilding();
        lucoliModel.position.set(LUCOLI_CX, 0.14, LUCOLI_CZ);
        // Align long axis (local Z) with Lucoli's real NNE-SSW footprint (-0.48 rad)
        lucoliModel.rotation.y = -0.48;
        scene.add(lucoliModel);
        return;
      }

      const heightMeters = Math.max(3.4, bldg.levels * 3.4);
      const shape = createPolygonShape(bldg.points);
      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: heightMeters,
        bevelEnabled: false,
      });

      const fillColor = bldg.isMisto
        ? "#a39480"
        : bldg.isLibrary
          ? "#9a8f7e"
          : wallPalette[idx % wallPalette.length];

      const edgeColor = "#e7dccb";

      const mesh = new THREE.Mesh(
        geo,
        new THREE.MeshStandardMaterial({
          color: fillColor,
          roughness: 0.76,
          metalness: 0.06,
        })
      );
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.y = 0.05;
      mesh.castShadow = true;
      mesh.receiveShadow = true;

      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({
          color: edgeColor,
          transparent: true,
          opacity: bldg.isLucoli ? 0.95 : 0.34,
        })
      );
      mesh.add(line);
      scene.add(mesh);

      let roofTopY = heightMeters + 0.05;
      const hasGable =
        bldg.isMisto ||
        bldg.isLibrary ||
        (bldg.roofShape === "gabled" && !bldg.isLucoli);

      if (hasGable) {
        const capGeo = new THREE.ExtrudeGeometry(shape, {
          depth: bldg.isMisto || bldg.isLibrary ? 1.3 : 0.9,
          bevelEnabled: true,
          bevelThickness: 0.7,
          bevelSize: -0.65,
          bevelSegments: 1,
        });
        const cap = new THREE.Mesh(
          capGeo,
          new THREE.MeshStandardMaterial({
            color: bldg.isLibrary
              ? "#32393d"
              : bldg.isMisto
                ? "#2e2925"
                : gableRoofPalette[idx % gableRoofPalette.length],
            roughness: 0.85,
          })
        );
        cap.rotation.x = -Math.PI / 2;
        cap.position.y = heightMeters + 0.05;
        cap.castShadow = true;
        scene.add(cap);
        roofTopY += 1.9;
      } else if (!bldg.isLucoli) {
        // Subtle flat-roof parapet cap on commercial storefronts
        const parapetGeo = new THREE.ExtrudeGeometry(shape, {
          depth: 0.35,
          bevelEnabled: false,
        });
        const parapet = new THREE.Mesh(
          parapetGeo,
          new THREE.MeshStandardMaterial({ color: "#5e544a", roughness: 0.88 })
        );
        parapet.rotation.x = -Math.PI / 2;
        parapet.position.y = heightMeters + 0.05;
        scene.add(parapet);
        roofTopY += 0.35;
      }

      let signText: string | null = null;
      if (bldg.isMisto) signText = "Misto Eats";
      else if (bldg.isLibrary) signText = "Red Hook Library";
      else if (bldg.name?.includes("Burnett")) signText = "Burnett & White";
      else if (bldg.name === "KeyBank") signText = "KeyBank";

      if (signText) {
        scene.add(
          createBuildingMicroSign(
            signText,
            bldg.center[0],
            roofTopY,
            bldg.center[1]
          )
        );
      }
    });

    // Additional Satellite Landmarks
    scene.add(createBuildingMicroSign("The Corner Counter", 18.2, 6.5, -98.5));
    scene.add(createBuildingMicroSign("ChargePoint EV", -68, 2.5, -36));

    // 6. Satellite-Accurate Dense Village Tree Canopy (Mathematically Filtered for Zero Clipping)
    const trunkMat = new THREE.MeshStandardMaterial({ color: "#4a382b" });
    const foliagePalette = ["#3d522f", "#485e37", "#344728", "#536840"];

    const pointInPoly = (px: number, pz: number, poly: number[][]) => {
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const xi = poly[i][0],
          zi = poly[i][1];
        const xj = poly[j][0],
          zj = poly[j][1];
        const intersect =
          zi > pz !== zj > pz &&
          px < ((xj - xi) * (pz - zi)) / (zj - zi + 1e-9) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    };

    const distToSeg = (
      px: number,
      pz: number,
      x1: number,
      z1: number,
      x2: number,
      z2: number
    ) => {
      const dx = x2 - x1;
      const dz = z2 - z1;
      const l2 = dx * dx + dz * dz;
      if (l2 === 0) return Math.hypot(px - x1, pz - z1);
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (pz - z1) * dz) / l2));
      return Math.hypot(px - (x1 + t * dx), pz - (z1 + t * dz));
    };

    const isSafeTreeSpot = (tx: number, tz: number) => {
      // Keep out of pond water
      if (tx > -46 && tx < 38 && tz > 86 && tz < 170) return false;
      // Keep out of unified courtyard parking lot
      if (pointInPoly(tx, tz, unifiedCourtyardPts)) return false;
      // Keep out of all OSM parking lots
      for (const lot of blockData.parking) {
        if (lot.points.length >= 3 && pointInPoly(tx, tz, lot.points)) {
          return false;
        }
      }
      // Keep clear of all 86 buildings
      for (const bldg of blockData.buildings) {
        if (Math.hypot(tx - bldg.center[0], tz - bldg.center[1]) < 12.5) {
          return false;
        }
      }
      // Keep clear of all 39 roads + sidewalks
      for (const road of blockData.roads) {
        const clearance = road.width / 2 + 4.0;
        for (let i = 0; i < road.points.length - 1; i++) {
          const [x1, z1] = road.points[i];
          const [x2, z2] = road.points[i + 1];
          if (distToSeg(tx, tz, x1, z1, x2, z2) < clearance) return false;
        }
      }
      return true;
    };

    // Deterministic pseudo-random canopy across green village zones
    let seed = 1337;
    const nextRand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const treePositions: [number, number][] = [];
    for (let gx = -125; gx <= 115; gx += 15) {
      for (let gz = -115; gz <= 160; gz += 15) {
        // Higher tree density in southern pond woods, east backyards, and west lawns
        const inSouthWoods = gz > 72;
        const inEastYards = gx > 24 && gz > -45 && gz < 85;
        const inWestLawns = gx < -65 && gz > -60;
        const keepChance =
          inSouthWoods || inEastYards || inWestLawns ? 0.78 : 0.32;

        const tx = gx + (nextRand() - 0.5) * 9;
        const tz = gz + (nextRand() - 0.5) * 9;
        if (nextRand() <= keepChance && isSafeTreeSpot(tx, tz)) {
          treePositions.push([tx, tz]);
        }
      }
    }

    treePositions.forEach(([tx, tz], idx) => {
      const tree = new THREE.Group();
      const scale = 0.8 + (idx % 4) * 0.16;
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.48, 2.4 * scale, 7),
        trunkMat
      );
      trunk.position.y = 1.2 * scale;
      trunk.castShadow = true;
      tree.add(trunk);

      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(2.3 * scale, 0),
        new THREE.MeshStandardMaterial({
          color: foliagePalette[idx % foliagePalette.length],
          roughness: 0.9,
        })
      );
      crown.position.y = 3.8 * scale;
      crown.castShadow = true;
      tree.add(crown);

      tree.position.set(tx, 0.05, tz);
      scene.add(tree);
    });

    // Pulsing Beacon Ring EXACTLY centered on Lucoli
    const ringGeo = new THREE.RingGeometry(8.5, 9.8, 40);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#e28569",
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(LUCOLI_CX, 0.3, LUCOLI_CZ);
    scene.add(ring);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const onPointerDown = () => {
      presetGoalRef.current = null;
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    const tempVec = new THREE.Vector3();
    const clock = new THREE.Clock();

    const animate = () => {
      animId = window.requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      ovenGlow.intensity = 36 + Math.sin(elapsed * 3.0) * 6;
      const pulse = 1 + Math.sin(elapsed * 2.2) * 0.06;
      ring.scale.set(pulse, pulse, 1);

      const t = reduceMotion ? 0.65 : (elapsed * 0.28) % 1;
      beaconSouth.position.copy(routeSouthCurve.getPointAt(t));
      beaconNorth.position.copy(routeNorthCurve.getPointAt((t + 0.5) % 1));

      if (presetGoalRef.current) {
        camera.position.lerp(presetGoalRef.current.pos, 0.08);
        controls.target.lerp(presetGoalRef.current.target, 0.08);
        if (
          camera.position.distanceTo(presetGoalRef.current.pos) < 0.25 &&
          controls.target.distanceTo(presetGoalRef.current.target) < 0.25
        ) {
          presetGoalRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      const el = lucoliLabelRef.current;
      if (el) {
        const cw = container.clientWidth;
        const ch = container.clientHeight;
        tempVec.copy(LUCOLI_ANCHOR).project(camera);
        const visible = tempVec.z < 1;
        const x = (tempVec.x * 0.5 + 0.5) * cw;
        const y = (-tempVec.y * 0.5 + 0.5) * ch;
        el.style.opacity = visible ? "1" : "0";
        el.style.transform = `translate(-50%, -100%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    };

    animate();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const currentTip =
    CAMERA_PRESETS.find((p) => p.key === activePreset)?.tip ??
    CAMERA_PRESETS[0].tip;

  return (
    <div className="flex h-full w-full flex-col bg-[#140f0c]">
      <div
        ref={containerRef}
        className="relative flex-1 w-full overflow-hidden cursor-grab active:cursor-grabbing"
      >
        {/* Single Floating Label Over Lucoli Only */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div
            ref={lucoliLabelRef}
            className="absolute top-0 left-0 transition-opacity duration-150"
          >
            <div className="border border-[#c8a96e] bg-[#9c3219] px-3 py-1.5 text-center shadow-lg">
              <p className="font-serif text-xs font-bold tracking-[0.14em] text-[#faf5eb] whitespace-nowrap">
                ★ LUCOLI
              </p>
              <p className="text-[9.5px] font-medium text-[#f5dec4] whitespace-nowrap">
                7476 S Broadway
              </p>
            </div>
          </div>
        </div>

        {/* Scroll-Safe +/- Zoom Buttons */}
        <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
          <button
            type="button"
            onClick={() => adjustZoom(0.82)}
            aria-label="Zoom in 3D map"
            className="inline-flex h-8 w-8 items-center justify-center border border-[#9a7b3e]/60 bg-[#17120f]/90 text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e] cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(1.22)}
            aria-label="Zoom out 3D map"
            className="inline-flex h-8 w-8 items-center justify-center border border-[#9a7b3e]/60 bg-[#17120f]/90 text-[#faf5eb] hover:border-[#c8a96e] hover:text-[#c8a96e] cursor-pointer"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Camera Preset Controls & Tip */}
      <div className="border-t border-[#4a3f37] bg-[#1a1310] px-4 py-2.5 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CAMERA_PRESETS.map((preset) => {
              const active = preset.key === activePreset;
              return (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? "border border-[#e28569] bg-[#9c3219] text-[#faf5eb]"
                      : "border border-[#4a3f37] bg-[#140f0c] text-[#b4a798] hover:border-[#c8a96e] hover:text-[#faf5eb]"
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <span className="text-[10px] uppercase tracking-[0.14em] text-[#9d8f80]">
            Drag to Rotate
          </span>
        </div>
        <p className="text-xs italic text-[#dfd5c7]">{currentTip}</p>
      </div>
    </div>
  );
}
