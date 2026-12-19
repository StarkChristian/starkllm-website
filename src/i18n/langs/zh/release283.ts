// StarkLLM 2.8.3 (zh): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.8.3 新功能",
  "pill": "连接能够启动，聊天真正使用工具",
  "title": "连接能够启动，聊天真正使用工具",
  "notes": "- **与 Git、Excel、Word、Blender 等程序的连接可以在 Windows 上启动了。** 开启 Smart App Control 的 Windows 11 曾阻止它们的程序文件。StarkLLM 现在自带由发布者签名的 Python。如果这类连接之前无法启动，请在“设置 › 连接”中移除后重新添加。Excel 和 Word 现在会询问可以使用哪个文件夹：请务必重新添加这两个连接。\n- **您已连接的工具可以在聊天中使用了。** 当文件夹路径较长时，对“文件”连接的调用会被截断（“Malformed Tool Call JSON”），或者回答说您的文档中没有相关内容。这两个问题都已修复：聊天会使用该工具，并且和以前一样，在每次调用前询问您。\n- **更清楚的提示。** 当 Windows 阻止某个连接的程序文件时，StarkLLM 会明确说明。\n- **您提问的语言。** 在少数情况下，用另一种语言提出的较长问题会以聊天之前的语言回答。该问题已修复。\n\n每个连接在读取或更改任何内容之前仍会询问您。回答取决于 AI 模型：小模型仍可能忽略某个工具。\n\n您的文档、聊天和搜索索引保持不变。",
  "manual": {
    "nav": "2.8.3 新功能",
    "h2": "2.8.3 新功能",
    "intro": "StarkLLM 2.8.3 修复了 Windows 上与 Git、Excel、Word、Blender 等程序的连接，聊天现在会使用您已连接的工具。2.8.2 的所有新内容（见下文）仍然包含在内。"
  },
  "features": {
    "tools": [
      {
        "k": "聊天中的已连接工具",
        "v": "询问您已允许的文件夹中的某个文件，聊天就会使用相应的连接。每次调用前都会先询问您。"
      }
    ]
  }
};
