import { CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { initializeInkDiv } from "./utils";
import shapeJson from "../shapes.json";
import worldSettings from "../worldSettings.json";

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
  cursorDiv.style.width = worldSettings.cursor.width;
  cursorDiv.style.height = worldSettings.cursor.height;
  cursorDiv.style.background = worldSettings.cursor.background;
  cursorObjRef.current = new CSS3DObject(cursorDiv);
  cursorObjRef.current.position.x = 200;

  sceneRef.current.add(cursorObjRef.current);
}

export function updateCursorPosition(inkObjRef, cursorObjRef, ink) {
  if (!inkObjRef.current || !cursorObjRef.current) return;
    const currentInkObj = inkObjRef.current.at(-1).content;
    currentInkObj.element.textContent = ink;
    const textWidth = getInkWidth(ink);
    cursorObjRef.current.position.x =
      currentInkObj.position.x + textWidth / 2 + 20;
    cursorObjRef.current.position.y = currentInkObj.position.y;
    cursorObjRef.current.position.z = currentInkObj.position.z;
}

export function addInkInstance(sceneRef, inkObjRef, ink = "", newLine = false) {
  const inkDiv = initializeInkDiv(ink);
  const inkObj = new CSS3DObject(inkDiv);
  const shapeTypes = Object.keys(shapeJson);

  let shapeType = "curve";
  //shapeTypes[Math.floor(Math.random() * shapeTypes.length)];

  const numInkObj = inkObjRef.current.length;
  const shapeId = numInkObj + 1;

  if (numInkObj === 0) {
    inkObj.position.x = 0;
    inkObj.position.y = 0;
    inkObj.position.z = 0;
  } else {
    const lastInkObject = inkObjRef.current?.at(-1).content;
    inkObj.position.x = lastInkObject.position.x;
    inkObj.position.y = lastInkObject.position.y;
    inkObj.position.z = lastInkObject.position.z;

    switch (shapeType) {
      case "up":
        break;
      case "down":
        break;
      case "left":
        break;
      case "right":
        break;
      case "diagonal":
        break;
      case "ellipse":
        break;
      case "curve":
        break;
      default:
        break;
    // inkObj.position.x = 100;
    // inkObj.position.y = 100;
    // inkObj.position.z = 0;
  }

  // if (newLine) {
  //   const lastInkObject = inkObjRef.current?.at(-1).content;
  //   shapeType = lastInkObject?.shapeType || "Unknown";

  //   // new start position
  //   inkObj.position.x = lastInkObject?.position.x || 0;
  //   inkObj.position.y = lastInkObject?.position.y - 100 || 0;
  //   inkObj.position.z = lastInkObject?.position.z || 0;
  // }

  inkObjRef.current.push({
    shapeId: shapeId,
    shapeType: shapeType,
    newLine: newLine,
    content: inkObj,
  });
  sceneRef.current.add(inkObjRef.current.at(-1).content);
}
