# GitHub Pages デプロイガイド

## ステップ1: GitHubアカウント作成
1. [github.com](https://github.com) にアクセス
2. 「Sign up」をクリック
3. ユーザー名、メール、パスワードを入力
4. アカウントを作成

## ステップ2: 新しいリポジトリ作成
1. GitHubにログイン
2. 右上の「+」→「New repository」をクリック
3. Repository name: `pomodoro-timer` (または好きな名前)
4. 「Public」を選択
5. 「Create repository」をクリック

## ステップ3: ファイルアップロード
1. 「uploading an existing file」をクリック
2. 以下のファイルをドラッグ&ドロップ:
   - index.html
   - style.css
   - script.js
   - README.md
   - netlify.toml
   - .gitignore

## ステップ4: GitHub Pages設定
1. リポジトリの「Settings」タブをクリック
2. 左サイドバーの「Pages」をクリック
3. Source: 「Deploy from a branch」を選択
4. Branch: 「main」を選択
5. 「Save」をクリック

## ステップ5: 公開URL確認
- 数分後、`https://[ユーザー名].github.io/[リポジトリ名]/` でアクセス可能
- 例: `https://yourname.github.io/pomodoro-timer/`

## 注意事項
- 初回デプロイは5-10分かかる場合があります
- ファイル更新時は自動で再デプロイされます
- 完全無料で永続的に利用可能です
