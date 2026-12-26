// StarkLLM 2.9.2 (zh): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). Small changes only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.9.2 (src/i18n/release281.ts).
export default {
  "title": "n8n 运行始终会先询问，网页任务会说明哪些步骤由您自己完成",
  "notes": "- **n8n 工作流。** StarkLLM 现在在运行 n8n 工作流之前、以及试运行之前，每次都会先询问，就像之前在启用或删除工作流之前那样。询问中会说明将发生什么：运行会使用真实的服务，可能发送、发布、付款或更改数据；试运行会对触发器、登录和网络请求使用测试数据，其他步骤会真实运行。为创建工作流所给的“是”不会启动运行。\n- **试运行。** 试运行时，StarkLLM 会询问 n8n 哪些步骤需要测试数据，并为这些步骤填入自己的测试数据。其他示例数据可以填充其余部分，但绝不会替换 StarkLLM 的测试数据。\n- **网页任务。** 输入框下方的文字，以及对可能付款的点击的询问，现在说明了任务实际会做什么：付款、购买、转账和登录由您自己完成，任务一旦识别出这类步骤就会停下。如果某次点击可能付款、购买或登录，按“不允许”，这一步就留给您。帮助页面也这样说明。\n\n您的文档和对话保持原样。"
};
