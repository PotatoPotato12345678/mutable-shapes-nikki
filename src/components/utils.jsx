import { GUI } from "lil-gui";

export function createGUI(props) {
  const gui = new GUI();

  const title = props.title || "controller";
  const mesh = props.mesh;

  const meshFolder = gui.addFolder(title);
  meshFolder.add(mesh.rotation, "x", 0, Math.PI * 2);
  meshFolder.add(mesh.rotation, "y", 0, Math.PI * 2);
  meshFolder.add(mesh.rotation, "z", 0, Math.PI * 2);
  meshFolder.add(mesh.position, "x", -10, 10);
  meshFolder.add(mesh.position, "y", -10, 10);
  meshFolder.add(mesh.position, "z", -100, 1000);
}

export function getInkWidth(ink) {
  const span = document.createElement("span");
  span.textContent = ink;
  span.style.fontFamily = "'Noto Sans Mono', monospace";
  span.style.fontSize = `64px`;
  span.style.whiteSpace = "pre";
  span.style.position = "absolute";
  span.style.visibility = "hidden";
  document.body.appendChild(span);
  const textWidth = span.offsetWidth;
  document.body.removeChild(span);
  return textWidth;
}

export function refocus(inputRef) {
  console.log("blurred");
  inputRef.current?.focus();
}
