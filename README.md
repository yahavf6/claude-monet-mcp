# Claude Monet MCP

Give Claude "eyes" to see your sketches. Draw in Excalidraw, Claude reads the SVG.

## What is this?

A minimal MCP server (~200 lines) that lets you sketch UI layouts, flows, and ideas visually instead of describing them in text. Claude receives the sketch as SVG and understands your visual intent.

**This is NOT a diagram generator** - it's visual input for Claude.

## Why build this?

Existing Excalidraw MCP servers are complex (~2000+ lines) and focused on "Claude creates diagrams". This tool is minimal and focused on "user sketches → Claude reads".

Perfect for:
- Explaining UI layouts visually
- Sketching architecture diagrams
- Wireframing ideas quickly
- Visual communication with Claude

## Features

- ✏️ Hand-drawn style canvas (Excalidraw)
- 📦 Simple: ~200 lines of code
- 🔄 Real-time SVG sync
- 🎨 Shapes: rectangles, circles, arrows, text, freehand
- 🚀 Easy to understand and contribute

## Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd claude-monet-mcp

# Install dependencies
npm install

# Build the React app
npm run build

# Start the server
npm start
```

The web interface will be available at `http://localhost:3000`

## Usage

### 1. Start the server

```bash
npm start
```

### 2. Configure MCP in Claude Desktop/Code

Add to your MCP settings:

```json
{
  "mcpServers": {
    "claude-monet": {
      "command": "node",
      "args": ["/path/to/claude-monet-mcp/server.js"]
    }
  }
}
```

### 3. Draw and ask Claude

1. Open `http://localhost:3000` in your browser
2. Sketch your idea using Excalidraw tools
3. Ask Claude to look at your sketch: "Can you see my sketch? What do you think?"

## MCP Tools

### `get_sketch`

Returns the current sketch as SVG text.

```
Claude receives SVG like:
<svg>
  <rect x="100" y="50" width="200" height="100"/>
  <text x="150" y="100">Header</text>
</svg>

Claude understands: "A rectangle labeled 'Header' - this is a header component"
```

### `clear_sketch`

Clears the canvas to start fresh.

## Why SVG instead of images?

1. **Text-based** - Claude reads SVG paths directly
2. **Smaller** - No base64 encoding overhead
3. **Accurate** - Exact coordinates, no compression
4. **Simpler** - Just strings, no blob conversion

## Development

```bash
# Development mode (auto-rebuild)
npm run dev

# Build for production
npm run build

# Start server
npm start
```

## Project Structure

```
claude-monet-mcp/
├── server.js           # MCP server + Express (~80 lines)
├── src/
│   ├── App.jsx         # Excalidraw React app (~80 lines)
│   ├── main.jsx        # React entry point
│   └── index.html      # HTML template
├── vite.config.js      # Build config
└── package.json
```

## Contributing

Contributions welcome! This project is intentionally simple to encourage contributions.

## License

MIT

## Credits

Built with:
- [Excalidraw](https://github.com/excalidraw/excalidraw) - Beautiful hand-drawn canvas
- [Model Context Protocol](https://modelcontextprotocol.io/) - Protocol for AI tool integration
