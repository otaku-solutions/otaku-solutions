"use client";

import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { createNoise3D } from "simplex-noise";
import { cn } from "@/lib/utils";

interface OrbVisualizerProps {
  volumeLevel: number;
  isActive: boolean;
  isSpeaking: boolean;
  onClick: () => void;
  className?: string;
}

export function OrbVisualizer({
  volumeLevel,
  isActive,
  isSpeaking,
  onClick,
  className,
}: OrbVisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const ballRef = useRef<THREE.Mesh | null>(null);
  const originalPositionsRef = useRef<Float32Array | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const noise = useRef(createNoise3D());

  const initViz = useCallback(() => {
    if (!containerRef.current) return;

    // Clean up existing renderer
    if (rendererRef.current) {
      rendererRef.current.dispose();
      containerRef.current.innerHTML = "";
    }

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const group = new THREE.Group();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 100);
    camera.position.set(0, 0, 30);
    camera.lookAt(scene.position);

    scene.add(camera);
    sceneRef.current = scene;
    groupRef.current = group;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // Create icosahedron geometry (sphere-like)
    const icosahedronGeometry = new THREE.IcosahedronGeometry(10, 8);
    const lambertMaterial = new THREE.MeshLambertMaterial({
      color: 0xffffff,
      wireframe: true,
    });

    const ball = new THREE.Mesh(icosahedronGeometry, lambertMaterial);
    ball.position.set(0, 0, 0);
    ballRef.current = ball;

    // Store original positions for reset
    originalPositionsRef.current = new Float32Array(
      ball.geometry.attributes.position.array
    );

    group.add(ball);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const spotLight = new THREE.SpotLight(0xffffff);
    spotLight.intensity = 0.9;
    spotLight.position.set(-10, 40, 20);
    spotLight.lookAt(ball.position);
    spotLight.castShadow = true;
    scene.add(spotLight);

    scene.add(group);

    container.appendChild(renderer.domElement);
  }, []);

  const render = useCallback(() => {
    if (
      !groupRef.current ||
      !ballRef.current ||
      !cameraRef.current ||
      !rendererRef.current ||
      !sceneRef.current
    ) {
      return;
    }

    // Slow rotation
    groupRef.current.rotation.y += 0.005;

    rendererRef.current.render(sceneRef.current, cameraRef.current);
    animationFrameRef.current = requestAnimationFrame(render);
  }, []);

  const onWindowResize = useCallback(() => {
    if (!cameraRef.current || !rendererRef.current || !containerRef.current)
      return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    cameraRef.current.aspect = width / height;
    cameraRef.current.updateProjectionMatrix();
    rendererRef.current.setSize(width, height);
  }, []);

  const updateBallMorph = useCallback(
    (mesh: THREE.Mesh, volume: number) => {
      const geometry = mesh.geometry as THREE.BufferGeometry;
      const positionAttribute = geometry.getAttribute("position");

      for (let i = 0; i < positionAttribute.count; i++) {
        const vertex = new THREE.Vector3(
          positionAttribute.getX(i),
          positionAttribute.getY(i),
          positionAttribute.getZ(i)
        );

        const offset = 10;
        const amp = 2.5;
        const time = window.performance.now();
        vertex.normalize();
        const rf = 0.00001;
        const distance =
          offset +
          volume * 4 +
          noise.current(
            vertex.x + time * rf * 7,
            vertex.y + time * rf * 8,
            vertex.z + time * rf * 9
          ) *
            amp *
            volume;
        vertex.multiplyScalar(distance);

        positionAttribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
      }

      positionAttribute.needsUpdate = true;
      geometry.computeVertexNormals();
    },
    []
  );

  const resetBallMorph = useCallback(
    (mesh: THREE.Mesh, originalPositions: Float32Array) => {
      const geometry = mesh.geometry as THREE.BufferGeometry;
      const positionAttribute = geometry.getAttribute("position");

      for (let i = 0; i < positionAttribute.count; i++) {
        positionAttribute.setXYZ(
          i,
          originalPositions[i * 3],
          originalPositions[i * 3 + 1],
          originalPositions[i * 3 + 2]
        );
      }

      positionAttribute.needsUpdate = true;
      geometry.computeVertexNormals();
    },
    []
  );

  // Initialize Three.js scene
  useEffect(() => {
    initViz();
    render();

    window.addEventListener("resize", onWindowResize);

    return () => {
      window.removeEventListener("resize", onWindowResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (rendererRef.current) {
        rendererRef.current.dispose();
      }
    };
  }, [initViz, render, onWindowResize]);

  // Update morph based on volume and active state
  useEffect(() => {
    if (isActive && ballRef.current) {
      updateBallMorph(ballRef.current, volumeLevel);
    } else if (!isActive && ballRef.current && originalPositionsRef.current) {
      resetBallMorph(ballRef.current, originalPositionsRef.current);
    }
  }, [volumeLevel, isActive, updateBallMorph, resetBallMorph]);

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={cn(
        "h-72 w-72 cursor-pointer transition-opacity",
        !isActive && "opacity-70 hover:opacity-100",
        isSpeaking && "opacity-100",
        className
      )}
    />
  );
}
