// StarkLLM 2.7.2: changelog entry (zh), translated from the release notes of the app (RELEASE_NOTES.md, v2.7.2).
// Shown on the changelog in place of the English notes; the English text stays in src/data/RELEASE_NOTES.md.
export default {
  "title": "更可靠的网页任务，更准确地读取信件，新的语音",
  "notes": "- **网页任务。** 确认和表单处理更可靠：发送、下单或更改内容的步骤会等待您的同意，并显示将要发送的内容。最后的回答中关于购物车和发送的说法会与页面核对。您没有提供的个人信息（如姓名、电子邮件地址）不会被填写：这样的字段由您在窗口中自己填写。终端的命令和文件更改在应用的对话框中确认。安全改进和修复。\n- **信件。** 日期、金额和货币、参考编号（也包括中文、日文、波斯文和阿拉伯文）以及被替换的信件读取得更准确；伊朗历日期由程序本身换算。日文问题能找到同一语言的信件。\n- **PDF 文件。** 新的 PDF 读取器。缺少结尾的 PDF 文件（下载中断）会被标为无法读取，而不是“就绪”。\n- **朗读。** 新语音：thorsten（德语）和 mike（英语）。\n- **更干净的标志。** 它的边缘现在是图片的一部分，因此在每种主题和每块显卡上都保持平滑。\n- **语言列表** 按使用人数排序。\n- **已删除的文档。** 其文本也会从搜索索引的文件中移除。\n- **账户。** 在有多个账户的电脑上，添加第二个账户之前，“local”账户会先获得自己的密码。使用 Docker 时：请在 `.env` 中设置您自己的 `SECRET_KEY`；第一个账户通过一条命令创建（[docs/docker.md](docs/docker.md)）。\n- 应用、引擎和中继中的许多较小修复和安全改进。\n\n文档、聊天和搜索索引保持不变。\n\n**从 2.0.7 或更高版本：** 设置 › 关于 StarkLLM › “检查更新” › “下载并安装”。"
};
