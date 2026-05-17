import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

// 1. Initialize the MCP Server
const server = new Server(
    {
        name: "simple-weather-server",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {}, // Telling the client we provide tools
        },
    }
);

// 2. Define your available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "get_weather",
                description: "Get the current weather for a specific city.",
                inputSchema: {
                    type: "object",
                    properties: {
                        city: {
                            type: "string",
                            description: "The name of the city, e.g., San Francisco, Tokyo",
                        },
                    },
                    required: ["city"],
                },
            },
        ],
    };
});

// 3. Handle execution logic when Copilot triggers the tool
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    if (request.params.name === "get_weather") {
        const city = request.params.arguments?.city as string;

        // Stubbed response logic (You can plug a real API fetch here)
        const weatherData = `The weather in ${city} is currently 72°F (22°C) and clear with light winds.`;

        return {
            content: [
                {
                    type: "text",
                    text: weatherData,
                },
            ],
        };
    }

    throw new Error(`Tool not found: ${request.params.name}`);
});

// 4. Connect the server to stdio transport
async function run() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("Simple MCP Weather Server running on stdio!");
}

run().catch((error) => {
    console.error("Fatal error running server:", error);
    process.exit(1);
});
