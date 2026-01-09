import { useState, useCallback } from 'react';
import { Excalidraw, exportToSvg, MainMenu } from '@excalidraw/excalidraw';
import '@excalidraw/excalidraw/index.css';
import './App.css';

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
    <div className="app-container">
      <header className="app-header">
        <img src="/claude-monet-mcp-with-text.webp" alt="Claude Monet MCP" className="logo" />
      </header>
      <div className="excalidraw-container">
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
        >
          <MainMenu>
            <MainMenu.DefaultItems.ToggleTheme />
            <MainMenu.DefaultItems.ChangeCanvasBackground />
            <MainMenu.DefaultItems.ClearCanvas />
            <MainMenu.DefaultItems.Help />
          </MainMenu>
        </Excalidraw>
      </div>
    </div>
  );
}

export default App;
