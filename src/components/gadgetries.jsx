import { CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { initializeInkDiv } from "./utils";
import shapeJson from "../shapes.json";

export function render(time, rendererRef, sceneRef, cameraRef, cursorMeshRef) {
  const rate = Math.floor(Date.now() / 800) % 2;
  cursorMeshRef.current.visible = rate === 0;
  rendererRef.current.render(sceneRef.current, cameraRef.current);
  requestAnimationFrame((t) =>
    render(t, rendererRef, sceneRef, cameraRef, cursorMeshRef)
  );
}

export function createCursor(sceneRef, cursorObjRef) {
  const cursorDiv = document.createElement("div");
  cursorDiv.style.width = "5px";
  cursorDiv.style.height = "64px";
  cursorDiv.style.background = "#6f742eff";
  cursorObjRef.current = new CSS3DObject(cursorDiv);
  cursorObjRef.current.position.x = 200;

  sceneRef.current.add(cursorObjRef.current);
}

export function addInkInstance(sceneRef, inkObjRef, ink = "", newLine = false) {
  const inkDiv = initializeInkDiv(ink);
  const inkObj = new CSS3DObject(inkDiv);
  const shapeTypes = Object.keys(shapeJson);

  let shapeType = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];

  const numInkObj = inkObjRef.current.length;
  const shapeId = numInkObj + 1;

  if (numInkObj === 0) {
    inkObj.position.x = 0;
    inkObj.position.y = 0;
    inkObj.position.z = 0;
  } else {
    inkObj.position.x = 100;
    inkObj.position.y = 100;
    inkObj.position.z = 0;
  }

  if (newLine) {
    const lastInkObject = inkObjRef.current?.at(-1).content;
    shapeType = lastInkObject?.shapeType || "Unknown";
    inkObj.position.x = lastInkObject?.position.x || 0;
    inkObj.position.y = lastInkObject?.position.y - 100 || 0;
    inkObj.position.z = lastInkObject?.position.z || 0;
  }

  inkObjRef.current.push({
    shapeId: shapeId,
    shapeType: shapeType,
    newLine: newLine,
    content: inkObj,
  });
  sceneRef.current.add(inkObjRef.current.at(-1).content);
}
