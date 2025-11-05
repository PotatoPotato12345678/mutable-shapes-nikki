import { GUI } from "lil-gui";
import worldSettings from "../worldSettings.json";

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

export function getInkSize(ink) {
  const span = document.createElement("span");
  span.textContent = ink;
  span.style.fontFamily = worldSettings.ink.fontFamily;
  span.style.fontSize = worldSettings.ink.fontSize;
  span.style.whiteSpace = worldSettings.ink.whiteSpace;
  span.style.position = "absolute";
  span.style.visibility = "hidden";
  document.body.appendChild(span);
  const width = span.offsetWidth;
  const height = span.offsetHeight;
  document.body.removeChild(span);
  return { width, height };
}

export function refocus(inputRef) {
  console.log("blurred");
  inputRef.current?.focus();
}

export function initializeInkDiv(ink) {
  const inkDiv = document.createElement("div");
  if (ink === "") {
    inkDiv.textContent = "";
  } else {
    inkDiv.textContent = ink;
  }
  inkDiv.style.fontSize = worldSettings.ink.fontSize;
  inkDiv.style.color = worldSettings.ink.color;
  inkDiv.style.fontFamily = worldSettings.ink.fontFamily;
  inkDiv.style.whiteSpace = worldSettings.ink.whiteSpace;

  return inkDiv;
}
