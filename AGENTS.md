# Swim Coach (swim-coach)

AI 游泳教练：根据泳姿/水平/目标生成个性化训练计划，训练中实时技术提示，支持语音、戒指、手杖与手表。

## 目标平台

| 平台 | 方式 | 产出 |
|------|------|------|
| iOS | Capacitor → Xcode | IPA |
| Android | Capacitor → Gradle | APK |
| 手表 | 窄屏 `@media` 自适应 | 同 APK |
| 智能戒指 | DeviceOrientation | 倾斜上一组/跳过，甩动下一组 |
| 智能手杖 | DeviceMotion | 敲击暂停，挥动跳过 |
| 语音 | Web Speech API | 口令控制 + TTS 播报 |

## 命令

```bash
npm install
npm test
npm run build
npm start              # http://localhost:5182
npm run sync:android
npm run apk:debug
```

## AI 教练

- `src/coach-ai.js`：离线规则引擎，按泳姿/水平/目标/时长生成四阶段计划（热身→技术→主组→冷身）
- `getLiveCue()`：根据计时进度动态调整提示
- `buildSummary()`：训练结束 AI 总结

## 教学视频

- `src/videos.js`：动作 → B 站教程映射（梦觉 / 双旭 / Aimee / Swimgym 等）
- `src/video-player.js`：缩略图预览、B 站 iframe 嵌入、外链 bilibili.com
- 首页按泳姿筛选视频库；训练中每组可点「看本组教学视频」
- 语音：「看视频」；打开视频时自动暂停计时

## 智能设备

- 戒指/手杖：`src/wearable-input.js`（与 `active/air-shared` 同步）
- 语音：`src/voice.js` — 「下一个」「暂停」「跳过」「开始训练」
- 耳机：`src/smart-devices.js` — MediaSession 线控

HTML / `src/` 变更后先 `npm run build`，再 `npx cap sync`。

## Harness / Loop（助手）

- 遵循根 `/Users/skat/AGENTS.md`：**Harness Engineering** + **Loop Engineering**
- Guide = 本文件；Sensor = 下方验证命令；同类失误第二次须沉淀规则或测试（棘轮）
- 开干前写清 **Done**；每切片过验证环；显式停止（成功 / 上限 / 无进展 / 人审）

## 验证环 / Done

```bash
npm install
npm test
npm run build
npx cap sync android
```

**Done 示例**：测试通过 + web 产物进 `www/` + `cap sync` 无报错。
