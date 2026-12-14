// StarkLLM 2.7.1: changelog entry (zh), translated from the release notes of the app (RELEASE_NOTES.md, v2.7.1).
// Shown on the changelog in place of the English notes; the English text stays in src/data/RELEASE_NOTES.md.
export default {
  "title": "Docker 引擎的修正，更清晰的标志",
  "notes": "- **给通过 Docker 使用 StarkLLM 的用户的修正。** Docker 镜像包含开源库 onnxruntime（用于搜索、朗读和语音识别）。在 2.0.7 至 2.0.15 以及 2.1.0 至 2.7.0 的镜像中，这个库可能会向其开发商微软报告自身的信息；我们当时没有关闭这一功能，而且在我们测量的 2.7.0 版本中，“完全离线”也没能阻止它。2.7.1 镜像使用 onnxruntime 1.28.0：其文件中没有负责发送的部分及其地址。此外，该库自身的关闭开关也已设置。我们知道什么、不知道什么，以及如何更新：[docs/docker-notice-2.7.1.md](docs/docker-notice-2.7.1.md)。\n- **使用普通引擎（不用 Docker）的 Windows 应用** 也获得同一库版本和同一关闭开关。在 2.7.0 中这个引擎的文件里，我们没有发现负责发送的部分或其地址。\n- **更清晰的标志。** 在深色主题和启动画面上，标志带有一圈细细的浅色边缘，使它在紫色背景上更醒目。\n\n文档、聊天和搜索索引保持不变。\n\n**从 2.0.7 或更高版本：** 设置 › 关于 StarkLLM › “检查更新” › “下载并安装”。"
};
