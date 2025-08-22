# 流入アクションシステム(管理画面)
## 概要
LINE連携チャットシステムの拡張機能として、流入アクションシステムを構築。

## 機能
- ユーザー管理
- アカウント管理
- タグ管理
- 流入アクション管理

## 技術スタック

- **言語**: JavaScript
- **ライブラリ**: React
- **スタイル**: Tailwind
- **パッケージ管理**: NPM
- **ビルドツール**: vite

### クラウドインフラ
- **サーバーホスティング**: AWS EC2
- **ネットワーク**: AWS Route 53 (DNS管理)
- **固定IP**: AWS Elastic IP (EIP)

---

## サーバー環境

(EC2)
- chat-managerplus
- 
(キー名)
- chat-managerplus

(ドメイン)
- chat-managerplus.info


## 必要条件
- Node.js & NPM

## インストール
### 1. リポジトリのクローン:
任意のディレクトリに移動し、リポジトリをクローンし、vsCodeで開く
```bash
git@github.com:If-you-give-up-then-it-all-ends-here/step-delivery-admin.git
```
```bash
cd step-delivery-admin
```

### 2. .envファイルの設定
configファイルを`src`直下に作成する
> [!IMPORTANT]
> envファイルの場所: `\\192.168.100.101\kyoyu\61.システム開発\Line連携チャットシステム\env\step-delivery-admin`


必要なライブラリなどのインストール

```bash
npm install
```

### 4. ビルド:
(開発)
```bash
npm run dev
```

```bash
npm run build
```
---

### 5.　その他の注意事項
#### a. 本番サーバーには`dist`フォルダの中身のみアップしてください。


