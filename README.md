# authorzixi.github.io

个人 GitHub Pages 站点，放一些自用的小工具和 PWA。

在线访问：<https://authorzixi.github.io/>

## 项目

### 🎮 数桥 · Hashiwokakero

一个基于 Canvas 的数桥逻辑解谜游戏，支持 PWA 离线安装。

- 玩法页：<https://authorzixi.github.io/hashi/>
- 源码目录：[`hashi/`](./hashi)
- [隐私政策](https://authorzixi.github.io/hashi/privacy.html)

技术栈：原生 HTML / CSS / ES Modules，无构建步骤。
支持深色 / 浅色主题、拖拽平移、高分屏渲染。

#### 游玩

[PWA在线游玩](https://authorzixi.github.io/hashi/)

还有

<a href="https://apps.microsoft.com/detail/9N5DZPXZZJHM?referrer=appbadge&mode=full" target="_blank"  rel="noopener noreferrer">
	<img src="https://get.microsoft.com/images/en-us%20dark.svg" width="200"/>
</a>

### 🖼 IconViewer Web

查看 Windows 程序、DLL 和 `.ico` / `.cur` 文件里图标的网页版。Rust 编译为 WebAssembly，
所有解析都在浏览器本地完成。

- 在线使用：<https://authorzixi.github.io/iconviewer-web/>
- 页面目录：[`iconviewer-web/`](./iconviewer-web)
- 源代码：[AuthorZiXi/iconviewer-web](https://github.com/AuthorZiXi/iconviewer-web)

支持 PE 资源中的图标、全部尺寸与色深、高清缩略图、预览，以及导出 ICO / PNG / BMP / ZIP；
中英文界面，可拖动调整设备图像与预览区域。

### 其他

托管了 [Savedata Chapter](https://github.com/AuthorZiXi/savedata-chapter) 的[隐私政策](https://authorzixi.github.io/savedata-chapter/privacy.html)页面。

## 本地开发

仓库根目录下启动任意静态服务器即可，例如：

```bash
python -m http.server 8080
# or
npx serve # node
```