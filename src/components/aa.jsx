import React, { useEffect, useRef } from "react";
import * as THREE from "three";
// --- changed ---
import {
  CSS3DRenderer,
  CSS3DObject,
} from "three/examples/jsm/renderers/CSS3DRenderer.js";
// --- end ---
import { render } from "./gadgetries";
import { createGUI } from "./utils";

export default function DiaryEditor() {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);

  const inkMeshRef = useRef(null);
  const cursorMeshRef = useRef(null);

  const inputRef = React.useRef(null);
  const [ink, setInk] = React.useState("Leaves");

  useEffect(() => {
    if (!canvasRef.current) return;
    // --- changed ---
    rendererRef.current = new CSS3DRenderer();
    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;
    rendererRef.current.setSize(width, height);
    canvasRef.current.appendChild(rendererRef.current.domElement);
    // --- end ---

    const fov = 75;
    const aspect = width / height;
    const near = 0.1;
    const far = 100;
    cameraRef.current = new THREE.PerspectiveCamera(fov, aspect, near, far);
    cameraRef.current.position.z = 600;

    sceneRef.current = new THREE.Scene();

    // --- changed ---
    const textDiv = document.createElement("div");
    textDiv.textContent = ink;
    textDiv.style.fontSize = "64px";
    textDiv.style.color = "#44aa88";
    textDiv.style.fontFamily = "Noto Sans Mono, monospace";
    textDiv.style.whiteSpace = "pre";
    inkMeshRef.current = new CSS3DObject(textDiv);
    sceneRef.current.add(inkMeshRef.current);

    const cursorDiv = document.createElement("div");
    cursorDiv.style.width = "2px";
    cursorDiv.style.height = "64px";
    cursorDiv.style.background = "#000";
    cursorMeshRef.current = new CSS3DObject(cursorDiv);
    cursorMeshRef.current.position.x = 200;
    sceneRef.current.add(cursorMeshRef.current);
    // --- end ---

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

    const canvas = canvasRef.current;
    createGUI({ title: "Text Object", mesh: inkMeshRef.current });
    createGUI({ title: "Camera", mesh: cameraRef.current });

    return () => {
      if (rendererRef.current) {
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

  // focus input on mount and on outside clicks
  useEffect(() => {
    inputRef.current?.focus();
    const handleClick = (e) => {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        inputRef.current.focus();
      }
    };
    document.addEventListener("pointerdown", handleClick);
    return () => document.removeEventListener("pointerdown", handleClick);
  }, []);

  // --- changed ---
  useEffect(() => {
    if (!inkMeshRef.current || !cursorMeshRef.current) return;
    inkMeshRef.current.element.textContent = ink;

    const span = document.createElement("span");
    span.textContent = ink;
    span.style.fontFamily = "'Noto Sans Mono', monospace";
    span.style.fontSize = `64px`;
    span.style.whiteSpace = "pre";
    span.style.position = "absolute";
    span.style.visibility = "hidden";
    span.style.top = "-9999px";
    document.body.appendChild(span);

    const textWidth = span.offsetWidth;
    document.body.removeChild(span);

    cursorMeshRef.current.position.x = textWidth / 2 + 20;
  }, [ink]);
  // --- end ---

  return (
    <>
      <input
        ref={inputRef}
        value={ink}
        onChange={(e) => setInk(e.target.value)}
        style={{
          position: "absolute",
          opacity: 0,
          pointerEvents: "auto",
        }}
      />
      <div ref={canvasRef} style={{ width: "100vw", height: "100vh" }} />
    </>
  );
}
