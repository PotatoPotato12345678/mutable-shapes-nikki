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
