import { GUI } from "lil-gui";
import worldSettings from "../worldSettings.json";
import { CSS3DObject } from "three/examples/jsm/renderers/CSS3DRenderer.js";
import * as THREE from "three";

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
  inputRef.current?.focus();
}

export function initializeInkDiv() {
  const inkDiv = document.createElement("div");
  inkDiv.textContent = "";
  inkDiv.style.fontSize = worldSettings.ink.fontSize;
  inkDiv.style.color = worldSettings.ink.color;
  inkDiv.style.fontFamily = worldSettings.ink.fontFamily;
  inkDiv.style.whiteSpace = worldSettings.ink.whiteSpace;

  return inkDiv;
}

export function makeCurve() {
  const p0 = new THREE.Vector3(0, 0, 0);
  const p1 = new THREE.Vector3(200, 100, 20);
  const p2 = new THREE.Vector3(300, 500, 40);
  const p3 = new THREE.Vector3(1000, 100, 0);

  const curve = new THREE.CubicBezierCurve3(p0, p1, p2, p3);
  const cLength = curve.getLength();

  const points = curve.getPoints(
    Math.floor(
      cLength / parseInt(worldSettings.ink.fontSize.replace("px", ""))
    ) - 1
  );

  const canvas = document.createElement("canvas");
  canvas.width = 2000;
  canvas.height = 600;
  const ctx = canvas.getContext("2d");
  ctx.font = worldSettings.ink.fontSize + " " + worldSettings.ink.fontFamily;
  ctx.fillStyle = worldSettings.ink.color;
  ctx.textBaseline = "middle";

  const tlength = 100;
  const step = Math.floor(points.length / Math.max(tlength, 1));

  for (let i = 0; i < tlength; i++) {
    const idx = i * step;
    const pos = points[idx];

    // Calculate tangent for rotation
    let angle = 0;
    if (points[idx + 1]) {
      const tangent = points[idx + 1].clone().sub(pos).normalize();
      angle = Math.atan2(tangent.y, tangent.x); // 2D approx
    }

    ctx.save();
    ctx.translate(pos.x + canvas.width / 2, canvas.height / 2 - pos.y); // k canvas
    ctx.rotate(angle);
    ctx.restore();
  }
  const inkObj = new CSS3DObject(canvas);
  inkObj.position.copy(points[0]);

  return { inkObj, canvas, ctx, points };
}

export function updateCurveInk(ink, ctx, canvas, points) {
  // Clear previous drawing
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const step = Math.floor(points.length / Math.max(ink.length, 1));

  for (let i = 0; i < ink.length; i++) {
    const idx = i * step;
    const pos = points[idx];

    // Calculate tangent for rotation
    let angle = 0;
    if (points[idx + 1]) {
      const tangent = points[idx + 1].clone().sub(pos).normalize();
      angle = Math.atan2(tangent.y, tangent.x); // 2D approx
    }

    ctx.save();
    ctx.translate(pos.x + canvas.width / 2, canvas.height / 2 - pos.y);
    ctx.rotate(angle);
    ctx.fillText(ink[i], 0, 0);
    ctx.restore();
  }
}
