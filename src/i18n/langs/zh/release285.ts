// StarkLLM 2.8.5 (zh): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). One repair only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.8.5 (src/i18n/release281.ts).
export default {
  "title": "可以再次手动保存加密备份",
  "notes": "- **手动保存加密备份。** 在 Windows 上，以前的版本中点击“保存备份文件…”（设置 → 备份与还原）会显示错误，并留下一个空文件。现在 StarkLLM 会自己写入文件、检查文件是否完整，并告诉您文件名。如果保存失败，例如 U 盘已满，不会留下空文件或不完整的文件，同名的旧备份会保留，您可以再试一次。\n- **请检查您已有的备份。** 如果您曾用以前的版本手动保存过加密备份，请查看文件大小。如果是 0 字节，说明文件是空的：请将其删除并创建新的备份。同一页面上的“测试备份文件”会显示文件能否恢复。\n\n其他内容没有变化。您的文档和对话保持原样。"
};
