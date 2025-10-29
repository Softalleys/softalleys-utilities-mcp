# Softalleys Utilities MCP Server

This is a TypeScript-based Model Context Protocol (MCP) server providing utility tools for UUID, ULID, time, and random string generation.

## Project Structure

```
softalleys-utilities-mcp/
├── src/
│   └── index.ts          # Main MCP server implementation
├── build/                # Compiled JavaScript output
├── .vscode/
│   └── mcp.json         # MCP server configuration for VS Code
├── .github/
│   └── copilot-instructions.md
├── Dockerfile           # Docker configuration
├── package.json         # Project dependencies
├── tsconfig.json        # TypeScript configuration
└── README.md           # Project documentation
```

## Available Tools

1. **generate_uuid** - Generate random UUID v4
2. **generate_uuid_v7** - Generate time-based UUID v7 (with optional datetime)
3. **generate_ulid** - Generate time-based ULID (with optional datetime)
4. **uuid_to_ulid** - Convert UUID v7 to ULID
5. **ulid_to_uuid** - Convert ULID to UUID v7
6. **current_utc** - Get current UTC time
7. **generate_random_string** - Generate random string with custom options

## Development

- Build: `npm run build`
- Watch: `npm run watch`

## Testing

You can test this MCP server using:
1. VS Code with GitHub Copilot (mcp.json configured)
2. Claude Desktop (see README.md for configuration)
3. Docker (Dockerfile included)

## References

- MCP Documentation: https://modelcontextprotocol.io
- TypeScript SDK: https://github.com/modelcontextprotocol/typescript-sdk
