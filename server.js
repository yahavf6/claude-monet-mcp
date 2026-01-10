#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { ListToolsRequestSchema, CallToolRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import open from 'open';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// In-memory storage for the current SVG
let currentSvg = '';

// Create MCP server
const server = new Server(
  {
    name: 'claude-monet-mcp',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// Register get_sketch tool
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: 'get_sketch',
        description: 'Get the current sketch as SVG. The user can draw rectangles, circles, arrows, text, and freehand. Use this to see what the user drew.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
      {
        name: 'clear_sketch',
        description: 'Clear the drawing canvas to start a new sketch',
        inputSchema: {
          type: 'object',
          properties: {},
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name } = request.params;

  if (name === 'get_sketch') {
    return {
      content: [
        {
          type: 'text',
          text: currentSvg || '<svg></svg>',
        },
      ],
    };
  }

  if (name === 'clear_sketch') {
    currentSvg = '';
    return {
      content: [
        {
          type: 'text',
          text: 'Canvas cleared',
        },
      ],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

// Express server for the web interface
const app = express();
app.use(express.json({ limit: '10mb' })); // SVG can be large

// Serve static files from dist
app.use(express.static(join(__dirname, 'dist')));

// API endpoint to receive SVG from browser
app.post('/api/svg', (req, res) => {
  currentSvg = req.body.svg || '';
  res.json({ ok: true });
});

// Start Express server
const PORT = 51423;
app.listen(PORT, async () => {
  console.log(`Web interface running at http://localhost:${PORT}`);
  console.log('MCP server running on stdio');
  await open(`http://localhost:${PORT}`);
});

// Start MCP server on stdio
const transport = new StdioServerTransport();
server.connect(transport);
