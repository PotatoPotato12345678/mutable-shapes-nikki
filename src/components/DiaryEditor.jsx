import React, { use, useEffect, useRef } from "react";
import * as THREE from "three";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import { render } from "./gadgetries";
import { Font } from "three/examples/jsm/loaders/FontLoader.js";
import helvetikerJson from "three/examples/fonts/helvetiker_regular.typeface.json";
import { createGUI } from "./utils";

export default function DiaryEditor() {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);

  // mesh refs
  const inkMeshRef = useRef(null);
  const cursorMeshRef = useRef(null);

  // content state
  // inputRef allows IME composition
  // ink is the final text content
  const inputRef = React.useRef(null);
  const [ink, setInk] = React.useState("Leaves");

  // initialize a font
  const font = new Font(helvetikerJson);

  useEffect(() => {
    if (!canvasRef.current) return;
    inputRef.current?.focus();

    // create rendererRef and let three manage the canvasRef.current element
    rendererRef.current = new THREE.WebGLRenderer({ antialias: true });

    const pixelRatio = window.devicePixelRatio;
    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;
    rendererRef.current.setPixelRatio(pixelRatio || 1);
    rendererRef.current.setSize(width, height, false);
    canvasRef.current.appendChild(rendererRef.current.domElement);

    // Frustum
    const fov = 75;
    const aspect = width / height;
    const near = 0.1;
    const far = 100;

    // initilize camera
    cameraRef.current = new THREE.PerspectiveCamera(fov, aspect, near, far);
    cameraRef.current.position.z = 2;

    // initialize sceneRef.current
    sceneRef.current = new THREE.Scene();
    sceneRef.current.background = new THREE.Color(0xffffff);

    // create a geometry
    const shapes = font.generateShapes(ink, 1);
    const geometry = new THREE.ShapeGeometry(shapes);

    // center the geometry (0, 0, 0)
    geometry.center();

    // initialize inks to the sceneRef.current
    const material = new THREE.MeshPhongMaterial({ color: 0x44aa88 });
    inkMeshRef.current = new THREE.Mesh(geometry, material);
    sceneRef.current.add(inkMeshRef.current);

    // create cursor
    const cursorGeom = new THREE.BoxGeometry(0.01, 1, 0.01);
    const cursorMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    cursorMeshRef.current = new THREE.Mesh(cursorGeom, cursorMat);
    sceneRef.current.add(cursorMeshRef.current);

    // start render loop
    requestAnimationFrame((t) =>
      render(
        t,
        rendererRef.current,
        sceneRef.current,
        cameraRef.current,
        inkMeshRef.current,
        cursorMeshRef.current
      )
    );

    // DOM-Related Ref cannot ensure the canvasRef in the cleanup closure
    // Therefore, capture it here
    const canvas = canvasRef.current;

    // create GUI controllers
    createGUI({ title: "Text Geometry", mesh: inkMeshRef.current });
    createGUI({ title: "Camera", mesh: cameraRef.current });

    // cleanup on unmount
    return () => {
      if (rendererRef.current) {
        rendererRef.current.dispose();
        if (
          rendererRef.current.domElement &&
          canvas &&
          canvas.contains(rendererRef.current.domElement)
        ) {
          canvas.removeChild(rendererRef.current.domElement);
        }
      }
    };
  }, []);

  // update the ink mesh when ink state changes
  useEffect(() => {
    if (!sceneRef.current || !inkMeshRef.current) return;

    // create a geometry
    const shapes = font.generateShapes(ink, 1);
    const geometry = new THREE.ShapeGeometry(shapes);

    // center the geometry (0, 0, 0)
    geometry.center();

    inkMeshRef.current.geometry.dispose();
    inkMeshRef.current.geometry = geometry;

    const inkWidth = geometry.boundingBox
      ? geometry.boundingBox.max.x - geometry.boundingBox.min.x
      : 0;
    cursorMeshRef.current.position.x = inkWidth / 2 + 0.12;
  }, [ink]);

  // handle keydown events to update ink state
  // useEffect(() => {
  //   function handleKeyDown(e) {
  //     if (e.key === "Backspace") {
  //       setInk((t) => t.slice(0, -1));
  //     } else if (e.key.length === 1) {
  //       setInk((t) => t + e.key);
  //     }
  //   }
  //   window.addEventListener("keydown", handleKeyDown);
  //   return () => window.removeEventListener("keydown", handleKeyDown);
  // }, []);

  return (
    <>
      <input
        ref={inputRef}
        value={ink}
        onChange={(e) => setInk(e.target.value)}
        style={{
          position: "absolute",
          opacity: 0,
          pointerEvents: "none",
        }}
      />
      <div ref={canvasRef} style={{ width: "100vw", height: "100vh" }} />
    </>
  );
}
