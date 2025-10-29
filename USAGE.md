# Usage Examples

## Testing Locally

### 1. Build and Run
```bash
npm run build
node build/index.js
```

### 2. Test with MCP Inspector
```bash
npx @modelcontextprotocol/inspector node build/index.js
```

## Claude Desktop Configuration

### Windows
Edit `%APPDATA%\Claude\claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "softalleys-utilities": {
      "command": "node",
      "args": ["F:\\softalleys-utilities-mcp\\build\\index.js"]
    }
  }
}
```

### macOS/Linux
Edit `~/Library/Application Support/Claude/claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "softalleys-utilities": {
      "command": "node",
      "args": ["/absolute/path/to/softalleys-utilities-mcp/build/index.js"]
    }
  }
}
```

## Docker Usage

### Build the image
```bash
docker build -t softalleys-utilities-mcp .
```

### Run interactively
```bash
docker run -i softalleys-utilities-mcp
```

### Use with Claude Desktop (Docker)
```json
{
  "mcpServers": {
    "softalleys-utilities": {
      "command": "docker",
      "args": ["run", "-i", "softalleys-utilities-mcp"]
    }
  }
}
```

## VS Code with GitHub Copilot

The `.vscode/mcp.json` file is already configured. Simply:

1. Open this project in VS Code
2. The MCP server will be available in GitHub Copilot's agent mode
3. Use natural language to request any of the utility tools

## Tool Usage Examples

### Generate UUID v4
```
"Generate a UUID for me"
Response: Uses generate_uuid tool
```

### Generate UUID v7 with specific time
```
"Generate a UUID v7 for January 15, 2024 at 10:30 AM UTC"
Response: Uses generate_uuid_v7 with datetime parameter
```

### Generate ULID
```
"Create a ULID"
Response: Uses generate_ulid tool
```

### Convert between formats
```
"Convert this UUID v7 to a ULID: 018d2e4a-7a00-7000-8000-000000000000"
Response: Uses uuid_to_ulid tool
```

### Get current time
```
"What's the current UTC time?"
Response: Uses current_utc tool
```

### Generate secure random string
```
"Generate a 32-character random password with uppercase, numbers, and special characters"
Response: Uses generate_random_string with appropriate parameters
```
