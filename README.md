# 计划入口按钮 / Plan-mode entry button

中文 | [English](README.en.md)

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](https://github.com/the-shop/mitnc/blob/v1.1/versions/MITNC-1.0/LICENSE)
[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)

## 功能概览

一键进入计划模式：在对话输入框工具行中，「完全权限」权限选择器右侧添加一个紧凑的
「计划」按钮，点击即执行 host 的 `/plan` 命令。

One-click plan mode: adds a compact “Plan” button to the right of the
permission picker in the composer tool row; clicking it runs the host
`/plan` command.

## 安装

```sh
dsh plugin add github:Alneys/dsh-plan-button
```

## 预览

![「计划」按钮位于「完全权限」权限选择器右侧](screenshot.png)

## 用法

- 点击按钮执行 host 的 `/plan` 命令，与在对话框输入 `/plan` 相同：
  agent 先规划并提交完成的计划供评审。
- 计划模式生效期间按钮自动隐藏，退出仍由内置蓝色「计划」 chip 完成
  （通过 `/plan off`）；插件同时将该 chip 拉至与进入按钮一致的 4px 间距，
  两种状态的间距保持一致。

## 限制

- 纯客户端装饰，不修改计划模式 host 插件、agent 预设或 profile 配置。
- 在不含 `/plan` 命令的 host 上，按钮会在旁边报告失败，而不会进入计划模式。
- 每次进入/退出计划模式，host 都会向上下文注入一条模式切换提示：进入时
  注入 "The user switched this session to plan mode."，退出时注入 "The user
  switched this session back to the default mode."；反复点击本按钮切换模式
  时，这两条提示会不断重复累积，撑大上下文、浪费 token。

## 许可

[MIT + NO CLAUDE License（MITNC-1.0）](https://github.com/the-shop/mitnc/blob/v1.1/versions/MITNC-1.0/LICENSE)
