# Plan-mode entry button

[中文](README.md) | English

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/v1.1/versions/MITNC-1.0/LICENSE)
[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)

## Features

One-click plan mode: adds a compact “Plan” button to the right of the
permission picker in the composer tool row; clicking it runs the host
`/plan` command.

## Installation

```sh
dsh plugin add github:Alneys/dsh-plan-button
```

## Preview

![The "Plan" button to the right of the "Full access" permission picker](screenshot.png)

## Usage

- Clicking the button executes the host `/plan` command, the same path as
  typing `/plan` in the dialog: the agent plans first and submits the
  completed plan for review.
- While plan mode is effective the button hides itself and the built-in blue
  "Plan" chip (which leaves plan mode via `/plan off`) is the single control,
  the plugin also pulls that chip to the same 4px gap beside the permission
  picker used by the enter button, so both states read as one control.

## Limitations

- Pure client-side decoration; it does not change the plan-mode host plugin,
  agent presets, or profile configuration.
- On a host without the `/plan` command the button reports the failure next
  to it instead of entering plan mode.
- Every plan-mode switch makes the host inject a mode-switch notice into the
  context ("The user switched this session to plan mode." on entering, "The
  user switched this session back to the default mode." on leaving); toggling
  repeatedly with this button accumulates these duplicate notices, bloating
  the context and wasting tokens.

## License

[MIT + NO CLAUDE License (MITNC-1.0)](https://github.com/the-shop/mitnc/blob/v1.1/versions/MITNC-1.0/LICENSE)
