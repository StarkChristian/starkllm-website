// StarkLLM 2.9.1 (zh): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). Small fixes only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.9.1 (src/i18n/release281.ts).
export default {
  "title": "在网页任务中，付款和登录始终由您自己完成",
  "notes": "- **付款、购买、转账和登录。** 在网页任务中，StarkLLM 不会替您完成这些步骤，即使您同意也不会。它确定时，任务会在这一步之前停下，回答会告诉您还剩哪一步需要您完成。它不确定时，会先询问您：问题会说明这次点击可能会付款、购买或登录，选择“不允许”后，这一步由您自己完成。预订、发送和删除仍会像以前一样先询问您。\n- **计划的网页任务。** 如果计划任务在这样的一步之前停下，计划任务列表中会注明。\n- **回答标记。** 修正了基于您的文档和网络搜索的回答的标记方式。\n\n您的文档和对话保持原样。"
};
