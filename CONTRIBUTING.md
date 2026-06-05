# Contributing Plugins

Thanks for helping build the Tsundere ecosystem.

## Pull Request Checklist

- Plugin has a clear name.
- Plugin has a `plugin.json`.
- Plugin has a README with install and usage examples.
- Plugin does not include secrets, tokens, or generated build output.
- Plugin is listed in `registry.json`.
- Plugin explains which Tsundere hooks it uses.

## Naming

Official-style packages should use:

```txt
@tsundere/plugin-name
```

Community packages can use any npm scope, but the registry entry should still include the npm package name.

## Categories

Use one of:

```txt
discord
compiler
language-server
linter
formatter
generator
framework
database
runtime
utility
```

## Review Rules

Plugin pull requests should be reviewed for:

- security risk
- package quality
- install compatibility
- clear docs
- no misleading feature claims
- no prebuilt bot systems pretending to be core Tsundere
