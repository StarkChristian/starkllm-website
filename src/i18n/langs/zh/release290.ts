// StarkLLM 2.9.0 (zh): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "2.9.0 新功能",
  "pill": "Mac 版 StarkLLM、葡萄牙语、PDF 中的表格",
  "title": "Mac 版 StarkLLM、葡萄牙语、PDF 中的表格、由程序计算的日期",
  "notes": "- **Mac 版 StarkLLM。** 面向搭载 Apple 芯片的 Mac 的第一个版本。见下文“Mac 版 StarkLLM”。\n- **葡萄牙语。** 应用、帮助和安装程序现在支持葡萄牙语。这是第十一种语言。\n- **PDF 中的表格。** PDF 中带线条的表格可以按表格查看，并保存为 CSV 或 Excel 文件。回答会注明出自哪个单元格，例如“表 1，B2”。在此版本之前添加的 PDF 需要先重新读取。\n- **日期靠计算，不靠猜。** 两个日期之间的天数、距离某个日期的天数、工作日以及波斯历日期，都由程序计算，而不是由 AI 模型计算。\n- **较慢的电脑。** 耗时过长的回答不会再丢失：已经写出的内容会保留，StarkLLM 还会告诉您可以怎么做。\n- **低配置电脑。** 在内存较小、没有独立显卡的电脑上，关于您文档的回答来得更快。\n- **波斯语、阿拉伯语和其他文字的长对话**会保留开头提到的信息。\n- **一封信，一个回答。** 关于“这封信”的问题只根据这封信来回答，不会用到工作区里的其他信件。\n- **会自我说明的按钮。** 把鼠标指向消息框的按钮，或长按它，它就会说明自己的用途。\n- **保存的电子邮件。** .eml 文件可以作为文档添加，附件也会一并读取。\n- **StarkLLM 对您的了解。** 您可以查看、修改和删除这些内容，并为每个工作区开启或关闭记忆。StarkLLM 在记住对话中的内容之前会先询问。\n- **文字大小和字体。** 文字大小可在 85% 到 200% 之间调整，并可选择字体，其中一种更便于阅读障碍者阅读。\n- **设置分为十个清晰的页面**，并带有存放已删除项目的回收站。\n- **语音。** 用您自己的语言听写，朗读时每种语言都有相应的声音。\n- **这封信是假的吗？** 询问一封信是不是网络钓鱼或伪造时，每种语言都会进行诈骗检查。\n- **备份。** 备份进行时打开一个工作区，不会再损坏这次备份。\n- **长对话。** 陷入循环并被停止的回答，不会再被后面的回答照搬。\n- **无审查模型。** 模型中心为这类模型单独设了一个默认收起的区域：其他人去掉了它们的拒绝回答。每张卡片都写明制作者、许可证和我们自己的测试结果。它们永远不会被自动选用：由您打开这个区域并自己决定。它们不是 StarkLLM 制作的，您要对自己如何使用它们的回答负责。只为显卡显存 8 GB 或以上的电脑提供。\n- **云端模型。** 在 Ollama 服务器上运行的模型带有“云端”标记，它的回答会说明是哪个模型写的。\n- **您自己的模型。** 您用 Ollama 自己制作的模型，永远不会自动成为聊天模型。您仍可以在模型中心选择它。\n- **顶部的标记**会显示 StarkLLM 是“已联网”“离线”还是“机密”。\n- **即将推出：用 winget 和 Homebrew 安装。** 发布之后，StarkLLM 也可以在终端中安装：Windows 上用 winget，Mac 上用 Homebrew。\n- 更多安全改进和许多小修复。\n\n### Mac 版 StarkLLM（第一个版本）\n\n- **您需要：** 搭载 Apple 芯片的 Mac（M1 或更新）、macOS 15 或更高版本、8 GB 内存（16 GB 或更多更好）、15 GB 可用空间，以及运行 AI 模型的 [Ollama](https://ollama.com)。不支持 Intel Mac。\n- **安装：** 打开 .dmg 文件，把 StarkLLM 拖到“应用程序”。应用已签名，并经过 Apple 检查。\n- **内存少于 20 GB 的 Mac** 在全新安装时会使用较小的 AI 模型。\n- **Mac 上暂时没有：** 在 StarkLLM 自带浏览器窗口中的网页任务、终端、会启动程序的连接、会议中录制 Mac 的声音，以及自动安装更新。有新版本时，StarkLLM 会通知您并打开下载页面。\n\n### Android 应用\n\n- **葡萄牙语。** Android 应用也支持葡萄牙语。\n- **平板电脑。** 在宽窗口中，对话列表和打开的对话并排显示。在波斯语和阿拉伯语中，列表位于右侧。\n- **语言。** 更改语言会一次性改变整个应用。在手机与电脑配对之前就可以选择语言。\n- **您输入的内容会保留，** 无论是旋转平板电脑，还是 Android 在后台关闭了应用。\n- **新的对话页面和起始页面。** 应用会如实说明能否连接到电脑，没有电脑时也能打开。\n\n回答取决于 AI 模型，仍可能出错：重要的日期或金额请对照信件核实。\n\n您的文档、对话和搜索索引保持不变。",
  "manual": {
    "nav": "2.9.0 新功能",
    "h2": "2.9.0 新功能",
    "intro": "StarkLLM 2.9.0 带来了面向 Apple 芯片 Mac 的第一个版本，应用支持葡萄牙语，PDF 中的表格可以查看和保存，日期由程序而不是 AI 模型计算。2.8.4 的所有新内容（见下文）仍然包含在内。"
  },
  "mac": {
    "was": "Mac：即将推出。Mac版正在进行最后测试，即将以我们的Apple开发者证书签名发布。",
    "now": "Mac：需要 Apple 芯片（M1 或更新）和 macOS 15 或更高版本。不支持 Intel Mac。",
    "lede": "免费，适用于 Windows 10 和 11 以及搭载 Apple 芯片的 Mac。您的文档留在您自己的电脑上。",
    "button": "下载 Mac 版 v{v}（.dmg）",
    "h": "Mac 版 StarkLLM（第一个版本）",
    "os": "macOS {v} 或更高版本",
    "chip": [
      "处理器",
      "Apple 芯片（M1 或更新）。不支持 Intel Mac。"
    ],
    "ollama": [
      "还需要",
      "运行 AI 模型的 Ollama（ollama.com）"
    ],
    "install": "在 Mac 上安装：打开 .dmg 文件，把 StarkLLM 拖到“应用程序”。应用已签名，并经过 Apple 检查。",
    "notYet": "Mac 上暂时没有：在 StarkLLM 自带浏览器窗口中的网页任务、终端、会启动程序的连接、会议中录制 Mac 的声音，以及自动安装更新。有新版本时，StarkLLM 会通知您并打开下载页面。",
    "size": "Mac 文件大小",
    "file": "Mac 磁盘映像",
    "verify": "在 Mac 的“终端”中验证：",
    "terminal": "在 Mac 上，请用下载页面上的 .dmg 文件安装 StarkLLM。",
    "desc": "下载适用于Windows和Mac的StarkLLM {v}：免费开源的AI助手，在您自己的电脑上根据您的文档作答。安装程序、SHA-256校验和、安装步骤和系统要求。",
    "winButton": "下载 Windows 版 v{v}（.exe）",
    "termText": "在“终端”中输入一行命令，即可从 GitHub 下载最新版本，检查 SHA-256 校验和、Apple 签名以及 Apple 的检查结果，全部通过后才把 StarkLLM 复制到“应用程序”。",
    "swap": [
      [
        "支持64位Windows 10和11。",
        "支持Windows和Mac。"
      ],
      [
        "· Windows 10和11 ·",
        "· Windows和Mac ·"
      ]
    ],
    "featuresNote": "网页任务和终端暂时还不能在 Mac 上使用。",
    "metaSwap": [
      "Windows电脑上",
      "Windows电脑或Mac上"
    ],
    "faqQ": "有Mac版吗？",
    "heroMac": "下载Mac版",
    "heroAny": "免费下载",
    "metaMac": "搭载 Apple 芯片的 Mac"
  }
};
