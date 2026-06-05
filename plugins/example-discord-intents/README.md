# Discord Intent Analyzer Plugin Example

Example plugin for warning when a Discord event needs intents that are missing from a project.

## Install

```powershell
tsundere plugin add discord-intents
```

## Example Diagnostic

```txt
messageCreate requires GuildMessages.
Reading message.content may require MessageContent.
```
