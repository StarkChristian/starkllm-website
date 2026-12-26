// StarkLLM 2.9.1 (zh): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). Small fixes only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.9.1 (src/i18n/release281.ts).
export default {
  "title": "网页任务在有疑问时先询问",
  "notes": "- **付款、购买和转账。** 在网页任务中，StarkLLM 会查看页面本身，有疑问时会先询问，而不是直接停止。当几个付款迹象同时出现时（例如带有银行卡输入栏的付款页面，或需要填写账号和金额的表单），无论按钮上写着什么，它都不会按下会执行操作的按钮，也不会从表单发送任何内容；任务会在此停下，并告诉您还剩哪一步需要您完成。只有一个迹象时（例如已保存的银行卡，或带有付款方式的总额），它会先询问您。只有当这次点击不会付款、购买或登录时，才选择**允许此次点击**；否则请选择**不允许**，然后由您自己完成。如果按钮的整个名称就是“立即购买”这样的付款用语，任务仍然会停止。预订、发送和删除仍会像以前一样先询问您。\n- **计划的网页任务。** 如果某次运行在需要您亲自完成的一步之前停下，它不算已完成：上一次的答案保持不变。\n- **回答标记。** 修正了基于您的文档和网络搜索的回答的标记方式。\n\n您的文档和对话保持原样。"
};
