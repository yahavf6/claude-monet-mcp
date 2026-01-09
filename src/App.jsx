import { useState, useCallback } from 'react';
import { Excalidraw, exportToSvg } from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';

// Simple debounce utility
const debounce = (fn, ms) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), ms);
  };
};

function App() {
  const [excalidrawAPI, setExcalidrawAPI] = useState(null);

  // Sync SVG to server on each change (debounced)
  const syncSvg = useCallback(
    debounce(async (elements, appState, files) => {
      if (!elements.length) {
        // Send empty SVG if no elements
        await fetch('/api/svg', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ svg: '' })
        });
        return;
      }

      try {
        const svg = await exportToSvg({
          elements,
          appState: { ...appState, exportWithDarkMode: false },
          files
        });

        await fetch('/api/svg', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ svg: svg.outerHTML })
        });
      } catch (err) {
        console.error('Failed to sync SVG:', err);
      }
    }, 500),
    []
  );

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Excalidraw
        excalidrawAPI={(api) => setExcalidrawAPI(api)}
        onChange={syncSvg}
        UIOptions={{
          canvasActions: {
            loadScene: false,
            export: false,
            saveAsImage: false,
          }
        }}
      />
    </div>
  );
}

export default App;
