# Claude Code 統合ガイド

AI DLC Spec Kit を Claude Code で使用するためのガイドです。

## 📋 目次

1. [概要](#概要)
2. [セットアップ](#セットアップ)
3. [基本的な使い方](#基本的な使い方)
4. [対話的仕様作成](#対話的仕様作成)
5. [既存プロジェクトからの仕様生成](#既存プロジェクトからの仕様生成)
6. [トラブルシューティング](#トラブルシューティング)

---

## 概要

Claude Code の MCP (Model Context Protocol) サーバーを使用することで、Claude と対話しながら AI DLC 仕様を作成・管理できます。

### 提供される機能

- ✅ 新規プロジェクトの初期化
- ✅ フェーズ仕様の作成
- ✅ 仕様の検証
- ✅ 対話的な仕様作成支援
- ✅ 既存プロジェクトの解析と仕様生成
- ✅ プロジェクトステータスの確認

---

## セットアップ

### 1. MCP Server のインストール

```bash
cd mcp-server
npm install
```

### 2. Claude Code に MCP Server を登録

Claude Code の設定ファイルに MCP Server を追加します。

**macOS/Linux の場合**:
```bash
# ~/.config/claude-code/mcp.json を編集
```

**Windows の場合**:
```bash
# %APPDATA%\Claude Code\mcp.json を編集
```

**設定内容**:

```json
{
  "mcpServers": {
    "ai-dlc": {
      "command": "node",
      "args": ["/path/to/ai-dlc/mcp-server/index.js"],
      "env": {}
    }
  }
}
```

### 3. Claude Code を再起動

設定を反映させるため、Claude Code を再起動してください。

### 4. 動作確認

Claude Code で以下のように聞いてみてください：

```
AI DLC のツールは利用可能ですか？
```

Claude が MCP ツールのリストを表示すれば成功です。

---

## 基本的な使い方

### 新規プロジェクトの作成

```
User: 新しい AI DLC プロジェクトを作成してください。
      プロジェクト名は「顧客離反予測」です。

Claude: [ai_dlc_init ツールを使用]
        プロジェクト「顧客離反予測」を作成しました！

        次のステップ:
        1. cd 顧客離反予測
        2. Define フェーズの仕様を作成
```

### Define フェーズ仕様の作成

```
User: Define フェーズの仕様を作成してください。

Claude: [ai_dlc_create_spec ツールを使用]
        Define フェーズの仕様を作成しました。

        specs/define/specification.yaml に保存されています。
        仕様の内容を一緒に埋めていきましょう。

        まず、プロジェクトの基本情報を教えてください：
        1. ビジネス目標は何ですか？
```

### 仕様の検証

```
User: 仕様を検証してください。

Claude: [ai_dlc_validate_spec ツールを使用]

        ✅ define: 検証成功
        ⚠️ data-preparation: 仕様ファイルなし
        ⚠️ model-development: 仕様ファイルなし

        Define フェーズの仕様は正しく作成されています！
```

### プロジェクトステータスの確認

```
User: プロジェクトの状況を教えてください。

Claude: [ai_dlc_get_status ツールを使用]

        プロジェクト: 顧客離反予測
        作成日: 2026-01-15

        フェーズ進捗:
        ✅ define: 進行中（仕様あり）
        ⚠️ data-preparation: 未開始
        ⚠️ model-development: 未開始
        ⚠️ deployment: 未開始
        ⚠️ monitor-optimize: 未開始
```

---

## 対話的仕様作成

Claude と対話しながら、段階的に仕様を完成させることができます。

### 使用例: Define フェーズ

```
User: Define フェーズの仕様を対話的に作成したいです。

Claude: [ai_dlc_interactive_create ツールを使用]

        Define フェーズの仕様を対話的に作成します。
        いくつか質問させてください。

        【質問1】プロジェクトの基本情報

        Q1-1: プロジェクト名は何ですか？

User: 顧客離反予測モデル

Claude: ありがとうございます。

        Q1-2: プロジェクトの説明を1-2文で教えてください。

User: 機械学習を使って顧客の離反リスクを予測し、
      カスタマーサクセスチームが事前に対策できるようにする。

Claude: 素晴らしいです。

        Q1-3: ビジネス目標は何ですか？
        （できるだけ具体的な数値を含めてください）

User: 顧客維持率を現在の85%から95%に向上させる

Claude: 明確な目標ですね。

        【質問2】ユースケース

        Q2-1: 主なユースケースは何ですか？

User: 高リスク顧客を特定して、カスタマーサクセスが
      プロアクティブにアプローチする

Claude: [仕様を更新]

        次は成功指標について聞かせてください...
```

### 作業の中断と再開

```
User: 一旦ここまでの内容を保存してください。

Claude: [現在の内容を specs/define/specification.yaml に保存]

        保存しました。続きはいつでも再開できます。

User: （後で）さっきの Define 仕様の続きを作りたい

Claude: [既存の仕様を読み込み]

        前回は「成功指標」まで完了していますね。
        次は「制約条件」について聞かせてください。

        Q6-1: プロジェクトの予算はいくらですか？
```

---

## 既存プロジェクトからの仕様生成

既存のコードベースから AI DLC 仕様を自動生成できます。

### ステップ1: プロジェクト解析

```
User: このプロジェクトを解析して、仕様を作成できるか確認してください。

Claude: [ai_dlc_analyze_project ツールを使用]

        プロジェクトを解析しました。

        📄 検出されたファイル:
        - README.md, docs/architecture.md
        - data/customers.csv, schema.sql
        - src/train.py, src/model.py
        - Dockerfile, kubernetes/

        📋 推奨事項:

        1. Define フェーズ
           ソース: README and documentation
           → プロジェクトの目的とビジネス目標を抽出できます

        2. Data Preparation フェーズ
           ソース: Data files and schemas
           → データソースとスキーマ情報を仕様に含められます

        3. Model Development フェーズ
           ソース: ML training code
           → モデルアーキテクチャとトレーニング設定を抽出できます

        4. Deployment フェーズ
           ソース: Infrastructure code
           → デプロイ戦略とインフラ構成を仕様化できます
```

### ステップ2: 仕様の生成

```
User: README.md からDefine 仕様を生成してください。

Claude: [ai_dlc_generate_from_code ツールを使用]

        README.md を解析しています...

        抽出された情報:
        - プロジェクト名: Customer Churn Prediction
        - 説明: Predict customer churn using machine learning
        - 目標: Reduce churn rate by 20%

        Define フェーズの仕様を生成しました。
        [生成された仕様を表示]

        この内容で良いですか？修正が必要な部分はありますか？

User: ビジネス目標をもっと具体的にしたいです。
      「顧客維持率を85%から95%に向上」に変更してください。

Claude: [仕様を更新]

        更新しました。他に修正が必要な箇所はありますか？
```

### ステップ3: 複数ファイルから生成

```
User: train.py と config.yaml から Model Development の仕様を生成してください。

Claude: [ai_dlc_generate_from_code ツールを使用]

        2つのファイルを解析しています...

        train.py から抽出:
        - アルゴリズム: XGBoost
        - 評価指標: AUC-ROC
        - クロスバリデーション: 5-fold

        config.yaml から抽出:
        - max_depth: 6
        - learning_rate: 0.1
        - n_estimators: 100

        Model Development フェーズの仕様を生成しました。

        [生成された仕様を表示]
```

---

## 実践例: エンドツーエンド

### シナリオ: 新規プロジェクトを1から作成

```
User: AIで顧客の購買予測をするプロジェクトを始めたいです。
      AI DLC のフレームワークで進めたいので、サポートしてください。

Claude: 素晴らしいプロジェクトですね！
        AI DLC フレームワークで進めましょう。

        まず、プロジェクトを初期化します。
        プロジェクト名は何にしますか？

User: purchase-prediction

Claude: [ai_dlc_init を実行]

        プロジェクト「purchase-prediction」を作成しました！

        それでは Define フェーズから始めましょう。
        このフェーズでは、ビジネス目標や成功指標を明確にします。

        いくつか質問させてください：

        Q1: このプロジェクトで達成したいビジネス成果は何ですか？

User: 購買予測の精度を上げて、レコメンデーションのCTRを20%向上させたい

Claude: 明確な目標ですね。

        Q2: 現在のCTRはどのくらいですか？（ベースライン）

User: 約5%です

Claude: ということは、5%から6%に向上させるということですね。

        Q3: 誰がこのシステムを使いますか？

User: ECサイトのユーザーと、マーケティングチーム

Claude: [仕様を作成中]

        Define フェーズの仕様を作成しています...

        [しばらくして]

        Define フェーズの仕様（ドラフト）を作成しました！
        specs/define/specification.yaml に保存しています。

        内容を確認してみましょうか？

User: はい、見せてください

Claude: [仕様の内容を表示]

        これで Define フェーズの基本的な仕様ができました。
        次のステップとして：

        1. この仕様をステークホルダーにレビューしてもらう
        2. 必要に応じて修正する
        3. 承認を得る
        4. Data Preparation フェーズに進む

        どうしますか？

User: Data Preparation フェーズに進みたいです

Claude: [ai_dlc_create_spec phase=data-preparation を実行]

        Data Preparation フェーズの仕様を作成しました！

        このフェーズでは、以下を明確にします：
        - データソース
        - データ品質要件
        - 特徴量エンジニアリング

        まず、どんなデータソースがありますか？
```

---

## トラブルシューティング

### MCP Server が認識されない

**症状**: Claude が「ai_dlc」ツールを認識しない

**解決策**:
1. mcp.json のパスが正しいか確認
2. Node.js がインストールされているか確認
3. Claude Code を再起動
4. MCP Server のログを確認（stderr に出力）

```bash
# 手動でサーバーを起動してテスト
node mcp-server/index.js
```

### 仕様ファイルが見つからない

**症状**: "Not in an AI DLC project directory"

**解決策**:
1. `ai-dlc-project.json` が存在するディレクトリで作業しているか確認
2. プロジェクトが正しく初期化されているか確認

```bash
# プロジェクトルートに移動
cd /path/to/your/project

# プロジェクトメタデータを確認
cat ai-dlc-project.json
```

### 検証エラー

**症状**: 仕様の検証が失敗する

**解決策**:
1. エラーメッセージを確認
2. 必須フィールドが埋まっているか確認
3. データ型が正しいか確認（文字列、数値、日付等）

```
User: 検証エラーの詳細を教えてください

Claude: [ai_dlc_validate_spec を実行]

        検証エラー:
        - specs/define/specification.yaml:
          - project.name: 必須フィールドです
          - success_metrics[0].target: 数値である必要があります
```

---

## さらに詳しく

- [対話的仕様作成ガイド](../prompts/interactive-define.md)
- [GitHub Copilot 統合ガイド](./copilot-integration.md)
- [MCP Server API リファレンス](./mcp-api-reference.md)

---

**質問やフィードバックは Issues でお願いします！**
