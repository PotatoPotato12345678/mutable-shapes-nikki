import { CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import { initializeInkDiv, getInkWidth } from "./utils";

export function render(
  time,
  rendererRef,
  sceneRef,
  cameraRef,
  inkObjRef,
  cursorMeshRef
) {
  const rate = Math.floor(Date.now() / 750) % 4;
  cursorMeshRef.current.visible = rate === 0 || rate === 1;
  rendererRef.current.render(sceneRef.current, cameraRef.current);
  requestAnimationFrame((t) =>
    render(t, rendererRef, sceneRef, cameraRef, inkObjRef, cursorMeshRef)
  );
}

export function addInkInstance(sceneRef, inkObjRef, ink = null) {
  const inkDiv = initializeInkDiv(ink);
  const inkObject = new CSS3DObject(inkDiv);

  if (inkObjRef.current.length === 0) {
    inkObject.position.x = 0;
    inkObject.position.y = 0;
    inkObject.position.z = 0;
  } else {
    inkObject.rotation.x = 100;
    inkObject.rotation.y = 100;
    inkObject.rotation.z = 100;
    inkObject.position.x = 100;
    inkObject.position.y = 100;
    inkObject.position.z = 100;
  }
  inkObjRef.current.push(inkObject);
  sceneRef.current.add(inkObjRef.current.at(-1));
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
