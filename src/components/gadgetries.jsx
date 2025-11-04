import { CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";

export function render(
  time,
  rendererRef,
  sceneRef,
  cameraRef,
  inkMeshRef,
  cursorMeshRef
) {
  const rate = Math.floor(Date.now() / 750) % 4;
  cursorMeshRef.current.visible = rate === 0 || rate === 1;
  rendererRef.current.render(sceneRef.current, cameraRef.current);
  requestAnimationFrame((t) =>
    render(t, rendererRef, sceneRef, cameraRef, inkMeshRef, cursorMeshRef)
  );
}
export function handleKeyDown(e, setInk) {
  if (e.key === "Enter") {
    inkMeshRef((prev) => prev + "\n"); // add newline character
  }
}

export function addInkInstance(sceneRef, inkMeshRef, ink) {
  const textDiv = document.createElement("div");
  textDiv.textContent = ink;
  textDiv.style.fontSize = "64px";
  textDiv.style.color = "#6f742eff";
  textDiv.style.fontFamily = "Noto Sans Mono, monospace";
  textDiv.style.whiteSpace = "pre";
  inkMeshRef.current.push(new CSS3DObject(textDiv));
  sceneRef.current.add(inkMeshRef.current.at(-1));
}

export function createCursor(sceneRef, cursorMeshRef) {
  const cursorDiv = document.createElement("div");
  cursorDiv.style.width = "5px";
  cursorDiv.style.height = "64px";
  cursorDiv.style.background = "#6f742eff";
  cursorMeshRef.current = new CSS3DObject(cursorDiv);
  cursorMeshRef.current.position.x = 200;

  sceneRef.current.add(cursorMeshRef.current);
}
