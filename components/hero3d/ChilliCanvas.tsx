"use client";

// The 3D hero chilli. Loaded only on capable devices, after the page is
// idle (see Hero3D.tsx). Shakti's red chilli with its green stalk and
// leaf, standing on a flat gold line-drawn lotus. One warm key light.
// Movement: a slow sway, a turn with scroll while the hero is on screen,
// and on desktop a slight lean toward the pointer. Nothing else moves.

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const RED = "#d83a12";
const GREEN = "#3dae2b";
/** The cap and stalk are a deeper green than the leaf, as on a real chilli. */
const STALK_GREEN = "#24741a";
const GOLD = "#d1aa55";

/** Seconds for one full sway left and right. */
const SWAY_PERIOD = 6;

// ---------- geometry ----------

/** A tube along a curve whose radius changes along its length. */
function taperedTube(
  curve: THREE.Curve<THREE.Vector3>,
  radius: (t: number) => number,
  lengthSegments = 96,
  radialSegments = 40,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(lengthSegments, false);
  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= lengthSegments; i++) {
    const t = i / lengthSegments;
    const p = curve.getPointAt(t);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    const r = radius(t);
    for (let j = 0; j <= radialSegments; j++) {
      const a = (j / radialSegments) * Math.PI * 2;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      positions.push(
        p.x + r * (cos * n.x + sin * b.x),
        p.y + r * (cos * n.y + sin * b.y),
        p.z + r * (cos * n.z + sin * b.z),
      );
    }
  }

  const row = radialSegments + 1;
  for (let i = 0; i < lengthSegments; i++) {
    for (let j = 0; j < radialSegments; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** The chilli's centre line: shoulder at the top, curving to the tip. */
const chilliCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.06, 1.02, 0),
  new THREE.Vector3(0.14, 0.62, 0.04),
  new THREE.Vector3(0.13, 0.12, 0.02),
  new THREE.Vector3(0.02, -0.4, -0.02),
  new THREE.Vector3(-0.14, -0.86, 0),
  new THREE.Vector3(-0.34, -1.16, 0.04),
]);

/** Rounded dome at the shoulder, full body, long taper to a fine tip. */
function chilliRadius(t: number): number {
  const R = 0.27;
  const DOME = 0.1;
  if (t < DOME) {
    const k = t / DOME;
    return Math.max(0.035, R * Math.sqrt(1 - (1 - k) * (1 - k)));
  }
  const k = (t - DOME) / (1 - DOME);
  return Math.max(0.006, R * (1 - Math.pow(k, 1.55)) * (1 - 0.12 * k));
}

/** The first part of the body, for the green cap that hugs the shoulder. */
const CAP_END = 0.075;
const capCurve = new THREE.CatmullRomCurve3(
  Array.from({ length: 8 }, (_, i) =>
    chilliCurve.getPointAt((i / 7) * CAP_END),
  ),
);
const capRadius = (t: number) => chilliRadius(t * CAP_END) * 1.06 + 0.004;

/** Where the tip sits, so the chilli can stand and rock on it. */
const TIP = chilliCurve.getPointAt(1);

const stalkCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(0.06, 1.0, 0),
  new THREE.Vector3(0.05, 1.16, 0),
  new THREE.Vector3(-0.03, 1.3, 0),
  new THREE.Vector3(-0.17, 1.38, 0),
]);

function leafGeometry(): THREE.BufferGeometry {
  // A pointed leaf outline, given a little thickness
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.08, 0.1, 0.2, 0.14, 0.34, 0.1);
  s.bezierCurveTo(0.22, -0.02, 0.1, -0.05, 0, 0);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 16,
  });
  // Base of the leaf at the origin, so it can be placed on the stalk
  geo.translate(0, 0, -0.006);
  return geo;
}

/** Where the leaf grows from the stalk. */
const LEAF_AT = stalkCurve.getPointAt(0.3);

/** The lotus, as line segments, matching the flat SVG emblem. */
function lotusGeometry(): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [];
  const add = (curve: THREE.Curve<THREE.Vector2>) => {
    const p = curve.getPoints(28);
    for (let i = 0; i < p.length - 1; i++) {
      pts.push(new THREE.Vector3(p[i].x, p[i].y, 0));
      pts.push(new THREE.Vector3(p[i + 1].x, p[i + 1].y, 0));
    }
  };
  const V = (x: number, y: number) => new THREE.Vector2(x, y);
  const petal = (
    a: THREE.Vector2,
    c1: THREE.Vector2,
    c2: THREE.Vector2,
    b: THREE.Vector2,
  ) => add(new THREE.CubicBezierCurve(a, c1, c2, b));

  const base = V(0, 0);
  // centre petal
  petal(base, V(-0.2, 0.25), V(-0.15, 0.55), V(0, 0.72));
  petal(base, V(0.2, 0.25), V(0.15, 0.55), V(0, 0.72));
  // inner petals
  for (const s of [1, -1]) {
    petal(base, V(s * 0.05, 0.32), V(s * 0.25, 0.52), V(s * 0.5, 0.52));
    petal(base, V(s * 0.3, 0.06), V(s * 0.48, 0.24), V(s * 0.5, 0.52));
    // outer petals
    petal(base, V(s * 0.25, 0.22), V(s * 0.6, 0.32), V(s * 0.85, 0.22));
    petal(base, V(s * 0.3, -0.02), V(s * 0.65, 0.04), V(s * 0.85, 0.22));
  }
  // water lines
  pts.push(
    new THREE.Vector3(-0.85, -0.14, 0),
    new THREE.Vector3(0.85, -0.14, 0),
  );
  pts.push(
    new THREE.Vector3(-0.48, -0.25, 0),
    new THREE.Vector3(0.48, -0.25, 0),
  );

  return new THREE.BufferGeometry().setFromPoints(pts);
}

// ---------- scene ----------

type Motion = {
  scroll: RefObject<number>;
  pointer: RefObject<{ x: number; y: number }>;
};

function Chilli({ scroll, pointer }: Motion) {
  const group = useRef<THREE.Group>(null);
  const geos = useMemo(
    () => ({
      body: taperedTube(chilliCurve, chilliRadius),
      cap: taperedTube(capCurve, capRadius, 16, 40),
      stalk: taperedTube(stalkCurve, (t) => 0.045 * (1 - 0.45 * t), 24, 12),
      leaf: leafGeometry(),
    }),
    [],
  );

  useEffect(
    () => () => Object.values(geos).forEach((g) => g.dispose()),
    [geos],
  );

  useFrame(({ clock }, delta) => {
    const g = group.current;
    if (!g) return;
    const t = clock.getElapsedTime();
    const sway = Math.sin((t * Math.PI * 2) / SWAY_PERIOD) * 0.06;
    const turn = (scroll.current ?? 0) * Math.PI * 0.9;
    const p = pointer.current ?? { x: 0, y: 0 };
    const ease = 1 - Math.exp(-delta * 4);

    g.rotation.y += (turn + p.x * 0.18 - g.rotation.y) * ease;
    g.rotation.x += (-p.y * 0.1 - g.rotation.x) * ease;
    g.rotation.z = sway;
  });

  return (
    // Pivot on the tip, which rests on the lotus
    <group ref={group} position={[0.02, -0.98, 0]} scale={0.9}>
      <group rotation={[0, 0, 0.1]}>
        <group position={[-TIP.x, -TIP.y, -TIP.z]}>
          <mesh geometry={geos.body}>
            <meshPhysicalMaterial
              color={RED}
              roughness={0.28}
              clearcoat={1}
              clearcoatRoughness={0.18}
            />
          </mesh>
          {/* green cap hugging the shoulder, where the stalk meets it */}
          <mesh geometry={geos.cap}>
            <meshStandardMaterial
              color={STALK_GREEN}
              roughness={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh geometry={geos.stalk}>
            <meshStandardMaterial color={STALK_GREEN} roughness={0.5} />
          </mesh>
          <mesh
            geometry={geos.leaf}
            position={[LEAF_AT.x, LEAF_AT.y, LEAF_AT.z]}
            rotation={[0.25, -0.35, 0.55]}
          >
            <meshStandardMaterial
              color={GREEN}
              roughness={0.5}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

function Lotus() {
  const geo = useMemo(() => lotusGeometry(), []);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <lineSegments geometry={geo} position={[0, -1.32, 0]} scale={1.15}>
      <lineBasicMaterial color={GOLD} />
    </lineSegments>
  );
}

// ---------- canvas ----------

export default function ChilliCanvas({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const scroll = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const [onScreen, setOnScreen] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    // Only animate while the hero is on screen
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    io.observe(el);

    // Turn with scroll: 0 at the top, 1 once the hero has scrolled away
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      const travel = r.bottom + window.scrollY;
      scroll.current = Math.min(1, Math.max(0, window.scrollY / travel));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Lean toward the pointer on desktop only
    const desktop = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    const onPointer = (e: PointerEvent) => {
      if (!desktop.matches) return;
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={onScreen ? "always" : "demand"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.2], fov: 32 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.0;
          // Soft room reflections, so the far side of the chilli isn't black
          const pmrem = new THREE.PMREMGenerator(gl);
          scene.environment = pmrem.fromScene(
            new RoomEnvironment(),
            0.04,
          ).texture;
          scene.environmentIntensity = 0.28;
          pmrem.dispose();
          // Wait one frame so the chilli is drawn before the swap
          requestAnimationFrame(() => onReady?.());
        }}
        aria-hidden="true"
      >
        <ambientLight intensity={0.12} color="#f3dcc0" />
        <directionalLight
          position={[2.5, 3, 4]}
          intensity={2.2}
          color="#ffd7a6"
        />
        <Chilli scroll={scroll} pointer={pointer} />
        <Lotus />
      </Canvas>
    </div>
  );
}
