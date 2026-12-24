// StarkLLM 2.9.0 (ja): news pill, changelog entry and manual section, written from the release notes of the app
// (RELEASE_NOTES.md) in a shorter form, and the words of the first Mac version (`mac`, src/i18n/release290.ts).
// Nothing of it shows before the GitHub release is 2.9.0 or newer (src/i18n/release281.ts); the Mac download and the
// Mac requirements show only when that release has the Mac disk image.
export default {
  "tag": "2.9.0 の新機能",
  "pill": "Mac 版 StarkLLM、ポルトガル語、PDF の表",
  "title": "Mac 版 StarkLLM、ポルトガル語、PDF の表、計算で求める日付",
  "notes": "- **Mac 版 StarkLLM。** Apple シリコン搭載の Mac 向けの最初のバージョンです。下の「Mac 版 StarkLLM」をご覧ください。\n- **ポルトガル語。** アプリ、ヘルプ、インストーラーがポルトガル語に対応しました。11 番目の言語です。\n- **PDF の表。** PDF 内の罫線のある表を、表として表示し、CSV または Excel ファイルとして保存できます。回答には、もとになったセルが「表 1、B2」のように示されます。このバージョンより前に追加した PDF は、先に読み込み直す必要があります。\n- **日付は推測ではなく計算で。** 2 つの日付の間の日数、ある日付までの日数、営業日、ペルシア暦の日付は、AI モデルではなくプログラムが計算します。\n- **遅いコンピューター。** 時間がかかりすぎた回答も失われなくなりました。書かれたところまでが残り、StarkLLM がどうすればよいかをお知らせします。\n- **小さな PC。** メモリが少なくグラフィックスカードのない PC でも、ドキュメントについての回答が速くなりました。\n- **ペルシア語、アラビア語などの文字での長いチャット**でも、最初のほうの内容が保たれます。\n- **1 通の手紙に 1 つの回答。** 「この手紙」についての質問には、その手紙だけをもとに回答し、ワークスペース内のほかの手紙は使いません。\n- **説明の出るボタン。** メッセージ欄のボタンにポインターを合わせるか長押しすると、そのボタンの働きが表示されます。\n- **保存したメール。** .eml ファイルをドキュメントとして追加できます。添付ファイルも読み取ります。\n- **StarkLLM があなたについて知っていること。** 内容の確認、変更、削除ができ、ワークスペースごとに記憶をオンまたはオフにできます。StarkLLM は、チャットの内容を覚える前に確認します。\n- **文字サイズとフォント。** 文字サイズは 85～200 パーセントで、フォントも選べます。そのうち 1 つは、ディスレクシアの方にも読みやすいフォントです。\n- **設定は分かりやすい 10 ページに。** 削除した項目を入れるごみ箱もあります。\n- **音声。** ご自分の言語での音声入力と、言語ごとの声での読み上げ。\n- そのほかのセキュリティの改善と、多くの小さな修正。\n\n### Mac 版 StarkLLM（最初のバージョン）\n\n- **必要なもの：** Apple シリコン搭載の Mac（M1 以降）、macOS 15 以降、8 GB のメモリ（16 GB 以上を推奨）、15 GB の空き容量、そして AI モデルを動かす [Ollama](https://ollama.com)。Intel 搭載の Mac には対応していません。\n- **インストール：** .dmg ファイルを開き、StarkLLM を「アプリケーション」にドラッグします。アプリは署名済みで、Apple の確認を受けています。\n- **Mac ではまだ使えないもの：** StarkLLM 専用のブラウザーウィンドウでのウェブタスク、ターミナル、プログラムを起動する接続、会議中の Mac の音声の録音、アップデートの自動インストール。新しいバージョンがあると StarkLLM がお知らせし、ダウンロードページを開きます。\n\n回答は AI モデルに左右され、間違っていることもあります。大切な日付や金額は、手紙と照らし合わせてご確認ください。\n\nドキュメント、チャット、検索インデックスはそのまま残ります。",
  "manual": {
    "nav": "2.9.0 の新機能",
    "h2": "2.9.0 の新機能",
    "intro": "StarkLLM 2.9.0 では、Apple シリコン搭載の Mac 向けの最初のバージョンが登場し、アプリがポルトガル語に対応し、PDF の表を表示して保存できるようになり、日付は AI モデルではなくプログラムが計算します。2.8.4 の新機能（下記）も引き続き含まれます。"
  },
  "mac": {
    "was": "Mac：近日公開。Mac版は最終テスト中で、Appleの開発者証明書で署名して近日公開します。",
    "now": "Mac：Apple シリコン（M1 以降）と macOS 15 以降が必要です。Intel 搭載の Mac には対応していません。",
    "lede": "Windows 10 および 11、Apple シリコン搭載の Mac 向けに無料。ドキュメントはお使いのコンピューターから出ません。",
    "button": "Mac 版 v{v} をダウンロード（.dmg）",
    "h": "Mac 版 StarkLLM（最初のバージョン）",
    "os": "macOS {v} 以降",
    "chip": [
      "プロセッサ",
      "Apple シリコン（M1 以降）。Intel 搭載の Mac には対応していません。"
    ],
    "ollama": [
      "ほかに必要なもの",
      "AI モデルを動かす Ollama（ollama.com）"
    ],
    "install": "Mac へのインストール：.dmg ファイルを開き、StarkLLM を「アプリケーション」にドラッグします。アプリは署名済みで、Apple の確認を受けています。",
    "notYet": "Mac ではまだ使えないもの：StarkLLM 専用のブラウザーウィンドウでのウェブタスク、ターミナル、プログラムを起動する接続、会議中の Mac の音声の録音、アップデートの自動インストール。新しいバージョンがあると StarkLLM がお知らせし、ダウンロードページを開きます。",
    "size": "Mac 用ファイルのサイズ",
    "file": "Mac 用ディスクイメージ",
    "verify": "Mac の「ターミナル」で確認：",
    "terminal": "Mac では、ダウンロードページの .dmg ファイルで StarkLLM をインストールしてください。",
    "desc": "Windows・Mac用StarkLLM {v}のダウンロード：お使いのPC上で、あなたの文書をもとに答える無料・オープンソースのAIアシスタントです。インストーラー、SHA-256、セットアップ、動作要件。",
    "winButton": "Windows 版 v{v} をダウンロード（.exe）",
    "termText": "「ターミナル」で 1 行を実行すると、GitHub から最新のリリースをダウンロードし、SHA-256 チェックサム、Apple の署名、Apple による確認を調べたうえで、StarkLLM を「アプリケーション」にコピーします。",
    "swap": [
      [
        "Windows 10および11（64ビット）に対応しています。",
        "WindowsとMacに対応しています。"
      ],
      [
        "· Windows 10および11 ·",
        "· WindowsとMac ·"
      ]
    ],
    "featuresNote": "ウェブタスクとターミナルは、Mac ではまだ使えません。",
    "metaSwap": [
      "Windows PC上",
      "Windows PCやMac上"
    ],
    "faqQ": "Mac版はありますか？",
    "saySwap": [
      [
        "Windows PCで",
        "Windows PCやMacで"
      ]
    ]
  }
};
