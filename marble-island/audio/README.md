# 潮汐游乐港声音制作

以下记录对应早期独立版。四科正式站使用 Scott Buckley 的三首 CC BY 4.0 配乐和第三版共用动作音效，见[音乐署名](../../game-harbor/soundtrack/credits.txt)、[动作音效来源](../../game-harbor/foley/credits.txt)和[统一构建脚本](../../game-harbor/sound.cjs)。单独运行下方的旧渲染步骤会改写数学版的声音索引。

## 早期独立版

三段原创配乐使用尼龙弦吉他、钢琴、拨奏低音提琴、颤音琴、马林巴与轻打击乐的采样。22 个短音效由水声、木质敲击、擦动和乐器采样剪辑混合。游戏按场景加载配乐，短音效共用一个文件。全部成品随静态站点提供。

## 采样来源

- 尼龙弦吉他与钢琴，Meta Creative Audio，CC0 1.0。[Meta Open Sound](https://github.com/facebookincubator/Meta-open-sound)
- 拨奏低音提琴、马林巴和木质打击乐，Versilian Studios，CC0 1.0。[VSCO 2 Community Edition](https://versilian-studios.com/vsco-community/)
- 软槌颤音琴，Versilian Studios，CC0 1.0。[Versilian Community Sample Library](https://github.com/sgossner/VCSL)
- 水花、水滴与海岸环境录音，分别由 Joao_Janz、GammaGool 和 Alex_hears_things 发布，CC0 1.0。[Small Water Splash 1_2](https://freesound.org/people/Joao_Janz/sounds/478704/) · [Water Droplets](https://freesound.org/people/GammaGool/sounds/860797/) · [Gentle small waves lapping on shore](https://freesound.org/people/Alex_hears_things/sounds/352356/)

## 重新渲染

从项目目录运行以下命令。制作环境需要 Python、NumPy、SciPy 和 FFmpeg。第一步把原始采样缓存到工作区，第二步生成 `dist/audio` 里的四个 MP3 和 `dist/harbor-audio-data.js`。

```powershell
python -X utf8 audio/fetch_samples.py
python -X utf8 audio/render.py
```
