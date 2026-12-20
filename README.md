# AI MaxDev

AI 开发者 Max 的个人主页。

**[进入个人网站 →](https://ai-max200.github.io/ai-maxdev-portfolio/)**

> 业务为纲，价值闭环。<br>
> 场景驱动，效益为尺。

两句理念在同一位置轮流显示。移动鼠标时，标题中靠近指针的字母会轻轻浮起。点击理念文字，或按 Tab 聚焦后按 Enter 或空格键，可以暂停或恢复全部动效。系统启用“减少动态效果”时，页面默认静止。

## 本地运行

项目使用原生 HTML、CSS 和 JavaScript，仓库已包含 GSAP，无需安装前端依赖或构建。

安装 Python 3 后，在仓库根目录运行以下命令。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:8000/)。按 Ctrl+C 停止服务。

页面使用 ES 模块，直接双击 `index.html` 可能导致浏览器阻止加载动画脚本。

## 修改指南

| 需要调整的内容 | 文件 |
| --- | --- |
| 标题、身份介绍和两句理念 | [index.html](./index.html) |
| 页面布局、字体、配色和响应式字号 | [styles/page.css](./styles/page.css) |
| 鼠标光晕和圆环样式 | [styles/pointer.css](./styles/pointer.css) |
| 动效开关和系统偏好 | [scripts/main.js](./scripts/main.js) |
| 理念文字的入场、停留和退场时间 | [scripts/motto.js](./scripts/motto.js) |
| 指针跟随速度和字母抬升幅度 | [scripts/pointer.js](./scripts/pointer.js) |

修改理念时，将每句话放在 `.motto` 下单独的 `<span>` 中。保存并刷新页面后，检查手机宽度下文字能否完整显示。

## 静态部署

将 `index.html` 和 `styles/`、`scripts/`、`vendor/` 三个目录一起发布到静态托管服务，保持相对路径不变。第三方动画库位于 [vendor/gsap.min.js](./vendor/gsap.min.js)，使用条款见 [GSAP 官方许可](https://gsap.com/standard-license/)。
