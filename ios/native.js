// Keep the shared game's pause/save handler as the source of truth.
window.addEventListener('pagehide',()=>{ document.dispatchEvent(new Event('visibilitychange')); });
