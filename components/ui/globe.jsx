"use client";

import { geoEquirectangular, geoPath } from "d3-geo";
import { useEffect, useRef } from "react";
import {
  CatmullRomCurve3,
  Color,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SphereGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

const LAND_URL =
  "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/50m/physical/ne_50m_land.json";

function mapLinear(value, inMin, inMax, outMin, outMax) {
  if (inMax === inMin) return outMin;
  return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
}

function latLngToPosition(lat, lng) {
  const latRad = lat * (Math.PI / 180);
  const lngRad = lng * (Math.PI / 180);
  return {
    x: Math.cos(latRad) * Math.sin(lngRad),
    y: Math.sin(latRad),
    z: Math.cos(latRad) * Math.cos(lngRad),
  };
}

export function Globe({
  speed = 2,
  smoothing = 8,
  dotColor = "#c4b5fd",
  dotSize = 4,
  density = 7,
  scale = 8,
  markers = [],
  markerColor = "#67e8f9",
  markerSize = 34,
  highlightColor = "#f9a8d4",
  highlight = null,
  direction = "left",
  initialLatitude = 18,
  initialLongitude = -40,
  oceanColor = "#0b0b0f",
  graticuleColor = "rgba(255,255,255,0.10)",
  showGrid = true,
  stopOnHover = true,
  dragSpeed = 5,
  className,
  onReady,
}) {
  const containerRef = useRef(null);
  const markerMeshesRef = useRef([]);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 600;

    const scaleMultiplier = mapLinear(Math.max(1, Math.min(20, scale)), 1, 20, 0.2, 2);
    const globeRadius = scaleMultiplier;
    const dotSpacing = mapLinear(Math.max(1, Math.min(10, density)), 1, 10, 24, 8);
    const dotSizeMultiplier = mapLinear(Math.max(1, Math.min(10, dotSize)), 1, 10, 0.1, 0.5);
    const smoothingN = Math.max(0, Math.min(1, smoothing / 10));
    const baseSpeed = mapLinear(Math.max(0, Math.min(10, speed)), 0, 10, 0, 0.9);
    const rotationSpeed = direction === "left" ? -baseSpeed : baseSpeed;

    const scene = new Scene();
    const camera = new PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 0, 2.5 / scaleMultiplier);
    camera.lookAt(0, 0, 0);

    const renderer = new WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = "srgb";

    const canvas = renderer.domElement;
    canvas.style.position = "absolute";
    canvas.style.inset = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.opacity = "0";
    canvas.style.transition = "opacity 700ms ease";
    container.appendChild(canvas);

    const disposables = [];
    const globeGroup = new Group();
    scene.add(globeGroup);

    const oceanGeometry = new SphereGeometry(globeRadius, 48, 48);
    const oceanMaterial = new MeshBasicMaterial({ color: new Color(oceanColor) });
    const oceanMesh = new Mesh(oceanGeometry, oceanMaterial);
    globeGroup.add(oceanMesh);
    disposables.push(oceanGeometry, oceanMaterial);

    if (showGrid) {
      const graticuleMaterial = new MeshBasicMaterial({
        color: new Color("#ffffff"),
        transparent: true,
        opacity: 0.12,
      });
      disposables.push(graticuleMaterial);

      const tubeRadius = 0.001;
      const addRing = (points) => {
        if (points.length < 2) return;
        const geometry = new TubeGeometry(
          new CatmullRomCurve3(points),
          points.length,
          tubeRadius,
          6,
          false,
        );
        globeGroup.add(new Mesh(geometry, graticuleMaterial));
        disposables.push(geometry);
      };

      for (let lat = -75; lat <= 75; lat += 15) {
        const points = [];
        for (let i = 0; i <= 48; i++) {
          const lng = (i / 48) * 360 - 180;
          const p = latLngToPosition(lat, lng);
          points.push(new Vector3(p.x * globeRadius, p.y * globeRadius, p.z * globeRadius));
        }
        addRing(points);
      }
      for (let lng = -180; lng < 180; lng += 20) {
        const points = [];
        for (let i = 0; i <= 48; i++) {
          const lat = (i / 48) * 180 - 90;
          const p = latLngToPosition(lat, lng);
          points.push(new Vector3(p.x * globeRadius, p.y * globeRadius, p.z * globeRadius));
        }
        addRing(points);
      }
    }

    
    const markerGeometry = new SphereGeometry(0.01, 12, 12);
    disposables.push(markerGeometry);
    markerMeshesRef.current = [];

    const markerRadiusMultiplier = mapLinear(
      Math.max(0, Math.min(100, markerSize)),
      0,
      100,
      0.1,
      2.5,
    );

    markers.forEach((marker) => {
      if (typeof marker?.lat !== "number" || typeof marker?.lng !== "number") return;
      const material = new MeshBasicMaterial({ color: new Color(markerColor) });
      const mesh = new Mesh(markerGeometry, material);
      const p = latLngToPosition(marker.lat, marker.lng);
      mesh.position.set(p.x * globeRadius * 1.01, p.y * globeRadius * 1.01, p.z * globeRadius * 1.01);
      const s = markerRadiusMultiplier;
      mesh.scale.setScalar(s);
      mesh.userData = { id: marker.id, baseScale: s };
      globeGroup.add(mesh);
      markerMeshesRef.current.push(mesh);
      disposables.push(material);
    });

    
    let cancelled = false;

    const buildDots = async () => {
      let landFeatures;
      try {
        const response = await fetch(LAND_URL);
        if (!response.ok) throw new Error(String(response.status));
        landFeatures = await response.json();
      } catch {
        
        
        canvas.style.opacity = "1";
        onReadyRef.current?.();
        return;
      }
      if (cancelled) return;

      const bitmapWidth = 1024;
      const bitmapHeight = 512;
      const offscreen = document.createElement("canvas");
      offscreen.width = bitmapWidth;
      offscreen.height = bitmapHeight;
      const ctx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const projection = geoEquirectangular().fitSize([bitmapWidth, bitmapHeight], {
        type: "Sphere",
      });
      const pathGenerator = geoPath().projection(projection).context(ctx);
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, bitmapWidth, bitmapHeight);
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      for (const feature of landFeatures.features) pathGenerator(feature);
      ctx.fill();

      const pixels = ctx.getImageData(0, 0, bitmapWidth, bitmapHeight).data;
      const isOnLand = (lng, lat) => {
        const x = Math.round(((lng + 180) / 360) * bitmapWidth) % bitmapWidth;
        const y = Math.max(
          0,
          Math.min(bitmapHeight - 1, Math.round(((90 - lat) / 180) * bitmapHeight)),
        );
        return pixels[(y * bitmapWidth + x) * 4] > 128;
      };

      const coordinates = [];
      const baseStep = dotSpacing * 0.08;
      for (let lat = -90; lat <= 90; lat += baseStep) {
        const cosLat = Math.cos((Math.abs(lat) * Math.PI) / 180);
        const lngStep = cosLat > 0.01 ? baseStep / Math.max(0.3, cosLat) : 360;
        for (let lng = -180; lng < 180; lng += lngStep) {
          if (isOnLand(lng, lat)) coordinates.push([lng, lat]);
        }
      }
      if (cancelled || coordinates.length === 0) return;

      const dotGeometry = new SphereGeometry(0.01 * dotSizeMultiplier, 4, 4);
      const dotMaterial = new MeshBasicMaterial({ color: new Color(dotColor) });
      const instanced = new InstancedMesh(dotGeometry, dotMaterial, coordinates.length);
      const matrix = new Matrix4();

      for (let i = 0; i < coordinates.length; i++) {
        const [lng, lat] = coordinates[i];
        const p = latLngToPosition(lat, lng);
        matrix.makeScale(1, 1, 1);
        matrix.setPosition(p.x * globeRadius, p.y * globeRadius, p.z * globeRadius);
        instanced.setMatrixAt(i, matrix);
      }
      instanced.instanceMatrix.needsUpdate = true;
      globeGroup.add(instanced);
      disposables.push(dotGeometry, dotMaterial, instanced);

      renderer.render(scene, camera);
      canvas.style.opacity = "1";
      onReadyRef.current?.();
    };

    const initialLngRad = (initialLongitude * Math.PI) / 180;
    const initialLatRad = (initialLatitude * Math.PI) / 180;
    const rotation = { x: initialLngRad, y: initialLatRad };
    const target = { x: initialLngRad, y: initialLatRad };
    const velocity = { x: 0, y: 0 };
    const lerpFactor = smoothingN === 0 ? 1 : mapLinear(smoothingN, 0, 1, 0.4, 0.03);
    const velocityDecay = mapLinear(smoothingN, 0, 1, 0.7, 0.96);
    const sensitivity = mapLinear(Math.max(0, Math.min(10, dragSpeed)), 0, 10, 0.001, 0.02);

    globeGroup.rotation.y = rotation.x;
    globeGroup.rotation.x = rotation.y;

    let isDragging = false;
    let isHovering = false;
    let visible = true;
    let raf = 0;
    let lastX = 0;
    let lastY = 0;

    const animate = () => {
      if (!visible) {
        raf = requestAnimationFrame(animate);
        return;
      }

      if (!isDragging && rotationSpeed !== 0 && (!stopOnHover || !isHovering)) {
        target.x += rotationSpeed * 0.01;
      }

      if (!isDragging) {
        target.x += velocity.x;
        target.y += velocity.y;
        target.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, target.y));
        velocity.x *= velocityDecay;
        velocity.y *= velocityDecay;
      }

      rotation.x += (target.x - rotation.x) * lerpFactor;
      rotation.y += (target.y - rotation.y) * lerpFactor;
      rotation.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, rotation.y));

      globeGroup.rotation.y = rotation.x;
      globeGroup.rotation.x = rotation.y;
      renderer.render(scene, camera);

      raf = requestAnimationFrame(animate);
    };

    const onPointerDown = (event) => {
      isDragging = true;
      velocity.x = 0;
      velocity.y = 0;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture?.(event.pointerId);
    };

    const onPointerMoveDrag = (event) => {
      if (!isDragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      target.x += dx * sensitivity;
      target.y += dy * sensitivity;
      target.y = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, target.y));
      velocity.x = dx * sensitivity * 0.3;
      velocity.y = dy * sensitivity * 0.3;
      lastX = event.clientX;
      lastY = event.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const raycaster = new Raycaster();
    const pointer = new Vector2();
    const onHover = (event) => {
      if (!stopOnHover) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      isHovering = raycaster.intersectObject(oceanMesh).length > 0;
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMoveDrag);
    canvas.addEventListener("pointermove", onHover);
    window.addEventListener("pointerup", onPointerUp);
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    buildDots();
    raf = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMoveDrag);
      canvas.removeEventListener("pointermove", onHover);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibility);
      resizeObserver.disconnect();
      for (const item of disposables) item.dispose?.();
      renderer.dispose();
      canvas.remove();
      markerMeshesRef.current = [];
    };
  }, [
    speed,
    smoothing,
    dotColor,
    dotSize,
    density,
    scale,
    markers,
    markerColor,
    markerSize,
    direction,
    initialLatitude,
    initialLongitude,
    oceanColor,
    graticuleColor,
    showGrid,
    stopOnHover,
    dragSpeed,
  ]);

  useEffect(() => {
    for (const mesh of markerMeshesRef.current) {
      const isActive = highlight != null && mesh.userData.id === highlight;
      mesh.material.color.set(isActive ? highlightColor : markerColor);
      mesh.scale.setScalar(mesh.userData.baseScale * (isActive ? 1.9 : 1));
    }
  }, [highlight, highlightColor, markerColor]);

  return <div ref={containerRef} className={className} style={{ position: "relative" }} />;
}

export default Globe;
