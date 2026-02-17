import GUI from "lil-gui";
import * as THREE from "three";
import { Renderer } from "./lib/renderer";
import { Geometry } from "./lib/geometry";

const canvas = document.getElementById("webgl-canvas") as HTMLCanvasElement;
if (!canvas) {
  throw new Error("Canvas element not found");
}

const gui = new GUI();
const renderer = new Renderer(canvas);

const cylinder = new Geometry({
  edgeCount: 100,
});

renderer.scene.add(cylinder.mesh);

const config = {
  wireframe: cylinder.wireframe,
  edgeCount: cylinder.edgeCount,
};

gui.add(config, "wireframe").onChange((value: boolean) => {
  cylinder.wireframe = value;
  (cylinder.mesh.material as THREE.MeshBasicMaterial).wireframe = value;
});

gui.add(config, "edgeCount", 3, 10000000).onChange((value: number) => {
  cylinder.updateEdgeCount(value);
});

let startTime = Date.now() * 0.001;
renderer.animate(() => {
  const base = Date.now() * 0.001;
  const elapsedTime = base - startTime;

  cylinder.updateTime(elapsedTime);
});
