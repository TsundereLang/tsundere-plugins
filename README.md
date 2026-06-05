# Tsundere Plugins

Community plugin registry for Tsundere.

This repo is meant to live at:

https://github.com/TsundereLang/tsundere-plugins

People can fork the repo, add a plugin folder, update the registry, and open a pull request.

## Plugin Types

- Discord helpers
- Compiler transforms
- Diagnostics
- Lint rules
- Code generators
- Runtime tools
- Framework adapters
- Database adapters

## Folder Layout

```txt
plugins/
  example-protect/
    plugin.json
    README.md
    src/index.ts
  example-discord-intents/
    plugin.json
    README.md
    src/index.ts
registry.json
CONTRIBUTING.md
```

## Add a Plugin

1. Fork `TsundereLang/tsundere-plugins`.
2. Create `plugins/your-plugin-name`.
3. Add `plugin.json`, `README.md`, and source files.
4. Add your plugin to `registry.json`.
5. Open a pull request.

## Example Plugin Manifest

```json
{
  "name": "@tsundere/plugin-example",
  "displayName": "Example Plugin",
  "description": "Adds an example Tsundere plugin hook.",
  "version": "0.1.0",
  "author": "YourName",
  "category": "compiler",
  "entry": "src/index.ts",
  "hooks": ["compiler:beforeEmit"],
  "keywords": ["example"]
}
```

## Install Flow

Future CLI support:

```powershell
tsundere plugin search
tsundere plugin add example-protect
tsundere plugin update
```

Current CLI support:

```powershell
tsundere plugin add protect
```

This maps to an npm package name like `@tsundere/plugin-protect`.
