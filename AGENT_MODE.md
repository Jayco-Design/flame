# FLAME Agent Mode

Agent mode allows FLAME to work with any AI system by outputting tasks and accepting responses via JSON files.

## Usage

```bash
flame upgrade react-native --agent-mode
```

## Task Format

Tasks are output between markers:
- `---AGENT-TASK-START---`
- `---AGENT-TASK-END---`

## Response Format

Create a response file in `.flame-agent-responses/[taskId].json`:

```json
{
  "taskId": "upgrade-file-12345",
  "action": "patch",
  "patchData": [
    {
      "search": "old code",
      "replace": "new code"
    }
  ]
}
```