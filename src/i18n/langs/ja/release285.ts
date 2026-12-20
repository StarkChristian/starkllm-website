// StarkLLM 2.8.5 (ja): changelog entry, translated from the release notes of the app (RELEASE_NOTES.md). One repair only, so
// no news pill, manual section or feature point. Nothing shows before the GitHub release is 2.8.5 (src/i18n/release281.ts).
export default {
  "title": "暗号化バックアップを再び手動で保存できます",
  "notes": "- **暗号化バックアップの手動保存。** Windows の以前のバージョンでは、「バックアップファイルを保存…」（設定 → バックアップと復元）を押すとエラーが表示され、空のファイルが残っていました。現在は StarkLLM がファイルを書き込み、完全かどうかを確認して、ファイル名をお知らせします。USB メモリの空き容量不足などで保存できなかった場合も、空のファイルや不完全なファイルは残らず、同じ名前の以前のバックアップは保持され、もう一度お試しいただけます。\n- **お手元のバックアップをご確認ください。** 以前のバージョンで暗号化バックアップを手動で保存した場合は、ファイルのサイズをご確認ください。0 バイトの場合は空です。削除して、新しいバックアップを作成してください。同じページの「バックアップファイルをテスト」で、ファイルを復元できるかどうかを確認できます。\n\nそのほかに変更はありません。ドキュメントとチャットはそのままです。"
};
