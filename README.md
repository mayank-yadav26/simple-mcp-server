# Simple MCP Weather Server

A lightweight Model Context Protocol (MCP) server that provides weather information to AI clients like GitHub Copilot.

## Overview

This is a simple MCP server built with TypeScript that implements a `get_weather` tool. It demonstrates the basic structure and setup of an MCP server using the official MCP SDK.

## Features

- **get_weather**: Retrieve current weather information for any city
  - Input: City name (string)
  - Output: Current weather conditions formatted as text

## Prerequisites

- Node.js (v18+)
- npm or yarn
- TypeScript knowledge (optional, but helpful)

## Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

## Project Structure

```
simple-mcp-server/
├── index.ts          # Main MCP server implementation
├── package.json      # Project dependencies and configuration
├── tsconfig.json     # TypeScript compiler configuration
└── README.md         # This file
```

## Running the Server

Run the server directly with TypeScript using `tsx`:

```bash
npx tsx index.ts
```

The server will start and listen on stdio (standard input/output).

## How It Works

The server follows the MCP pattern:

1. **Initialization**: Creates an MCP server instance with capabilities
2. **Tool Definition**: Exposes the `get_weather` tool with schema and description
3. **Request Handling**: Processes incoming tool calls and returns results
4. **Transport**: Uses stdio for communication with MCP clients

## Configuration

To integrate this server with VS Code or GitHub Copilot, add it to your MCP configuration:

```json
{
  "servers": {
    "my-weather-mcp": {
      "command": "npx",
      "args": [
        "-y",
        "tsx",
        "/path/to/simple-mcp-server/index.ts"
      ]
    }
  }
}
```

## Extending the Server

To add more tools or enhance functionality:

1. Add new tool definitions to the `ListToolsRequestSchema` handler
2. Implement the logic in the `CallToolRequestSchema` handler
3. Update the request handling conditions to match your new tools

Example: Add real weather API integration by replacing the stubbed response with actual API calls.

## Dependencies

- `@modelcontextprotocol/sdk` - Official MCP SDK for building servers
- `typescript` - TypeScript compiler
- `tsx` - TypeScript execution for Node.js
- `@types/node` - Type definitions for Node.js

## Development

- Modify `index.ts` to add or change tools
- Use `tsconfig.json` to adjust TypeScript compiler options
- Run with `tsx` for development without compilation steps

## License

ISC
