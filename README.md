# ココフォリア ログビュアー

ココフォリアのログJSONをPC・スマートフォンで閲覧する静的Webアプリです。
最新版（連続発言区切り線改善版）のHTML本体は変更していません。
ビルドやサーバー側の処理は不要です。

## GitHub Pagesへの公開

1. GitHubで公開用のリポジトリを作成します（例: ccfolia-log-viewer）。
2. このディレクトリ内のファイルをリポジトリのルートへアップロードし、mainブランチへコミットします。
3. リポジトリの Settings → Pages を開きます。
4. Source: Deploy from a branch、Branch: main / (root) を選び、Save を押します。
5. デプロイ完了後、Pagesに表示されるURLを開きます。

公開ファイル: index.html、manifest.webmanifest、sw.js、icon-192.png、icon-512.png、.nojekyll、README.md。

参考: https://docs.github.com/ja/pages/getting-started-with-github-pages/creating-a-github-pages-site

## 保存データとプライバシー

ログや閲覧設定、栞などはブラウザ内（IndexedDB / localStorage）に保存されます。
現行のローカルHTMLから公開URLに移る際は、元のアプリのログ一覧で一括バックアップを作成し、
公開URL側のアプリで復元してください。別端末・別ブラウザとの自動同期はありません。
ログJSONやバックアップ、個人的な画像をGitHubリポジトリへアップロードしないでください。
GitHub Pagesは公開サイトです。同じオリジンに別の信頼できないアプリを置かないでください。

## 更新とオフライン利用

初回はオンラインでアクセスしてください。対応ブラウザではアプリ本体をキャッシュするため、
準備完了後はオフラインで開けます。インストール手順はブラウザ・OSによって異なります。
更新時には index.html などを差し替え、sw.js 内 CACHE のバージョン文字列も毎回変更してください。
古いタブやホーム画面から開いたアプリをすべて閉じて開き直すと、新しいバージョンへ切り替わります。
アプリ側の保存データはサービスワーカーによって削除されません。
GitHub Pages上での動作、実機へのインストール、オフライン動作は公開後に確認してください。
