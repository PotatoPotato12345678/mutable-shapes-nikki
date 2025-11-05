import { CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import {
  initializeInkDiv,
  getInkSize,
  makeCurve,
  updateCurveInk,
} from "./utils";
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

  sceneRef.current.add(cursorObjRef.current);
}

export function updateCursorPosition(inkObjRef, cursorObjRef, ink) {
  if (!inkObjRef.current || !cursorObjRef.current) return;
  const currentInkObj = inkObjRef.current.at(-1).content;
  const currentContext = inkObjRef.current.at(-1).context;
  currentInkObj.element.textContent = ink;

  console.log("bb", inkObjRef.current.length);
  console.log("display, ink:", currentInkObj.element.textContent);

  const currentShapeType = inkObjRef.current.at(-1).shapeType;

  switch (currentShapeType) {
    case "right":
      const size = getInkSize(ink);
      cursorObjRef.current.position.x =
        currentInkObj.position.x + size.width / 2 + 20;
      cursorObjRef.current.position.y = currentInkObj.position.y;
      cursorObjRef.current.position.z = currentInkObj.position.z;
      break;
    case "curve":
      const { canvas, ctx, points } = currentContext;
      updateCurveInk(currentInkObj.element.textContent, ctx, canvas, points);
      break;
    default:
      break;
  }
}

export function addInkInstance(sceneRef, inkObjRef, newLine = false) {
  let shapeType;

  //const shapeTypes = Object.keys(shapeJson);

  const numInkObj = inkObjRef.current.length;
  if (numInkObj < 1) {
    shapeType = "right";
  } else {
    //shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
    shapeType = "curve";
  }

  const shapeId = numInkObj + 1;

  let inkObj;
  let context = {};
  // let lastInkObject = null;
  // if (numInkObj > 1) {
  //   lastInkObject = inkObjRef.current?.at(-1).content;
  // }

  switch (shapeType) {
    case "up":
      break;
    case "down":
      break;
    case "left":
      break;
    case "right":
      inkObj = new CSS3DObject(initializeInkDiv());
      inkObj.position.x = 0;
      inkObj.position.y = 0;
      inkObj.position.z = 0;
      break;
    case "diagonal":
      break;
    case "ellipse":
      break;
    case "curve":
      let canvas, ctx, points;
      ({ inkObj, canvas, ctx, points } = makeCurve());
      context = { canvas: canvas, ctx: ctx, points: points };
      break;
    default:
      break;
  }

  // if (lastInkObject) {
  //   inkObj.position.x = lastInkObject.position.x;
  //   inkObj.position.y = lastInkObject.position.y;
  //   inkObj.position.z = lastInkObject.position.z;
  // } else {
  //   inkObj.position.x = 0;
  //   inkObj.position.y = 0;
  //   inkObj.position.z = 0;
  // }

  inkObjRef.current.push({
    shapeId: shapeId,
    shapeType: shapeType,
    newLine: newLine,
    content: inkObj,
    context: context,
  });
  sceneRef.current.add(inkObjRef.current.at(-1).content);
}

// if (newLine) {
//   const lastInkObject = inkObjRef.current?.at(-1).content;
//   shapeType = lastInkObject?.shapeType || "Unknown";

//   // new start position
//   inkObj.position.x = lastInkObject?.position.x || 0;
//   inkObj.position.y = lastInkObject?.position.y - 100 || 0;
//   inkObj.position.z = lastInkObject?.position.z || 0;
// }
