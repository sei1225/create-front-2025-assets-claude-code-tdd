# create-front-2025-assets-claude-code-tdd

> Next.js、Storybook、Playwrightを使ったテスト駆動開発ワークフロー向けのClaude Code設定セットアップ

[![npm version](https://img.shields.io/npm/v/create-front-2025-assets-claude-code-tdd.svg)](https://www.npmjs.com/package/create-front-2025-assets-claude-code-tdd)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 🎯 概要

このパッケージは、Next.jsプロジェクトでプロフェッショナルなテスト駆動開発(TDD)ワークフローを実装するための、完全なClaude Code設定を提供します。専門エージェント、カスタムコマンド、MCP(Model Context Protocol)サーバー設定が含まれています。

### 機能

- **🤖 6つの専門エージェント** - UIデザインからコードレビューまで
- **⚡ 3つのカスタムコマンド** - TDDでの素早いコンポーネント作成
- **🔄 完全なTDDワークフロー** - Red → Green → Refactorサイクル
- **🧪 テスト統合** - Storybook + Playwright E2Eテスト
- **📚 豊富なドキュメント** - 詳細なガイドと実例
- **🎨 Next.js 15対応** - App Router、Server Components、TypeScript

## 📦 クイックスタート

### オプション1: npm/npx (推奨)

```bash
# Next.jsプロジェクトディレクトリで実行
npx create-front-2025-assets-claude-code-tdd
```

### オプション2: シェルスクリプト (Node.js不要)

```bash
# ワンライナーでインストール
curl -sSL https://raw.githubusercontent.com/sei1225/create-front-2025-assets-claude-code-tdd/main/install.sh | bash

# または、先にダウンロードしてから実行
curl -sSL https://raw.githubusercontent.com/sei1225/create-front-2025-assets-claude-code-tdd/main/install.sh -o install.sh
bash install.sh
```

詳細は[シェルスクリプトインストールガイド](./INSTALL_SH.md)を参照してください。

これだけです!設定は自動的にセットアップされます。

## 🚀 インストールされる内容

### ディレクトリ構造

```
your-project/
├── .claude/
│   ├── CLAUDE.md                    # プロジェクトドキュメント
│   ├── settings.local.json          # Claude Code設定
│   ├── agents/
│   │   ├── ui-designer.md           # UI/UXデザイン専門家
│   │   ├── mock-builder.md          # モックコンポーネント作成者
│   │   ├── storybook-writer.md      # Storybookストーリー生成器
│   │   ├── e2e-tester.md            # E2Eテスト実行者(Playwright)
│   │   ├── frontend-coder.md        # React/Next.js実装者
│   │   └── code-reviewer.md         # コード品質レビュアー
│   └── commands/
│       ├── create-component.md      # コンポーネント作成コマンド
│       ├── create-chart.md          # チャートコンポーネントコマンド
│       └── create-page.md           # ページ作成コマンド
└── .mcp.json                        # MCPサーバー設定
```

### エージェントの説明

#### 1. **ui-designer** - UI/UXデザイン専門家
- デザイン仕様書を作成
- ビジュアルデザイン、レスポンシブ動作、アクセシビリティ要件を定義
- 詳細なデザインドキュメントを生成

#### 2. **mock-builder** - モックコンポーネント作成者
- デザイン仕様に基づいたプレースホルダーコンポーネントを構築
- TypeScript型とレイアウト構造を実装
- ビジネスロジックなしでテスト可能なコンポーネントを準備

#### 3. **storybook-writer** - Storybookストーリー生成器
- 包括的なStorybookストーリーを作成
- コンポーネントのすべての状態とバリエーションのストーリーを生成
- アクセシビリティとレスポンシブのストーリーを含む

#### 4. **e2e-tester** - E2Eテスト実行者
- StorybookストーリーでPlaywrightテストを実行
- ビジュアル、インタラクティブ、アクセシビリティ面を検証
- 詳細なテストレポートを生成

#### 5. **frontend-coder** - 本番コード実装者
- モックを本番対応コードに置き換え
- ビジネスロジックと状態管理を実装
- 高いカバレッジのユニットテストを作成

#### 6. **code-reviewer** - コード品質専門家
- 包括的なコードレビューを実施
- セキュリティ、パフォーマンス、アクセシビリティをチェック
- リファクタリング改善を提案

### カスタムコマンド

#### `/create-component <ComponentName>`
7ステップのTDDワークフローを使用して完全なコンポーネントを作成:
1. デザイン仕様
2. モックコンポーネント
3. Storybookストーリー
4. E2Eテスト(Redフェーズ)
5. 本番実装
6. E2Eテスト(Greenフェーズ)
7. コードレビュー & リファクタリング

#### `/create-chart <ChartName>`
`/create-component`と同様ですが、Rechartsデータ可視化コンポーネントに特化しています。

#### `/create-page <PagePath>`
TDDアプローチでNext.js 15 App Routerページを作成。ページコンポーネント、テスト、メタデータを含みます。

## 🔄 TDDワークフロー

この設定は完全な7ステップTDDサイクルを実装しています:

```mermaid
graph LR
    A[1. デザイン] --> B[2. モック]
    B --> C[3. ストーリー]
    C --> D[4. テストRed]
    D --> E[5. 実装]
    E --> F[6. テストGreen]
    F --> G[7. レビュー]
    G --> H[✅ 完了]
```

### ステップバイステップのプロセス

1. **デザイン (ui-designer)**: デザイン仕様書を作成
2. **モック (mock-builder)**: プレースホルダーコンポーネントを構築
3. **ストーリー (storybook-writer)**: Storybookストーリーを生成
4. **🔴 Red (e2e-tester)**: テスト実行(失敗することが期待される)
5. **実装 (frontend-coder)**: 本番コードを記述
6. **🟢 Green (e2e-tester)**: テスト実行(成功するはず)
7. **♻️ リファクタリング (code-reviewer)**: レビューと改善

## 🛠️ 前提条件

プロジェクトには以下が必要です:

- **Node.js** >= 18.0.0
- **Next.js** 15+ (App Router)
- **Storybook** 8+がインストールされ設定済み
- **Playwright** (オプション、E2Eテスト用)

### 必要な依存関係

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  },
  "devDependencies": {
    "@storybook/react": "^8.0.0",
    "@storybook/nextjs": "^8.0.0",
    "typescript": "^5.0.0"
  }
}
```

## 📝 設定

### MCPサーバー

`.mcp.json`ファイルには3つのMCPサーバーが含まれています:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@playwright/mcp@latest"]
    },
    "storybook-mcp": {
      "type": "http",
      "url": "http://localhost:6006/mcp"
    },
    "chrome-devtools": {
      "command": "npx",
      "args": ["chrome-devtools-mcp@latest"]
    }
  }
}
```

### カスタマイズ

インストール後、以下をカスタマイズできます:

1. **`.claude/CLAUDE.md`** - プロジェクト固有のドキュメントを更新
2. **`.claude/settings.local.json`** - Claude Code設定を調整
3. **エージェント** - `.claude/agents/`のエージェントプロンプトを変更
4. **コマンド** - `.claude/commands/`のコマンドをカスタマイズ

## 📖 使用例

### コンポーネントの作成

```bash
# Claude Codeで
/create-component Button
```

これにより:
1. `docs/ui-design/button.md`にデザイン仕様を作成
2. `src/components/Button.tsx`にモックコンポーネントを生成
3. `src/components/Button.stories.tsx`にStorybookストーリーを作成
4. 初期E2Eテストを実行(Redフェーズ)
5. 本番コードを実装
6. E2Eテストを再実行(Greenフェーズ)
7. コードレビューを実施

### チャートの作成

```bash
# Claude Codeで
/create-chart SalesChart
```

データ可視化のベストプラクティスを含むRechartsコンポーネントに特化しています。

### ページの作成

```bash
# Claude Codeで
/create-page /dashboard
```

メタデータ、レイアウト、テストを含むNext.js App Routerページを作成します。

## 🎨 ベストプラクティス

### 1. 常にデザインから開始
コーディング前に`ui-designer`エージェントに仕様書を作成させます。

### 2. TDDサイクルに従う
Red → Green → Refactorサイクルをスキップしないでください。品質を保証します。

### 3. 開発にStorybookを使用
すべての状態が表示された状態で、コンポーネントを分離して開発します。

### 4. E2Eテストを定期的に実行
`e2e-tester`エージェントがコンポーネントの動作を包括的に検証します。

### 5. すべてをコードレビュー
本番環境へのマージ前に`code-reviewer`エージェントを使用してください。

## 🔧 トラブルシューティング

### `.claude`ディレクトリが既に存在する
```bash
# オプション1: 削除して再インストール
rm -rf .claude
npx create-front-2025-assets-claude-code-tdd

# オプション2: 手動で設定をマージ
```

### Storybookが実行されない
```bash
# Storybookを起動(storybook-mcpに必要)
npm run storybook
```

### MCPサーバーが接続しない
1. Storybookがポート6006で実行されていることを確認
2. `.mcp.json`設定を確認
3. Claude Codeを再起動

## 📚 追加リソース

- [Claude Codeドキュメント](https://docs.claude.com/claude-code)
- [Next.js 15ドキュメント](https://nextjs.org/docs)
- [Storybookドキュメント](https://storybook.js.org/docs)
- [Playwrightドキュメント](https://playwright.dev/)

## 🤝 コントリビューション

コントリビューション歓迎!お気軽にプルリクエストを送信してください。

## 📄 ライセンス

MIT © SE Nishikawa

## 🙏 謝辞

- [Claude Code](https://claude.com/claude-code)で構築
- [Anthropic's Claude](https://anthropic.com/claude)で動作
- テスト駆動開発のベストプラクティスにインスパイアされました

---

**TDDで楽しいコーディングを! 🚀**
