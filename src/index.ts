#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { v4 as uuidv4, v7 as uuidv7 } from "uuid";
import { ulid, decodeTime, monotonicFactory } from "ulidx";

// Create server instance
const server = new McpServer({
  name: "softalleys-utilities-mcp",
  version: "1.0.0",
  capabilities: {
    tools: {},
  },
});

// UUID v4 Generator Tool
server.registerTool(
  "generate_uuid",
  {
    title: "Generate UUID",
    description: "Generate a random UUID (version 4)",
    inputSchema: {},
  },
  async () => {
    const uuid = uuidv4();
    return {
      content: [
        {
          type: "text",
          text: uuid,
        },
      ],
    };
  }
);

// UUID v7 Generator Tool
server.registerTool(
  "generate_uuid_v7",
  {
    title: "Generate UUID v7",
    description: "Generate a time-based UUID (version 7). Optionally accepts a datetime parameter.",
    inputSchema: {
      datetime: z.string().optional().describe("Optional ISO 8601 datetime string (e.g., '2024-01-15T10:30:00Z')"),
    },
  },
  async ({ datetime }: { datetime?: string }) => {
    let uuid: string;
    
    if (datetime) {
      try {
        const timestamp = new Date(datetime).getTime();
        uuid = uuidv7({ msecs: timestamp });
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: Invalid datetime format. Please use ISO 8601 format (e.g., '2024-01-15T10:30:00Z')`,
            },
          ],
          isError: true,
        };
      }
    } else {
      uuid = uuidv7();
    }
    
    return {
      content: [
        {
          type: "text",
          text: uuid,
        },
      ],
    };
  }
);

// ULID Generator Tool
server.registerTool(
  "generate_ulid",
  {
    title: "Generate ULID",
    description: "Generate a time-based ULID (Universally Unique Lexicographically Sortable Identifier). Optionally accepts a datetime parameter.",
    inputSchema: {
      datetime: z.string().optional().describe("Optional ISO 8601 datetime string (e.g., '2024-01-15T10:30:00Z')"),
    },
  },
  async ({ datetime }: { datetime?: string }) => {
    let ulidValue: string;
    
    if (datetime) {
      try {
        const timestamp = new Date(datetime).getTime();
        ulidValue = ulid(timestamp);
      } catch (error) {
        return {
          content: [
            {
              type: "text",
              text: `Error: Invalid datetime format. Please use ISO 8601 format (e.g., '2024-01-15T10:30:00Z')`,
            },
          ],
          isError: true,
        };
      }
    } else {
      ulidValue = ulid();
    }
    
    return {
      content: [
        {
          type: "text",
          text: ulidValue,
        },
      ],
    };
  }
);

// UUID v7 to ULID Converter Tool
server.registerTool(
  "uuid_to_ulid",
  {
    title: "Convert UUID v7 to ULID",
    description: "Convert a version 7 UUID to a ULID",
    inputSchema: {
      uuid: z.string().describe("UUID v7 string to convert"),
    },
  },
  async ({ uuid }: { uuid: string }) => {
    try {
      // Extract timestamp from UUID v7
      // UUID v7 format: xxxxxxxx-xxxx-7xxx-xxxx-xxxxxxxxxxxx
      // First 48 bits are timestamp in milliseconds
      const hex = uuid.replace(/-/g, "");
      const timestampHex = hex.substring(0, 12);
      const timestamp = parseInt(timestampHex, 16);
      
      // Generate ULID with the extracted timestamp
      const ulidValue = ulid(timestamp);
      
      return {
        content: [
          {
            type: "text",
            text: ulidValue,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error: Invalid UUID v7 format. Please provide a valid UUID v7 string.`,
          },
        ],
        isError: true,
      };
    }
  }
);

// ULID to UUID v7 Converter Tool
server.registerTool(
  "ulid_to_uuid",
  {
    title: "Convert ULID to UUID v7",
    description: "Convert a ULID to a version 7 UUID",
    inputSchema: {
      ulid: z.string().describe("ULID string to convert"),
    },
  },
  async ({ ulid: ulidValue }: { ulid: string }) => {
    try {
      // Extract timestamp from ULID
      const timestamp = decodeTime(ulidValue);
      
      // Generate UUID v7 with the extracted timestamp
      const uuid = uuidv7({ msecs: timestamp });
      
      return {
        content: [
          {
            type: "text",
            text: uuid,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error: Invalid ULID format. Please provide a valid ULID string.`,
          },
        ],
        isError: true,
      };
    }
  }
);

// Current UTC Time Tool
server.registerTool(
  "current_utc",
  {
    title: "Get Current UTC Time",
    description: "Get the current time in UTC (ISO 8601 format)",
    inputSchema: {},
  },
  async () => {
    const now = new Date().toISOString();
    return {
      content: [
        {
          type: "text",
          text: now,
        },
      ],
    };
  }
);

// Random String Generator Tool
server.registerTool(
  "generate_random_string",
  {
    title: "Generate Random String",
    description: "Generate a random string with customizable options",
    inputSchema: {
      length: z.number().int().positive().default(10).describe("Length of the random string (default: 10)"),
      includeUpperCase: z.boolean().default(true).describe("Include uppercase letters (default: true)"),
      includeNumbers: z.boolean().default(true).describe("Include numbers (default: true)"),
      includeSpecialChars: z.boolean().default(true).describe("Include special characters (default: true)"),
    },
  },
  async ({ length = 10, includeUpperCase = true, includeNumbers = true, includeSpecialChars = true }: { 
    length?: number; 
    includeUpperCase?: boolean; 
    includeNumbers?: boolean; 
    includeSpecialChars?: boolean;
  }) => {
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const specialChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";
    
    let charset = lowercase;
    if (includeUpperCase) charset += uppercase;
    if (includeNumbers) charset += numbers;
    if (includeSpecialChars) charset += specialChars;
    
    if (charset === lowercase) {
      return {
        content: [
          {
            type: "text",
            text: "Error: At least one character type must be enabled",
          },
        ],
        isError: true,
      };
    }
    
    let result = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      result += charset[randomIndex];
    }
    
    return {
      content: [
        {
          type: "text",
          text: result,
        },
      ],
    };
  }
);

// Main function to run the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Softalleys Utilities MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
