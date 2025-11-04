import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  CSS3DRenderer,
  CSS3DObject,
} from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { render, addInkInstance, createCursor } from "./gadgetries";
import { createGUI, getInkWidth, refocus, handleKeyDown } from "./utils";

export default function DiaryEditor() {
  const canvasRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);

  // mesh refs
  const inkObjRef = useRef([]);
  const cursorObjRef = useRef(null);

  // content state
  // inputRef allows IME composition
  // ink is the displaying text content of the current line
  const inputRef = React.useRef(null);
  const [ink, setInk] = React.useState("Leaves");

  useEffect(() => {
    if (!canvasRef.current) return;

    // focus the inputRef to capture keyboard inputs
    inputRef.current?.focus();

    // create rendererRef and let three manage the canvasRef.current element
    rendererRef.current = new CSS3DRenderer();

    const width = canvasRef.current.clientWidth;
    const height = canvasRef.current.clientHeight;
    rendererRef.current.setSize(width, height, false);
    canvasRef.current.appendChild(rendererRef.current.domElement);

    // Frustum
    const fov = 75;
    const aspect = width / height;
    const near = 0.1;
    const far = 100;
    // initilize camera
    cameraRef.current = new THREE.PerspectiveCamera(fov, aspect, near, far);
    cameraRef.current.position.z = 600;

    // initialize sceneRef.current
    sceneRef.current = new THREE.Scene();

    // initialize inkObjRef
    addInkInstance(sceneRef, inkObjRef, ink);

    // create cursor
    createCursor(sceneRef, cursorObjRef);

    // start render loop
    requestAnimationFrame((t) =>
      render(t, rendererRef, sceneRef, cameraRef, cursorObjRef)
    );

    // DOM-Related Ref cannot ensure the canvasRef in the cleanup closure
    // Therefore, capture it here
    const canvas = canvasRef.current;

    // create GUI controllers
    // later fix
    const numInkObj = inkObjRef.current.length;
    if (numInkObj > 0) {
      for (let i = 0; i < numInkObj; i++) {
        createGUI("Text Geometry {" + i + "}", inkObjRef.current.at(i).content);
      }
    }
    createGUI("Camera", cameraRef.current);

    // cleanup on unmount
    return () => {
      if (rendererRef.current) {
        if (
          rendererRef.current.domElement &&
          canvas &&
          canvas.contains(rendererRef.current.domElement)
        ) {
          inkObjRef.current = [];
          sceneRef.current = null;
          cameraRef.current = null;
          canvas.removeChild(rendererRef.current.domElement);
        }
      }
    };
  }, []);

  // cursor position update
  useEffect(() => {
    if (!inkObjRef.current || !cursorObjRef.current) return;

    inkObjRef.current.at(-1).content.element.textContent = ink;
    const textWidth = getInkWidth(ink);
    cursorObjRef.current.position.x = textWidth / 2 + 20;
  }, [ink]);

  return (
    <>
      <input
        ref={inputRef}
        value={ink}
        onChange={(e) => setInk(e.target.value)} // update ink state on input change
        style={{
          // invisible input to capture keyboard inputs
          position: "absolute",
          opacity: 0,
          pointerEvents: "none",
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            setInk("");
            addInkInstance(sceneRef, inkObjRef, ink, true);
          }
        }}
        onBlur={() => refocus(inputRef)}
      />
      <div ref={canvasRef} style={{ width: "100vw", height: "100vh" }} />
    </>
  );
}
