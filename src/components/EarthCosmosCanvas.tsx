import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Eye, Shield, Orbit, RotateCcw, Maximize2, Compass } from 'lucide-react';
import { EARTH_IN_SPACE_METRICS } from '../data/celestialData';

interface CanvasProps {
  onSelectStar?: (starName: string) => void;
}

export const EarthCosmosCanvas: React.FC<CanvasProps> = ({ onSelectStar }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [showAtmosphere, setShowAtmosphere] = useState(true);
  const [showShield, setShowShield] = useState(true);
  const [showOrbits, setShowOrbits] = useState(true);
  const [isRotating, setIsRotating] = useState(true);

  // References for scene objects to toggle
  const atmosphereRef = useRef<THREE.Mesh | null>(null);
  const shieldGroupRef = useRef<THREE.Group | null>(null);
  const orbitsGroupRef = useRef<THREE.Group | null>(null);
  const earthGroupRef = useRef<THREE.Group | null>(null);
  const issMeshRef = useRef<THREE.Mesh | null>(null);
  const moonGroupRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight || 520;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070d);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 5, 14);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Deep Starfield
    const starsCount = 2000;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starsCount * 3);
    const starColors = new Float32Array(starsCount * 3);

    const colorPalette = [
      new THREE.Color(0xffffff),
      new THREE.Color(0x93c5fd),
      new THREE.Color(0xfef08a),
      new THREE.Color(0xf97316),
      new THREE.Color(0xbfdbfe),
    ];

    for (let i = 0; i < starsCount; i++) {
      const radius = 80 + Math.random() * 40;
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);

      starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = radius * Math.cos(phi);

      const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const starPoints = new THREE.Points(starGeometry, starMaterial);
    scene.add(starPoints);

    // 3. Earth Group (Tilted on 23.44° axial tilt)
    const earthTiltGroup = new THREE.Group();
    earthTiltGroup.rotation.z = THREE.MathUtils.degToRad(23.44);
    scene.add(earthTiltGroup);

    const earthSpinGroup = new THREE.Group();
    earthTiltGroup.add(earthSpinGroup);
    earthGroupRef.current = earthSpinGroup;

    // Create high-procedural texture canvas for Earth surface
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      // Ocean gradient
      const oceanGrad = ctx.createLinearGradient(0, 0, 0, 1024);
      oceanGrad.addColorStop(0, '#0a1d37');
      oceanGrad.addColorStop(0.5, '#0d2b52');
      oceanGrad.addColorStop(1, '#08172c');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, 2048, 1024);

      // Continent shapes (Africa, Eurasia, Americas, Australia, Antarctica)
      ctx.fillStyle = '#1e3a29'; // deep land green/olive
      // Africa / Europe
      ctx.beginPath();
      ctx.ellipse(1100, 480, 150, 220, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#655331'; // desert ochre
      ctx.beginPath();
      ctx.ellipse(1120, 410, 130, 90, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eurasia
      ctx.fillStyle = '#234431';
      ctx.beginPath();
      ctx.ellipse(1350, 320, 280, 140, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // North America
      ctx.fillStyle = '#254a35';
      ctx.beginPath();
      ctx.ellipse(450, 310, 180, 130, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // South America
      ctx.fillStyle = '#1c4228';
      ctx.beginPath();
      ctx.ellipse(560, 620, 100, 190, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Australia
      ctx.fillStyle = '#785b34';
      ctx.beginPath();
      ctx.ellipse(1650, 720, 90, 60, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Antarctica
      ctx.fillStyle = '#dbeafe';
      ctx.beginPath();
      ctx.ellipse(1024, 980, 700, 60, 0, 0, Math.PI * 2);
      ctx.fill();
      // Arctic ice
      ctx.beginPath();
      ctx.ellipse(1024, 40, 500, 50, 0, 0, Math.PI * 2);
      ctx.fill();

      // Swirling white cloud structures
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      for (let i = 0; i < 40; i++) {
        const x = (i * 53) % 2048;
        const y = 150 + (i * 71) % 700;
        ctx.beginPath();
        ctx.ellipse(x, y, 120 + (i % 60), 20 + (i % 25), 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const earthTexture = new THREE.CanvasTexture(canvas);
    earthTexture.wrapS = THREE.RepeatWrapping;

    const earthGeo = new THREE.SphereGeometry(3, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTexture,
      roughness: 0.65,
      metalness: 0.1,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    earthSpinGroup.add(earthMesh);

    // 4. Glowing Atmospheric Limb
    const atmoGeo = new THREE.SphereGeometry(3.14, 64, 64);
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.22,
      side: THREE.BackSide,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    earthSpinGroup.add(atmoMesh);
    atmosphereRef.current = atmoMesh;

    // 5. Magnetosphere Shield & Van Allen Belts (Dipole loops)
    const shieldGroup = new THREE.Group();
    shieldGroupRef.current = shieldGroup;
    earthTiltGroup.add(shieldGroup);

    for (let r = 0; r < 8; r++) {
      const angleOffset = (r / 8) * Math.PI * 2;
      const curvePoints: THREE.Vector3[] = [];
      const numPoints = 64;

      for (let p = 0; p <= numPoints; p++) {
        const t = (p / numPoints) * Math.PI;
        // Dipole equation: r = R0 * sin^2(theta)
        const R0 = 5.2;
        const radial = R0 * Math.pow(Math.sin(t), 2) + 0.6;
        const x = radial * Math.sin(t) * Math.cos(angleOffset);
        const z = radial * Math.sin(t) * Math.sin(angleOffset);
        const y = radial * Math.cos(t);
        curvePoints.push(new THREE.Vector3(x, y, z));
      }

      const curveGeo = new THREE.BufferGeometry().setFromPoints(curvePoints);
      const curveMat = new THREE.LineBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.35,
      });
      const loop = new THREE.Line(curveGeo, curveMat);
      shieldGroup.add(loop);
    }

    // 6. Orbits Group (LEO, GEO, Moon)
    const orbitsGroup = new THREE.Group();
    orbitsGroupRef.current = orbitsGroup;
    scene.add(orbitsGroup);

    // LEO Orbit (ISS ~400 km)
    const leoRadius = 3.35;
    const leoCurve = new THREE.EllipseCurve(0, 0, leoRadius, leoRadius, 0, 2 * Math.PI, false, 0);
    const leoPoints = leoCurve.getPoints(64).map((p) => new THREE.Vector3(p.x, 0, p.y));
    const leoGeo = new THREE.BufferGeometry().setFromPoints(leoPoints);
    const leoMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.6 });
    const leoLine = new THREE.Line(leoGeo, leoMat);
    leoLine.rotation.x = THREE.MathUtils.degToRad(51.6); // ISS orbital inclination
    orbitsGroup.add(leoLine);

    // ISS Marker
    const issGeo = new THREE.BoxGeometry(0.12, 0.05, 0.08);
    const issMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const issMesh = new THREE.Mesh(issGeo, issMat);
    leoLine.add(issMesh);
    issMeshRef.current = issMesh;

    // GEO Orbit (35,786 km)
    const geoRadius = 6.2;
    const geoCurve = new THREE.EllipseCurve(0, 0, geoRadius, geoRadius, 0, 2 * Math.PI, false, 0);
    const geoPoints = geoCurve.getPoints(80).map((p) => new THREE.Vector3(p.x, 0, p.y));
    const geoGeo = new THREE.BufferGeometry().setFromPoints(geoPoints);
    const geoMat = new THREE.LineDashedMaterial({
      color: 0x94a3b8,
      dashSize: 0.2,
      gapSize: 0.1,
      transparent: true,
      opacity: 0.4,
    });
    const geoLine = new THREE.Line(geoGeo, geoMat);
    geoLine.computeLineDistances();
    orbitsGroup.add(geoLine);

    // Moon Group
    const moonGroup = new THREE.Group();
    moonGroupRef.current = moonGroup;
    scene.add(moonGroup);

    const moonGeo = new THREE.SphereGeometry(0.8, 32, 32);
    const moonMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.9,
    });
    const moonMesh = new THREE.Mesh(moonGeo, moonMat);
    moonMesh.position.set(11, 0, 0);
    moonGroup.add(moonMesh);

    // 7. Lighting (Sun illuminating Earth from +X axis)
    const sunLight = new THREE.DirectionalLight(0xfffbf0, 2.6);
    sunLight.position.set(25, 6, 12);
    scene.add(sunLight);

    const ambientLight = new THREE.AmbientLight(0x0f172a, 0.4);
    scene.add(ambientLight);

    // 8. Interaction (Mouse Drag to Rotate)
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - previousMousePosition.x;
      const deltaY = clientY - previousMousePosition.y;

      earthTiltGroup.rotation.y += deltaX * 0.006;
      earthTiltGroup.rotation.x += deltaY * 0.006;

      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onPointerDown);
    domElement.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    domElement.addEventListener('touchstart', onPointerDown, { passive: true });
    domElement.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // 9. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Earth rotation on axis
      if (isRotating && earthSpinGroup) {
        earthSpinGroup.rotation.y += 0.0018;
      }

      // ISS orbit movement along LEO line
      if (issMeshRef.current) {
        const issAngle = elapsedTime * 0.8;
        issMeshRef.current.position.set(
          Math.cos(issAngle) * leoRadius,
          0,
          Math.sin(issAngle) * leoRadius
        );
      }

      // Moon orbital revolution around Earth
      if (moonGroupRef.current) {
        moonGroupRef.current.rotation.y = elapsedTime * 0.04;
      }

      // Slow drift of background stars
      starPoints.rotation.y = elapsedTime * 0.0002;

      renderer.render(scene, camera);
    };

    animate();

    // 10. Resize handler
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight || 520;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onPointerDown);
      domElement.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElement.removeEventListener('touchstart', onPointerDown);
      domElement.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      renderer.dispose();
      starGeometry.dispose();
      starMaterial.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
    };
  }, []);

  // Sync visibility toggles
  useEffect(() => {
    if (atmosphereRef.current) atmosphereRef.current.visible = showAtmosphere;
  }, [showAtmosphere]);

  useEffect(() => {
    if (shieldGroupRef.current) shieldGroupRef.current.visible = showShield;
  }, [showShield]);

  useEffect(() => {
    if (orbitsGroupRef.current) orbitsGroupRef.current.visible = showOrbits;
    if (moonGroupRef.current) moonGroupRef.current.visible = showOrbits;
  }, [showOrbits]);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-[#05070d] shadow-2xl">
      {/* 3D Canvas Mount Point */}
      <div
        ref={mountRef}
        className="w-full h-[460px] md:h-[540px] cursor-grab active:cursor-grabbing select-none"
      />

      {/* Top Left HUD Telemetry Readout */}
      <div className="absolute top-4 left-4 pointer-events-none space-y-1 bg-slate-950/70 backdrop-blur-md border border-slate-800/80 rounded-xl p-3 max-w-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-xs font-mono font-bold tracking-wider text-cyan-300">
            EARTH IN COSMIC MOTION
          </span>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs font-mono pt-1">
          <div>
            <span className="text-slate-400 block">ORBIT VELOCITY</span>
            <span className="text-white font-semibold tabular-nums">
              {EARTH_IN_SPACE_METRICS.orbitalSpeedKmS} km/s
            </span>
          </div>
          <div>
            <span className="text-slate-400 block">AXIAL TILT</span>
            <span className="text-white font-semibold tabular-nums">
              {EARTH_IN_SPACE_METRICS.axialTilt}°
            </span>
          </div>
          <div>
            <span className="text-slate-400 block">SOLAR DISTANCE</span>
            <span className="text-white font-semibold tabular-nums">
              149.6M km
            </span>
          </div>
          <div>
            <span className="text-slate-400 block">PHOTON TRANSIT</span>
            <span className="text-white font-semibold tabular-nums">
              8m 19s
            </span>
          </div>
        </div>
      </div>

      {/* Top Right Quick Celestial Presets */}
      <div className="absolute top-4 right-4 hidden sm:flex items-center gap-2">
        <button
          type="button"
          onClick={() => onSelectStar?.('Sirius')}
          className="px-2.5 py-1 text-xs font-mono text-cyan-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors cursor-pointer"
        >
          Sirius (8.6 ly)
        </button>
        <button
          type="button"
          onClick={() => onSelectStar?.('Betelgeuse')}
          className="px-2.5 py-1 text-xs font-mono text-rose-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors cursor-pointer"
        >
          Betelgeuse (642 ly)
        </button>
        <button
          type="button"
          onClick={() => onSelectStar?.('Polaris')}
          className="px-2.5 py-1 text-xs font-mono text-amber-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 rounded-lg transition-colors cursor-pointer"
        >
          Polaris (North Star)
        </button>
      </div>

      {/* Bottom Interactive HUD Control Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-950/80 backdrop-blur-md border border-slate-800/90 rounded-xl">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowAtmosphere((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              showAtmosphere
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Atmosphere Limb</span>
          </button>

          <button
            type="button"
            onClick={() => setShowShield((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              showShield
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Magnetic Shield</span>
          </button>

          <button
            type="button"
            onClick={() => setShowOrbits((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
              showOrbits
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'bg-slate-900 text-slate-400 border border-slate-800'
            }`}
          >
            <Orbit className="w-3.5 h-3.5" />
            <span>ISS & Moon Orbits</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsRotating((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isRotating ? 'Pause Spin' : 'Resume Spin'}</span>
          </button>

          <span className="hidden sm:inline text-xs font-mono text-slate-400">
            Drag to Rotate Orbit
          </span>
        </div>
      </div>
    </div>
  );
};
