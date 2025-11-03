import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import helvetikerJson from "three/examples/fonts/helvetiker_regular.typeface.json";
import { Font } from "three/examples/jsm/loaders/FontLoader.js";
import { render } from "./gadgetries";

export default function DiaryEditor() {
  const canvasRef = useRef(null);

  const renderer = useRef(null);
  const scene = useRef(null);
  const camera = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // create renderer and let three manage the canvas element
    renderer.current = new THREE.WebGLRenderer({ antialias: true });
    const pixelRatio = window.devicePixelRatio;
    renderer.current.setPixelRatio(pixelRatio || 1);
    const width = Math.floor(canvas.clientWidth * pixelRatio);
    const height = Math.floor(canvas.clientHeight * pixelRatio);
    renderer.current.setSize(width, height, false);
    canvas.appendChild(renderer.current.domElement);

    // Frustum
    const fov = 75;
    const aspect = canvas.clientWidth / Math.max(canvas.clientHeight, 1);
    const near = 0.1;
    const far = 5;
    camera.current = new THREE.PerspectiveCamera(fov, aspect, near, far);

    // camera position
    camera.current.position.z = 2;

    // initialize scene
    scene.current = new THREE.Scene();

    // initialize a font
    let geometry, material, textMesh;

    // create a geometry
    geometry = new TextGeometry("Hello", {
      font: new Font(helvetikerJson),
      size: 1,
      height: 0.2, // depth of the text
      curveSegments: 12,
      bevelEnabled: false,
    });
    material = new THREE.MeshBasicMaterial({ color: 0x44aa88 });
    textMesh = new THREE.Mesh(geometry, material);

    // add the cube to the scene
    scene.current.add(textMesh);

    // start render loop
    requestAnimationFrame((t) =>
      render(t, renderer.current, scene.current, camera.current, textMesh)
    );

    // cleanup on unmount
    return () => {
      if (
        renderer.current &&
        renderer.current.domElement &&
        canvas.contains(renderer.current.domElement)
      ) {
        canvas.removeChild(renderer.current.domElement);
      }
      renderer.current.dispose();
    };
  }, []);

  return <div ref={canvasRef} style={{ width: "100vw", height: "100vh" }} />;
}
