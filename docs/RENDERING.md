# ATOMICA Rendering Engine

## Technology

- Three.js
- WebGL
- Perspective camera
- OrbitControls
- Physically based materials

## Architecture

SceneManager owns the rendering lifecycle.

Geometry generators create independent scene objects.

React components synchronize the selected element
and simulation mode with the renderer.

## Resource Management

- Geometry disposal
- Material disposal
- Animation loop cancellation
- ResizeObserver disconnection
- Camera control disposal
- Renderer disposal

## Performance

The renderer uses a capped device pixel ratio.

Shared geometries and materials reduce duplication.

## Scientific Limitations

The initial atomic preview is illustrative.

Electron counts and shell populations are data-driven.

Circular trajectories and visual distances are
not physically accurate quantum predictions.

The nucleus is currently represented symbolically.

The renderer does not calculate nuclear stability.

## Future Development

- Anime.js animation orchestration
- Hydrogenic energy-level transitions
- Proton and neutron visualization
- Three-dimensional atomic orbitals
- Electron probability clouds
- GPU particle rendering
