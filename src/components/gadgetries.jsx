function render(time, renderer, scene, camera, mesh) {
  // set a animation
  time *= 0.001;
  const speed = 1;
  const rot = time * speed;
  mesh.rotation.x = rot;
  mesh.rotation.y = rot;

  // render the scene
  renderer.render(scene, camera);
  requestAnimationFrame((t) => render(t, renderer, scene, camera, mesh));
}

export { render };
