# AI DLC Spec Kit

AI Development Lifecycle（AI DLC）に基づく仕様駆動開発フレームワーク

## 概要

AI DLC Spec Kitは、AWSが提唱するAI Development Lifecycleの各フェーズにおいて、仕様駆動開発（Specification-Driven Development）を実践するためのツールキットです。AIプロジェクトの企画から運用まで、各段階で明確な仕様を定義し、追跡可能な開発プロセスを実現します。

## AI Development Lifecycleとは

AI DLCは、AI/MLプロジェクトを成功に導くための体系的なアプローチで、以下の5つのフェーズで構成されます：

### 1. **Define（定義）**
   - ビジネス目標の明確化
   - ユースケースの定義
   - 成功指標（KPI）の設定
   - ステークホルダーの特定

### 2. **Data Preparation（データ準備）**
   - データソースの特定
   - データ収集戦略
   - データクリーニングと前処理
   - 特徴量エンジニアリング
   - データバージョニング

### 3. **Model Development（モデル開発）**
   - モデルアーキテクチャの選択
   - トレーニング戦略
   - ハイパーパラメータチューニング
   - モデル評価とバリデーション
   - 実験管理

### 4. **Deployment（デプロイ）**
   - デプロイ戦略の選択
   - インフラストラクチャ設計
   - API設計
   - セキュリティとコンプライアンス
   - A/Bテスト戦略

### 5. **Monitor & Optimize（監視と最適化）**
   - パフォーマンスメトリクスの監視
   - モデルドリフト検出
   - データドリフト検出
   - 再トレーニング戦略
   - 継続的改善

## 特徴

- 📋 **フェーズ別仕様テンプレート**: 各AI DLCフェーズに最適化された仕様テンプレート
- ✅ **仕様バリデーション**: JSONスキーマによる仕様の整合性チェック
- 🔄 **トレーサビリティ**: フェーズ間の依存関係と変更履歴の追跡
- 🛠️ **CLIツール**: コマンドラインから仕様の作成・管理・検証
- 📊 **進捗可視化**: プロジェクトの進行状況を一目で把握
- 🔌 **拡張可能**: カスタムフェーズやフィールドの追加が容易
- 🤖 **Claude Code統合**: MCP Serverで対話的に仕様を作成
- 👥 **GitHub Copilot統合**: Copilotで仕様を自動生成・補完
- 🔍 **既存プロジェクト解析**: コードベースから自動的に仕様を生成
- 💬 **対話的作成**: ガイド付きの質問形式で仕様を作成

## プロジェクト構造

```
ai-dlc-spec-kit/
├── README.md                  # このファイル
├── LICENSE                    # MITライセンス
├── package.json               # Node.js依存関係
├── specs/                     # プロジェクト仕様を格納
│   ├── define/
│   ├── data-preparation/
│   ├── model-development/
│   ├── deployment/
│   └── monitor-optimize/
├── templates/                 # 仕様テンプレート
│   ├── yaml/                  # YAML形式テンプレート
│   │   ├── define.yaml
│   │   ├── data-preparation.yaml
│   │   ├── model-development.yaml
│   │   ├── deployment.yaml
│   │   └── monitor-optimize.yaml
│   └── markdown/              # Markdown形式テンプレート（LLM最適化）
│       └── define.md
├── schemas/                   # バリデーションスキーマ
│   ├── base-schema.json
│   ├── define-schema.json
│   └── ...
├── cli/                       # CLIツール
│   └── index.js
├── mcp-server/                # Claude Code MCP Server
│   ├── package.json
│   └── index.js
├── .github/
│   └── copilot-instructions.md  # GitHub Copilot設定
├── prompts/                   # 対話的作成プロンプト
│   └── interactive-define.md
├── docs/                      # ドキュメント
│   ├── claude-code-integration.md
│   ├── copilot-integration.md
│   └── quick-start-guide.md
└── examples/                  # サンプルプロジェクト
    └── customer-churn-prediction/
        ├── README.md
        └── define-specification.yaml
```

## インストール

```bash
# リポジトリをクローン
git clone <repository-url>
cd ai-dlc

# 依存関係をインストール
npm install

# CLIをグローバルにインストール（オプション）
npm link

# MCP Server（Claude Code用）のセットアップ
cd mcp-server
npm install
```

## 🚀 クイックスタート

AI DLC Spec Kitは3つの方法で使用できます：

### 1. CLI（コマンドライン）

伝統的なコマンドラインツールとして使用：

```bash
ai-dlc init my-project
cd my-project
ai-dlc create define
ai-dlc validate
```

[詳細なCLI使い方ガイド](#使い方)

### 2. Claude Code（推奨）🤖

Claude と対話しながら仕様を作成：

```
User: 新しいAI DLCプロジェクトを作成してください

Claude: [ai_dlc_init ツールを使用]
        プロジェクトを作成しました！
        Define フェーズの仕様を対話的に作成しましょう。

        まず、ビジネス目標を教えてください。
```

[Claude Code統合ガイド](docs/claude-code-integration.md)

### 3. GitHub Copilot 👥

Copilot で仕様を自動生成・補完：

```
@workspace Define フェーズの仕様を作成してください。
プロジェクト名: 顧客離反予測
```

[GitHub Copilot統合ガイド](docs/copilot-integration.md)

---

## 使い方（CLI）

### 1. 新規プロジェクトの初期化

```bash
# 新しいAI DLCプロジェクトを作成
ai-dlc init my-ml-project

# プロジェクトディレクトリに移動
cd my-ml-project
```

### 2. フェーズ仕様の作成

```bash
# Defineフェーズの仕様を作成
ai-dlc create define

# Data Preparationフェーズの仕様を作成
ai-dlc create data-preparation
```

### 3. 仕様の編集

生成されたYAMLファイルを編集して、プロジェクト固有の情報を記入します。

```yaml
# specs/define/specification.yaml
version: "1.0"
phase: define
project:
  name: "顧客離反予測モデル"
  description: "機械学習を用いて顧客の離反リスクを予測"
  business_objective: "顧客維持率を15%向上させる"

use_cases:
  - id: "UC001"
    title: "高リスク顧客の特定"
    description: "離反リスクの高い顧客を事前に特定し、リテンション施策を実施"

success_metrics:
  - name: "予測精度"
    target: "AUC >= 0.85"
    measurement: "テストデータセットでの評価"
```

### 4. 仕様の検証

```bash
# 仕様の妥当性をチェック
ai-dlc validate

# 特定のフェーズのみ検証
ai-dlc validate --phase define
```

### 5. 進捗の確認

```bash
# プロジェクト全体の進捗を表示
ai-dlc status

# 詳細レポートを生成
ai-dlc report --output report.html
```

## テンプレート例

### Defineフェーズ

```yaml
version: "1.0"
phase: define
created_at: "2026-01-15"
updated_at: "2026-01-15"

project:
  name: ""
  description: ""
  business_objective: ""
  stakeholders:
    - role: ""
      name: ""
      contact: ""

use_cases:
  - id: ""
    title: ""
    description: ""
    priority: "high|medium|low"
    actors: []

success_metrics:
  - name: ""
    type: "business|technical"
    target: ""
    measurement: ""

constraints:
  - type: "budget|timeline|regulatory|technical"
    description: ""
    impact: ""

risks:
  - description: ""
    probability: "high|medium|low"
    impact: "high|medium|low"
    mitigation: ""
```

## コマンドリファレンス

| コマンド | 説明 |
|---------|------|
| `ai-dlc init <project-name>` | 新規プロジェクトを初期化 |
| `ai-dlc create <phase>` | 指定フェーズの仕様を作成 |
| `ai-dlc validate [--phase <phase>]` | 仕様を検証 |
| `ai-dlc status` | プロジェクトの進捗状況を表示 |
| `ai-dlc report [--output <file>]` | レポートを生成 |
| `ai-dlc list` | すべての仕様をリスト表示 |
| `ai-dlc diff <phase>` | 仕様の変更差分を表示 |
| `ai-dlc export [--format json|yaml]` | 仕様をエクスポート |

## ✨ 高度な機能

### 対話的仕様作成

Claude Code を使って、質問に答えながら仕様を作成：

```
User: Define フェーズの仕様を対話的に作成したいです

Claude: それでは質問形式で進めます。

        Q1: プロジェクト名は何ですか？

User: 顧客離反予測モデル

Claude: Q2: ビジネス目標を具体的に教えてください...
```

[対話的作成ガイド](prompts/interactive-define.md)

### 既存プロジェクトからの仕様生成

既存のコードベースから自動的に仕様を生成：

```
User: このプロジェクトを解析して仕様を作成してください

Claude: [ai_dlc_analyze_project を実行]

        プロジェクトを解析しました：
        - README.md から Define 仕様を生成可能
        - train.py から Model Development 仕様を生成可能
        - Dockerfile から Deployment 仕様を生成可能

        どのフェーズから始めますか？
```

### Markdown テンプレート

LLM が理解しやすい Markdown 形式のテンプレートも提供：

- `templates/markdown/define.md`
- 説明とサンプルが充実
- Claude Code / Copilot で使いやすい

## ベストプラクティス

1. **段階的な詳細化**: 各フェーズで適切な粒度で仕様を記述
2. **バージョン管理**: 仕様ファイルをGitで管理し、変更履歴を追跡
3. **定期的なレビュー**: チーム全体で仕様をレビューし、認識を合わせる
4. **継続的な更新**: プロジェクトの進行に伴い、仕様を最新の状態に保つ
5. **トレーサビリティ**: フェーズ間の依存関係を明示的に記録
6. **AIアシスタントの活用**: Claude Code や Copilot を使って効率的に作成

## 📚 ドキュメント

- [Claude Code 統合ガイド](docs/claude-code-integration.md) - MCP Server の設定と使い方
- [GitHub Copilot 統合ガイド](docs/copilot-integration.md) - Copilot での仕様生成
- [対話的仕様作成ガイド](prompts/interactive-define.md) - 質問形式での作成方法
- [クイックスタートガイド](docs/quick-start-guide.md) - 初めての方向け

## 🎯 ユースケース例

### ケース1: 新規AIプロジェクトの立ち上げ

```
1. Claude Code で対話的にDefine仕様を作成
2. ステークホルダーにレビュー
3. Data Preparationフェーズに進む
4. 各フェーズで検証しながら進める
```

### ケース2: 既存MLプロジェクトのドキュメント化

```
1. ai_dlc_analyze_project でプロジェクト解析
2. 検出されたファイルから仕様を自動生成
3. Claude と対話しながら不足情報を補完
4. 仕様を継続的に更新
```

### ケース3: チームでの仕様レビュー

```
1. GitHub Copilot で仕様を作成
2. Pull Request で仕様をレビュー
3. GitHub Actions で仕様を自動検証
4. 承認後にマージ
```

## 貢献

プルリクエストを歓迎します。大きな変更の場合は、まずIssueを開いて変更内容を議論してください。

## ライセンス

MIT

## 参考資料

- [AWS Machine Learning Best Practices](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/machine-learning.html)
- [MLOps: Continuous delivery and automation pipelines in machine learning](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)
- [Specification-Driven Development](https://en.wikipedia.org/wiki/Specification-driven_development)
