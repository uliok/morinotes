---
title: "Android 逆向工具链备忘"
published: 2026-12-28
description: "平时用得最多的一套 Android 逆向工具，记下来免得换机器还要重新找。"
tags: ["Android", "逆向", "工具"]
category: "Android"
---

平时折腾 Android 逆向，工具基本都放在 `~/tools/android` 下，记一份备忘。

## 基础

- **JDK 21**：跑 jadx、apktool 和构建都用它
- **Android SDK cmdline-tools**：platforms、build-tools 配齐
- **adb / scrcpy**：真机调试直接连，比模拟器省内存

## 逆向

- **jadx**：Java 反编译首选
- **apktool**：拆包、看资源和 `AndroidManifest.xml`
- **Frida**：动态 hook，配合 frida-server
- **REA + JADX bridge**：让 AI 也能一起看反编译出来的代码

## 一点心得

1. 先看 `AndroidManifest.xml`，把 Activity、Service、Receiver 过一遍，大概就能猜到 App 在做什么。
2. 静态和动态配合着来：jadx 找关键方法，Frida 确认运行时参数。
3. 真机优先，装包和调 UI 都用连着的那台手机。

后面遇到新的工具再补。
