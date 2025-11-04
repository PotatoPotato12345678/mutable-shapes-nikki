function render(time, renderer, scene, camera, mesh, cursor) {
  // set a animation
  // time *= 0.001;
  // const speed = 1;
  // const rot = time * speed;
  // mesh.position.x = 0;
  // mesh.position.y = 0;

  // render the scene
  const rate = Math.floor(Date.now() / 750) % 4;
  cursor.visible = rate === 0 || rate === 1;
  renderer.render(scene, camera);

  requestAnimationFrame((t) =>
    render(t, renderer, scene, camera, mesh, cursor)
  );
}

export { render };
