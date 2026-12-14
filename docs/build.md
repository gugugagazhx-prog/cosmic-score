# 放映、构建与检查

[作品首页](../README.md) · [独立 Skill](../skills/compose-web-mv/SKILL.md)

## 放映

下载原始的 `index.html`，用现代浏览器打开。音乐、着色器、模型和脚本均已内嵌。画面使用系统字体，建议提前在放映电脑上校验中文显示、浏览器图形加速及音频延迟。

| 按键 | 操作 |
|---|---|
| B | 封面进入全屏黑场候播，再按一次退出候播 |
| P | 全屏放映 |
| 空格 / ← / → | 暂停继续 / 后退五秒 / 前进五秒 |
| L / C | 乐章导览 / 字幕开关 |
| F / M | 全屏开关 / 静音开关 |

## 复现原曲

在本仓库根目录运行下列命令。Node.js 22 或更高版本即可打包。第一条只读比对，第二条重写 index.html。仓库保留正式放映版的原曲和制作数据。歌词是秒数时间表，逐字索引从 1 开始，energy.b64 对应这份录音，换曲需要重新计算。

```sh
node src/poem/build.cjs --check
node src/poem/build.cjs
```

按需安装开发依赖，验收还需要 Python 3.10+。如果解释器命令不是 python，可用环境变量 PYTHON 指定。

```sh
npm install
npm test
```

- `src/poem/test.cjs` 用模拟时钟验证桌面和手机尺寸、播放状态及交互。
- `tests/anchors.cjs` 检查角色出场、纵向轨迹和黑白轨迹唯一的相遇事件。
- `src/poem/proof.cjs` 用软件绘制路径每镜取两帧，检查时长、重复及变化，写入 output/分镜。不同字体和显卡路径会影响像素统计。docs/shots.csv 来自原项目本机的图形加速抽样。
- `tests/skill.cjs` 用独立短曲验证打包、回拖和错误时间表。以上检查不能代替现场浏览器彩排。

## 编辑三维动作

已导出的数据足够网页运行。需要改模型时，在副本中创建 output 目录，从根目录用 Blender 4.5.4 LTS 后台运行所需的脚本。命令会重新生成对应的源数据及本地工程，随后重建网页。光子与电子的步态表已提供，只有修改步态时才需要运行 stride.cjs。stage3d.py 要先于 choreo.py。

```sh
node -e "require('fs').mkdirSync('output',{recursive:true})"
blender --background --factory-startup --python-exit-code 1 --python src/poem/stage3d.py
blender --background --factory-startup --python-exit-code 1 --python src/poem/choreo.py
blender --background --factory-startup --python-exit-code 1 --python src/poem/brush.py
node src/poem/stride.cjs
blender --background --factory-startup --python-exit-code 1 --python src/poem/travellers.py
blender --background --factory-startup --python-exit-code 1 --python src/poem/frustule.py
node src/poem/build.cjs
```

## 独立制作另一首歌

新歌使用独立的时间表、绘制函数与录音。下面的示例自带合成钟声。每次初始化选用不存在的新目录，避免覆盖已有工作。

```sh
python skills/compose-web-mv/scripts/score.py init first-song
python skills/compose-web-mv/scripts/score.py check first-song
python skills/compose-web-mv/scripts/score.py build first-song
```

打开 first-song/index.html 可看三镜示例。新曲的逐字核听、分镜隐喻和绘制逻辑仍需创作。Skill 里不含正片音轨。
