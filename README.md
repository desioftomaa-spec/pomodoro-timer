# 🍅 ポモドーロタイマー

美しいモダンなポモドーロタイマーアプリケーションです。

## 機能

- ⏰ 25分作業セッション、5分短い休憩、15分長い休憩
- 🎯 視覚的な円形プログレスリング
- 🔔 音声通知とブラウザ通知
- 📊 セッション統計の追跡
- 💾 ローカルストレージでのデータ保存
- 📱 レスポンシブデザイン

## デプロイ方法

### 1. GitHub Pages (推奨)
1. GitHubアカウントを作成
2. 新しいリポジトリを作成
3. これらのファイルをアップロード
4. Settings → Pages → Source を "Deploy from a branch" に設定
5. Branch を "main" に設定

### 2. Netlify (簡単)
1. [netlify.com](https://netlify.com) にアクセス
2. "Deploy manually" を選択
3. フォルダをドラッグ&ドロップ

### 3. Vercel
1. [vercel.com](https://vercel.com) にアクセス
2. "Deploy" をクリック
3. フォルダをアップロード

### 4. Firebase Hosting
1. Firebase Console でプロジェクト作成
2. Hosting を有効化
3. ファイルをアップロード

## ローカル実行

ブラウザで `index.html` を直接開くか、簡単なHTTPサーバーを起動：

```bash
# Python 3がインストールされている場合
python -m http.server 8000

# Node.jsがインストールされている場合
npx serve .
```

## ファイル構成

```
ポモドーロタイマー/
├── index.html      # メインHTML
├── style.css       # スタイリング
├── script.js       # タイマーロジック
├── netlify.toml    # Netlify設定
├── .gitignore      # Git除外ファイル
└── README.md       # このファイル
```
