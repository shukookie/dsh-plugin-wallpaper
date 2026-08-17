# dsh-plugin-wallpaper

[DeepSeek Harness](https://www.npmjs.com/package/@deepseek-ai/dsh) 壁纸切换插件——侧栏选择面板 + 本地图片上传 + 遮罩浓度滑块 + 一键切换下一张。样式参考 [zcode-toolbar-wallpaper](https://github.com/Oct1AtJoe/zcode-toolbar-wallpaper)。

## 安装

```sh
dsh plugin --profile web add dsh-plugin-wallpaper
```

刷新页面（或重启 `dsh web`）即可。侧栏底部、设置入口旁会出现两个按钮：

- **🖼 壁纸** —— 打开选择面板：7 款内置渐变、你上传的图片（悬停卡片可删除）、遮罩浓度滑块（0–100%、步进 5%、实时预览）、恢复默认。
- **⇄ 切换** —— 不开面板直接轮播下一张。

## 功能

- **本地图片**——支持多选（jpg/png/webp/gif）；大图在浏览器内自动缩到 2560px（JPEG 85%，png/webp 保留透明，GIF 原样保留），界面不卡顿。
- **遮罩滑块**——浅色主题蒙白、深色主题蒙黑，任何壁纸下文字都可读；默认 60%。
- **令牌层生效**——壁纸通过主题服务的令牌覆盖层（`--dsw-alias-bg-base`、侧栏填充色、浮起表面）生效；停用或卸载插件自动全部还原。
- **浅色/深色自适应**——每款内置渐变都为两种配色模式分别调色。

## 说明

- 上传的图片仅保存在页面内存中，本会话有效；不写盘、不上传。
- 插件只通过公开的 `theme.overrideTokens` API 改主题令牌，不侵入产品 DOM。

## 许可

MIT
