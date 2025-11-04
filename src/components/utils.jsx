import { GUI } from "lil-gui";

export function createGUI(title, inkObj) {
  const gui = new GUI();

  const inkObjFolder = gui.addFolder(title);
  inkObjFolder.add(inkObj.rotation, "x", 0, Math.PI * 2);
  inkObjFolder.add(inkObj.rotation, "y", 0, Math.PI * 2);
  inkObjFolder.add(inkObj.rotation, "z", 0, Math.PI * 2);
  inkObjFolder.add(inkObj.position, "x", -10, 10);
  inkObjFolder.add(inkObj.position, "y", -10, 10);
  inkObjFolder.add(inkObj.position, "z", -100, 1000);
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

export function initializeInkDiv(ink = null) {
  const inkDiv = document.createElement("div");
  if (ink == null) {
    inkDiv.textContent = "";
  } else {
    inkDiv.textContent = ink;
  }
  inkDiv.style.fontSize = "64px";
  inkDiv.style.color = "#6f742eff";
  inkDiv.style.fontFamily = "Noto Sans Mono, monospace";
  inkDiv.style.whiteSpace = "pre";

  return inkDiv;
}
