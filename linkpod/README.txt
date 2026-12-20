LoadSense LinkPod Standalone 3D Website
========================================

DEPLOYMENT
1. Extract the archive and upload index.html together with the assets, models,
   audio, and draco folders to any static web host.
2. Root domains and subdirectories are supported; all production asset paths
   are relative.
3. Serve the page over HTTP/HTTPS. Opening index.html through file:// is not
   supported because browsers restrict local 3D model loading.
4. No Node.js, Kimi, Edit3D, database, or backend service is required.

EMBED IN AN EXISTING PAGE
<iframe
  src="https://your-domain.example/linkpod/index.html"
  title="LoadSense LinkPod 3D Deconstruction"
  style="width:100%;aspect-ratio:16/9;border:0;display:block"
  allow="autoplay; fullscreen"
  loading="lazy">
</iframe>

CONTROLS
- Play/Pause, Replay, and timeline seeking.
- Explode 7 Layers jumps to the 11.5-second deconstruction view.
- Director Camera/Free Orbit switches between guided and manual viewing.
- Free Orbit supports rotation and zoom.
- Sound is off by default and starts only after a visitor enables it.

OPTIONAL JAVASCRIPT API
window.LinkPodViewer.play()
window.LinkPodViewer.pause()
window.LinkPodViewer.seek(11.5)
window.LinkPodViewer.setCameraMode(false)  // Free Orbit
window.LinkPodViewer.setCameraMode(true)   // Director Camera
window.LinkPodViewer.setParameter('cyber_design', 'spacing', 18)
window.LinkPodViewer.setParameter('cyber_design', 'glow', 1.2)

SCOPE
This package presents an engineering concept, not production-ready CAD or a
validated manufacturing design. Models, animation, and synthesized audio were
created for this project; no third-party music is included.
