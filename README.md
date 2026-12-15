# ココフォリア ログビュアー PWA

## GitHub Pages 公開
1. GitHubで新規Publicリポジトリ（例: log-viewer）を作成。
2. ZIPを展開し、README.mdを含む中身をリポジトリのルートにアップロード（index.htmlとsw.jsは同じ階層）。.nojekyllも含める。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save。
4. 公開URLをPages画面で確認して開く。

## インストール
- Android Chrome: メニュー → ホーム画面に追加 / アプリをインストール。
- iPhone Safari: 共有 → ホーム画面に追加。
- PC Chrome/Edge: アドレスバーのインストールアイコンまたはブラウザメニュー。
- 初回はオンラインで開き、読み込み完了後に再度開いてから機内モードで起動を確認。
- file:// で直接開く場合はPWAのキャッシュ機能は利用できません。HTTPSまたはlocalhostが必要です。

## 更新
index.html等を更新する際はsw.jsのCACHE末尾のバージョンも変更し、まとめてアップロード。新しいキャッシュの準備が成功した後、古いアプリのタブやウィンドウをすべて閉じて再度開くと更新が有効になります。ログ用IndexedDBやlocalStorageは削除しません。

## データと注意点
公開するのはアプリのみ。個人のログJSON、画像、バックアップはリポジトリに入れないでください。端末・ブラウザ・公開URL間のデータ自動移行や同期はありません。元のJSONと管理情報のバックアップを保管してください。ブラウザによる保存領域の削除や容量不足は防げません。

ローカル確認: このフォルダで `python -m http.server 8000` を実行し http://localhost:8000/ を開く。
