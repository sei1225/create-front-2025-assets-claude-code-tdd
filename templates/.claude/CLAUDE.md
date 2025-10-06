# Claude Code デモプロジェクト

## プロジェクト概要
Next.js 15 (App Router)、TypeScript、Tailwind CSS、shadcn/uiを使用したフロントエンド開発プロジェクトです。

## 技術スタック
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: shadcn/ui
- **Charts**: Recharts
- **Linter/Formatter**: Biome 2.2.4
- **Testing**: Jest + React Testing Library

## プロジェクト構造
```
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx     # ルートレイアウト
│   │   └── page.tsx       # ホームページ
│   ├── components/        # 再利用可能なコンポーネント
│   │   ├── ui/           # shadcn/uiコンポーネント
│   │   ├── *.tsx         # コンポーネント実装
│   │   ├── *.test.tsx    # コンポーネントテスト
│   │   └── *.stories.tsx # Storybookストーリー
│   └── lib/              # ユーティリティ関数
├── docs/                 # ドキュメント
│   ├── ui-design/       # UI設計仕様書
│   └── tasks/           # タスク計画ファイル
├── .claude/              # Claude Code設定
│   ├── commands/         # カスタムスラッシュコマンド
│   └── agents/           # サブエージェント
└── public/               # 静的アセット
```

## 開発コマンド
- `npm run dev` - 開発サーバー起動
- `npm run build` - 本番ビルド
- `npm run test` - テスト実行
- `npm run lint` - Biomeでlint実行
- `npm run format` - Biomeでフォーマット
- `npm run check` - Biomeでlintとフォーマットをまとめてチェック
- `npm run storybook` - Storybook起動（ポート6006）
- `npm run build-storybook` - Storybookビルド

## 利用可能なエージェント

プロジェクトでは以下の専門エージェントが利用可能です：

### 設計・デザイン
- **ui-designer**: コンポーネント設計とデザイン決定を専門とするUI/UXデザインスペシャリスト

### 開発
- **mock-builder**: 設計仕様に基づいてモック画面とプレースホルダーコンポーネントを作成
- **frontend-coder**: 本番環境対応のコードを書くReactとNext.jsの実装スペシャリスト
- **storybook-writer**: Storybook MCPを使用してStorybookストーリーを作成する専門家

### テスト・品質保証
- **e2e-tester**: chrome-devtools MCPを使用してStorybookストーリーのE2Eテストを実行
- **code-reviewer**: 品質、セキュリティ、ベストプラクティスに焦点を当てた専門コードレビュアー

各エージェントは `.claude/agents/` ディレクトリに配置されており、TDDサイクルの特定の段階で使用されます。

## コーディング規約

### コンポーネント構造
- TypeScriptで関数コンポーネントを使用
- `components/`ディレクトリに配置
- 1ファイル1コンポーネント
- 名前付きエクスポートを使用

### 命名規則
- コンポーネント: PascalCase (例: `DashboardCard.tsx`)
- ユーティリティ: camelCase (例: `formatDate.ts`)
- 定数: UPPER_SNAKE_CASE

### TypeScriptガイドライン
- Propsに明示的なインターフェースを定義
- ユニオン/インターセクションには`type`を使用
- 複雑な型にはJSDocコメントを追加
- `any`は避ける - 必要なら`unknown`を使用

### スタイリングガイドライン
- Tailwindユーティリティクラスを使用
- モバイルファーストのレスポンシブデザイン
- `dark:`でダークモード対応
- 可能な限りshadcn/uiコンポーネントを使用

### アクセシビリティ要件
- 適切なARIAラベルを追加
- キーボードナビゲーションを確保
- 適切な見出し階層を維持
- スクリーンリーダーでテスト

### テスト戦略
- ユーティリティ(lib/)にはユニットテスト
- UIコンポーネントにはコンポーネントテスト
- 複雑なフローには統合テスト
- 重要な部分は80%以上のカバレッジを目指す

## よく使うパターン

### 新しい機能コンポーネントの作成
1. `src/components/`にコンポーネントファイルを作成
2. Propsの型をTypeScriptインターフェースで定義
3. Tailwindでスタイリングして実装
4. アクセシビリティ属性を追加
5. 対応するテストファイルを作成
6. コンポーネントからエクスポート

### API統合パターン
```typescript
// データ取得にはServer Componentを使用
async function getData() {
  const res = await fetch('https://api.example.com/data')
  return res.json()
}

export default async function Page() {
  const data = await getData()
  return <Component data={data} />
}
```

### フォーム処理パターン
```typescript
'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function MyForm() {
  const [value, setValue] = useState('')
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle submission
  }
  
  return (
    <form onSubmit={handleSubmit}>
      <Input 
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="Input field"
      />
      <Button type="submit">Submit</Button>
    </form>
  )
}
```

## デザインシステム

### カラー
- プライマリ: デフォルトのTailwind blue
- 背景: `bg-background`
- テキスト: `text-foreground`
- ミュート: `bg-muted`
- アクセント: `bg-accent`

### スペーシング
- Tailwindスペーシングスケールを使用 (4pxベース)
- 一貫したパディング: `p-4`, `p-6`, `p-8`
- カードのパディング: `p-6`

### タイポグラフィ
- 見出し: `text-2xl font-bold`, `text-xl font-semibold`
- 本文: `text-base`
- 小さいテキスト: `text-sm text-muted-foreground`

## 重要な注意事項
- デフォルトでServer Componentを使用
- 必要な場合のみ'use client'を追加（hooks、イベント）
- 画像にはNext.js Imageコンポーネントを使用
- 適切なエラーバウンダリーを実装
- Suspenseでローディング状態を追加
- コードの品質はBiomeで自動チェック
- コミット前に`npm run check`を実行

## コンポーネント開発ワークフロー（テスト駆動開発）

以下は、`/create-component` または `/create-chart` コマンドを使用した際のテスト駆動開発フローです。

```mermaid
graph TD
    Start([コマンド実行<br>/create-component or /create-chart]) --> Init[Initial Step<br>タスク計画作成]
    
    Init --> CheckInit{✋ Initial チェックポイント<br>タスク計画の確認}
    CheckInit -->|問題あり| FixInit[タスク計画を修正]
    FixInit --> CheckInit
    CheckInit -->|承認| Step1[Step 1: ui-designer<br>設計仕様作成]
    
    Step1 --> Check1{✋ チェックポイント 1<br>設計仕様の確認}
    Check1 -->|問題あり| Fix1[設計を修正]
    Fix1 --> Check1
    Check1 -->|承認| Step2[Step 2: mock-builder<br>モック画面作成]
    
    Step2 --> Check2{✋ チェックポイント 2<br>モックの確認}
    Check2 -->|問題あり| Fix2[モックを修正]
    Fix2 --> Check2
    Check2 -->|承認| Step3[Step 3: storybook-writer<br>Storybookストーリー作成<br>モックを使用]
    
    Step3 --> Check3{✋ チェックポイント 3<br>ストーリーの確認}
    Check3 -->|問題あり| Fix3[ストーリーを修正]
    Fix3 --> Check3
    Check3 -->|承認| Step4[Step 4: e2e-tester<br>E2Eテスト実行<br>🔴 Red: モックで失敗確認]
    
    Step4 --> Check4{✋ チェックポイント 4<br>テスト失敗の確認}
    Check4 -->|ストーリーに問題| Fix4[ストーリー/設計を修正]
    Fix4 --> Step3
    Check4 -->|期待通り失敗| Step5[Step 5: frontend-coder<br>コンポーネント実装<br>モックを本実装に置き換え]
    
    Step5 --> Check5{✋ チェックポイント 5<br>実装の確認}
    Check5 -->|問題あり| Fix5[実装を修正]
    Fix5 --> Step5
    Check5 -->|承認| Step6[Step 6: e2e-tester<br>E2Eテスト再実行<br>🟢 Green: 成功確認]
    
    Step6 --> Check6{✋ チェックポイント 6<br>テスト結果の確認}
    Check6 -->|テスト失敗| Fix6[実装を修正]
    Fix6 --> Step5
    Check6 -->|テスト成功| Step7[Step 7: code-reviewer<br>コードレビュー<br>リファクタリング提案]
    
    Step7 --> Check7{✋ チェックポイント 7<br>最終レビューの確認}
    Check7 -->|クリティカルな問題| Fix7[問題を修正]
    Fix7 --> Step7
    Check7 -->|承認| UpdateTask[タスク計画を完了に更新]
    UpdateTask --> Final[✅ 完了<br>本番環境対応コンポーネント]
    
    style Start fill:#e1f5ff
    style Init fill:#ffe6f0
    style Step1 fill:#fff4e6
    style Step2 fill:#e6f3ff
    style Step3 fill:#e6f7ff
    style Step4 fill:#ffe6e6
    style Step5 fill:#fff4e6
    style Step6 fill:#e6ffe6
    style Step7 fill:#f0e6ff
    style CheckInit fill:#ffe6e6
    style Check1 fill:#ffe6e6
    style Check2 fill:#ffe6e6
    style Check3 fill:#ffe6e6
    style Check4 fill:#ffe6e6
    style Check5 fill:#ffe6e6
    style Check6 fill:#ffe6e6
    style Check7 fill:#ffe6e6
    style FixInit fill:#fff0f0
    style Fix1 fill:#fff0f0
    style Fix2 fill:#fff0f0
    style Fix3 fill:#fff0f0
    style Fix4 fill:#fff0f0
    style Fix5 fill:#fff0f0
    style Fix6 fill:#fff0f0
    style Fix7 fill:#fff0f0
    style UpdateTask fill:#e6ffe6
    style Final fill:#e6ffe6
```

### ワークフローの各段階（TDDサイクル）

#### Step 1: 設計（ui-designer）
- 設計仕様書（`docs/ui-design/[コンポーネント名].md`）を作成
- ビジュアルデザイン、レスポンシブ動作、アクセシビリティ、ストーリー設計を定義

#### Step 2: モック作成（mock-builder）
- 設計仕様に基づいてモック画面（プレースホルダーコンポーネント）を作成
- TypeScript型定義とレイアウト構造は完全実装
- ロジックは含まず、固定値のみを表示
- ファイル: `src/components/[コンポーネント名].tsx`（モック版）

#### Step 3: Storybookストーリー作成（storybook-writer）
- Storybook MCPを使用してストーリー（`src/components/[コンポーネント名].stories.tsx`）を作成
- **モックコンポーネントを使用**してストーリーを生成
- Default、Props Variations、State、Interactive、Responsive、Accessibilityストーリーを生成

#### Step 4: 初回テスト実行 - 🔴 Red（e2e-tester）
- Playwright MCPを使用してStorybookストーリーをテスト
- **モック画面でテストするため、ロジック部分のテストは失敗する（これが期待される動作）**
- 失敗内容が設計仕様と一致していることを確認

#### Step 5: 実装（frontend-coder）
- モックを本実装に置き換える
- テストを通過させるためにコンポーネントファイル（`src/components/[コンポーネント名].tsx`）を実装
- テストファイル（`src/components/[コンポーネント名].test.tsx`）を作成
- モックの構造とインターフェースを維持しながら、ロジックを追加

#### Step 6: 再テスト実行 - 🟢 Green（e2e-tester）
- Playwright MCPを使用して再度E2Eテストを実行
- **実装後、すべてのテストが成功することを確認**
- 設計仕様との整合性を検証

#### Step 7: リファクタリング・レビュー（code-reviewer）
- 総合的なコード品質チェック
- セキュリティ、パフォーマンス、アクセシビリティ、ベストプラクティスを確認
- リファクタリングの提案

### TDDの利点

このテスト駆動開発アプローチにより：

1. **明確な要件定義**: 実装前にストーリーとしてテスト仕様を定義
2. **過剰実装の防止**: テストを通すために必要な実装のみを行う
3. **高品質な設計**: テスト可能な設計を最初から考慮
4. **リグレッション防止**: 変更後もテストで品質を保証
5. **ドキュメントとしての価値**: Storybookストーリーが生きたドキュメントになる

### チェックポイントのガイドライン

各チェックポイントでは、以下の判断基準を使用します：

- **🚨 クリティカルな問題**: 必ず修正してから次へ進む
- **⚠️ 重要な問題**: できる限り修正する
- **💡 改善提案**: 時間があれば対応
- **✨ あればいいもの**: 将来的に検討

クリティカルな問題がない場合は、軽微な問題を記録した上で次のステップに進むことができます。