// StarkLLM 2.8.3 (ja): news pill, changelog entry, manual section and feature point, translated from the release notes of
// the app (RELEASE_NOTES.md). Nothing of it shows before the GitHub release is 2.8.3 or newer (src/i18n/release281.ts).
export default {
  "tag": "2.8.3 の新機能",
  "pill": "起動する接続、チャットが実際に使うツール",
  "title": "起動する接続、チャットが実際に使うツール",
  "notes": "- **Git、Excel、Word、Blender などへの接続が Windows で起動します。** Smart App Control が有効な Windows 11 では、これらのプログラムファイルがブロックされていました。StarkLLM には、発行元が署名した Python が付属するようになりました。これまで起動しなかった接続は、「設定 › 接続」で削除してから、もう一度追加してください。Excel と Word は、使ってよいフォルダーを尋ねるようになりました。この 2 つは必ず追加し直してください。\n- **接続済みのツールがチャットで動作します。** フォルダーのパスが長いと「ファイル」接続の呼び出しが途中で切れたり（「Malformed Tool Call JSON」）、ドキュメントには書かれていないと回答されたりしていました。どちらも修正しました。チャットはツールを使い、これまでどおり呼び出しのたびに確認します。\n- **わかりやすいメッセージ。** Windows が接続のプログラムファイルをブロックした場合、StarkLLM がその旨を表示します。\n- **質問の言語。** まれに、別の言語で書かれた長めの質問に、それまでのチャットの言語で回答することがありました。この問題を修正しました。\n\nどの接続も、何かを読み取ったり変更したりする前に、引き続き確認します。回答は AI モデルによって異なり、小さなモデルではツールを見落とすことがあります。\n\nドキュメント、チャット、検索インデックスはそのまま残ります。",
  "manual": {
    "nav": "2.8.3 の新機能",
    "h2": "2.8.3 の新機能",
    "intro": "StarkLLM 2.8.3 では、Windows での Git、Excel、Word、Blender などのプログラムへの接続を修正し、チャットが接続済みのツールを使うようになりました。2.8.2 の新機能（下記）も引き続き含まれます。"
  },
  "features": {
    "tools": [
      {
        "k": "チャットで使う接続済みツール",
        "v": "許可したフォルダーのファイルについて質問すると、チャットがその接続を使います。呼び出しのたびに、事前に確認します。"
      }
    ]
  }
};
