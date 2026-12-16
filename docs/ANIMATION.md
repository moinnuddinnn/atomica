# ATOMICA Animation Engine

## Technology

- Anime.js
- Three.js
- Zustand

## Architecture

AtomicAnimationController manages independent
electron orbit animations.

Each electron shell contains a stationary ring
and an independently rotating electron group.

Three.js renders the scene.

Anime.js controls visual transformations.

Zustand manages playback state and animation speed.

## Playback Controls

- Play
- Pause
- Reset
- Adjustable speed from 0.25x to 4x
- Independent camera rotation

## Resource Management

Animations must be cancelled before their
associated scene objects are discarded.

Animation controllers are disposed when the
selected atom changes or the viewport unmounts.

## Scientific Limitations

Current electron revolutions are illustrative.

Animation periods are chosen for visual clarity
and do not represent physical orbital periods.

Electron trajectories must not be interpreted
as quantum mechanical trajectories.

Scientific computation time and animation time
are independent.

## Future Development

- Electron excitation timelines
- Photon emission animations
- Camera transitions
- Quantum orbital transitions
- Nuclear transformation animations
