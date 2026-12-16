# 声音与画面来源

四科正式站的三首配乐来自 Scott Buckley，按 CC BY 4.0 使用。共用动作音效为第三版，来源见[音乐署名](../../game-harbor/soundtrack/credits.txt)与[音效来源](../../game-harbor/foley/credits.txt)。[统一构建脚本](../../game-harbor/sound.cjs) 会更新各科的音频文件。

早期独立版复用了数学版的三段配乐、22 个短音效、海面、港湾明信片、船、鱼、木牌、海獭和反馈绶带。早期[采样出处及制作步骤](../../marble-island/audio/README.md) 仍保留供查阅。

英语版的海獭船长和字母宝箱、海马与珍珠海床、贝壳、戴耳机的海獭等由 ImageGen 绘制。原画在 [art](../art/)，用 `node art/pack.cjs` 调用 FFmpeg 切分精灵和生成游戏用 WebP。

## 英语语音

本地使用 sherpa-onnx、Piper 美式英语声音、NumPy、SciPy、FFmpeg 合成和混音。电台的来电使用 Ryan，其余使用 Lessac。按档位和题目文字建立索引，原题保留第一段音频地址，新增内容每 28 条切分一组，同档重复语音共享同一条记录，电台应答前额外加 > 区分说话人。合并前预留静音间隔，去掉过低频率、调节电平并淡入淡出。浏览器用 Web Audio 播放局部片段，无需系统另装英语语音包。

- [Lessac 模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/lessac/medium/MODEL_CARD) 及其链接的 [Blizzard 数据说明](https://www.cstr.ed.ac.uk/projects/blizzard/2013/lessac_blizzard2013/license.html)。
- [Ryan 模型说明](https://huggingface.co/rhasspy/piper-voices/blob/main/en/en_US/ryan/medium/MODEL_CARD) 列出 [RyanSpeech](https://www.kaggle.com/datasets/roholazandie/ryanspeech) 数据许可 CC BY-NC-SA 4.0。
- [本次使用的模型发布页](https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models)。下载项为 vits-piper-en_US-lessac-medium.tar.bz2 与 vits-piper-en_US-ryan-medium.tar.bz2，使用各自随包的 MODEL_CARD。仓库包含游戏播放所需的合成录音和时间索引，未包含训练语料或模型。模型卡中的许可行描述对应的训练语料，关于合成输出可参照 [Piper 的官方说明](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/LICENSING.md)。

## 更新

第二次题库扩充使用 `python -B -X utf8 audio/shore.py --workers 2`。它沿用原版两种声音和语速，复用同档位已有录音，为新内容分组追加 MP3 及时间表。每组最多 28 段。已有用户的题目顺序与旧语音索引保持不变。如改写已发布的英文台词，应相应核对旧索引，使用 `node qa/shore.cjs` 和 `node qa/audio.cjs` 检查覆盖、时间和音质。

正常游玩不需要安装制作用的依赖。在 `english-harbor` 下重制时，准备 Python、NumPy、SciPy、FFmpeg 和 sherpa-onnx 1.12.26，将两个模型解压到 `audio` 内的同名目录。共用配乐、动作音效和语音混音器来自 [game-harbor](../../game-harbor/)。

