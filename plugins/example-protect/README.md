# Tsundere Protect Plugin Example

Example plugin showing how a compiler protection plugin should describe itself.

## Install

```powershell
tsundere plugin add protect
```

## Planned Hooks

- `compiler:beforeEmit`
- `compiler:afterEmit`
- `build:metadata`

## Example

```powershell
tsundere build --protect advanced
tsundere fingerprint inspect
```
