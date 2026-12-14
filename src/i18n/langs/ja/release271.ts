// StarkLLM 2.7.1: changelog entry (ja), translated from the release notes of the app (RELEASE_NOTES.md, v2.7.1).
// Shown on the changelog in place of the English notes; the English text stays in src/data/RELEASE_NOTES.md.
export default {
  "title": "Docker エンジンの修正と、見やすくなったロゴ",
  "notes": "- **StarkLLM を Docker で使っている方への修正。** Docker イメージには、オープンなライブラリ onnxruntime（検索、読み上げ、音声認識）が含まれています。2.0.7〜2.0.15 と 2.1.0〜2.7.0 のイメージでは、このライブラリが自分自身についての情報を開発元の Microsoft に送ることがあります。私たちはこれをオフにしておらず、測定した 2.7.0 では「完全オフライン」でも止まりませんでした。2.7.1 のイメージは onnxruntime 1.28.0 を使っています。送信する部分とその宛先は、そのファイルに含まれていません。さらに、ライブラリ自体のオフスイッチも設定しました。わかっていること、わかっていないこと、更新の方法：[docs/docker-notice-2.7.1.md](docs/docker-notice-2.7.1.md)\n- **通常のエンジンを使う（Docker を使わない）Windows アプリ** にも、同じバージョンのライブラリと同じオフスイッチが入ります。2.7.0 のこのエンジンのファイルには、送信する部分もその宛先も見つかりませんでした。\n- **見やすいロゴ。** ダークテーマと起動画面では、ロゴに細い明るい縁が付き、紫の背景から浮き立ちます。\n\n文書、チャット、検索インデックスはそのまま残ります。\n\n**2.0.7 以降から：** 設定 › StarkLLM について › 「更新を確認」 › 「ダウンロードしてインストール」。"
};
