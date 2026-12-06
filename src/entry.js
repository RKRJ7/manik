// Keep the cinematic experience and its styles out of workspace page loads.
if (location.pathname === '/') {
  import('./main.jsx');
} else {
  import('./studio/App.jsx');
}
