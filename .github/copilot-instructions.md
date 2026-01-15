# GitHub Copilot Instructions for AI DLC Spec Kit

このプロジェクトは **AI Development Lifecycle (AI DLC) Spec Kit** を使用しています。
以下のガイドラインに従ってコードとドキュメントの生成を支援してください。

## プロジェクト概要

AI DLC Spec Kitは、AWSが提唱するAI Development Lifecycleに基づく仕様駆動開発フレームワークです。
AIプロジェクトを以下の5つのフェーズで管理します：

1. **Define（定義）** - ビジネス目標、ユースケース、成功指標の定義
2. **Data Preparation（データ準備）** - データ収集、クリーニング、特徴量エンジニアリング
3. **Model Development（モデル開発）** - モデル選択、トレーニング、評価
4. **Deployment（デプロイ）** - インフラ構築、API設計、本番環境へのデプロイ
5. **Monitor & Optimize（監視と最適化）** - パフォーマンス監視、ドリフト検出、再トレーニング

## 仕様ファイルの扱い

### 仕様ファイルの構造

```
specs/
├── define/specification.yaml
├── data-preparation/specification.yaml
├── model-development/specification.yaml
├── deployment/specification.yaml
└── monitor-optimize/specification.yaml
```

### 仕様を作成する際のガイドライン

1. **テンプレートの使用**
   - 新しい仕様を作成する際は、必ず `templates/` ディレクトリのテンプレートを使用する
   - YAMLフォーマットの場合: `templates/[phase].yaml`
   - Markdownフォーマットの場合: `templates/markdown/[phase].md`

2. **必須フィールドの確認**
   - `version`: 仕様のバージョン（例: "1.0"）
   - `phase`: フェーズ名
   - `created_at`: 作成日（YYYY-MM-DD形式）
   - `updated_at`: 更新日（YYYY-MM-DD形式）
   - `status`: ステータス（draft, in_progress, approved, active等）

3. **日本語での記述**
   - 仕様は日本語で記述することを推奨
   - 技術用語は英語でも可

4. **具体性**
   - 抽象的な表現ではなく、具体的な数値や基準を記載
   - 例: ❌ "高い精度" → ✅ "AUC 0.85以上"

## コード生成時のガイドライン

### Define フェーズの仕様を作成する場合

```yaml
# ユーザーが "Define phase の仕様を作成して" と言った場合
version: "1.0"
phase: define
created_at: "2026-01-15"  # 今日の日付
updated_at: "2026-01-15"
status: draft

project:
  name: "[プロジェクト名]"
  description: "[プロジェクト説明]"
  business_objective: "[ビジネス目標]"

use_cases:
  - id: "UC001"
    title: "[ユースケースタイトル]"
    description: "[詳細説明]"
    priority: "high"

success_metrics:
  business_metrics:
    - name: "[メトリクス名]"
      type: "business"
      target: "[目標値]"
      measurement_method: "[測定方法]"
```

### Data Preparation フェーズの仕様を作成する場合

```yaml
version: "1.0"
phase: data-preparation
created_at: "2026-01-15"
updated_at: "2026-01-15"

reference:
  define_spec: "specs/define/specification.yaml"

data_sources:
  - name: "[データソース名]"
    type: "database"  # database/api/file/stream
    description: "[説明]"

data_quality:
  requirements:
    - dimension: "completeness"
      threshold: 0.95

feature_engineering:
  features:
    - name: "[特徴量名]"
      type: "numerical"
      description: "[説明]"
```

### Model Development フェーズの仕様を作成する場合

```yaml
version: "1.0"
phase: model-development
created_at: "2026-01-15"
updated_at: "2026-01-15"

reference:
  define_spec: "specs/define/specification.yaml"
  data_preparation_spec: "specs/data-preparation/specification.yaml"

problem_type: "classification"  # classification/regression/clustering

model_candidates:
  - algorithm: "xgboost"
    rationale: "[選択理由]"

evaluation_metrics:
  - name: "auc_roc"
    target: 0.85
```

## 既存プロジェクトから仕様を生成する場合

### README.md から Define 仕様を生成

README.mdの内容を読み取り、以下を抽出します：
- プロジェクト名（# 見出し）
- 説明（## Description セクション）
- 目標（## Goals, ## Objectives セクション）
- 成功指標（## Metrics, ## KPIs セクション）

### データファイルから Data Preparation 仕様を生成

以下のファイルからデータ構造を抽出：
- `*.csv`: CSVのカラム名とデータ型
- `schema.sql`: データベーススキーマ
- `data/README.md`: データの説明

### モデルコードから Model Development 仕様を生成

以下のファイルからモデル情報を抽出：
- `train.py`, `model.py`: 使用アルゴリズム
- `config.yaml`, `params.json`: ハイパーパラメータ
- `requirements.txt`: 使用ライブラリ

### インフラコードから Deployment 仕様を生成

以下のファイルからデプロイ情報を抽出：
- `Dockerfile`: ベースイメージ、依存関係
- `kubernetes/*.yaml`: デプロイ設定
- `terraform/*.tf`: インフラ構成

## ベストプラクティス

### 1. フェーズ間の一貫性

各フェーズの仕様は相互参照を使用：

```yaml
reference:
  define_spec: "specs/define/specification.yaml"
  data_preparation_spec: "specs/data-preparation/specification.yaml"
```

### 2. バージョン管理

仕様の変更時は `updated_at` を更新し、重要な変更は `version` を更新：

```yaml
version: "1.1"  # メジャーな変更
updated_at: "2026-01-20"
```

### 3. 検証

仕様を作成したら、検証を実行することを推奨：

```bash
# CLIの場合
ai-dlc validate

# MCPツールの場合
ai_dlc_validate_spec
```

### 4. ドキュメント化

各仕様に十分なコメントと説明を含める：

```yaml
# ❌ 悪い例
threshold: 0.85

# ✅ 良い例
# 予測精度（AUC-ROC）の最低基準
# この値を下回る場合は再トレーニングが必要
threshold: 0.85
```

## よくあるパターン

### パターン1: 新規プロジェクトの開始

```
1. プロジェクト初期化
2. Define 仕様の作成
3. ステークホルダーレビュー
4. Data Preparation 仕様の作成
5. 以降のフェーズへ順次進行
```

### パターン2: 既存プロジェクトのドキュメント化

```
1. プロジェクト解析（ai_dlc_analyze_project）
2. 推奨事項に基づき各フェーズの仕様を作成
3. 既存コードから情報を抽出（ai_dlc_generate_from_code）
4. 仕様を完成させる
```

### パターン3: 仕様の更新

```
1. 既存仕様を読み込み
2. 変更箇所を特定
3. updated_at を更新
4. 変更履歴をメモに追記
5. 検証を実行
```

## エラーハンドリング

### 一般的なエラーと対処法

1. **"Not in an AI DLC project directory"**
   - 解決策: `ai-dlc init [project-name]` でプロジェクトを初期化

2. **"Invalid phase"**
   - 解決策: 正しいフェーズ名を使用（define, data-preparation, model-development, deployment, monitor-optimize）

3. **"Validation failed"**
   - 解決策: エラーメッセージを確認し、必須フィールドを埋める

## 対話的な仕様作成

ユーザーが対話的に仕様を作成したい場合、以下の順序で質問してください：

### Define フェーズの質問順序

1. **プロジェクト基本情報**
   - プロジェクト名は何ですか？
   - プロジェクトの説明を教えてください
   - ビジネス目標は何ですか？

2. **ユースケース**
   - 主なユースケースは何ですか？
   - 誰がこの機能を使いますか？
   - どんな成果を期待していますか？

3. **成功指標**
   - どの指標で成功を測定しますか？
   - 目標値はいくつですか？
   - 現在の値（ベースライン）はいくつですか？

4. **制約とリスク**
   - 予算の制約はありますか？
   - スケジュールの制約はありますか？
   - 主なリスクは何ですか？

### Data Preparation フェーズの質問順序

1. **データソース**
   - どんなデータソースがありますか？
   - データはどこに保存されていますか？
   - データの量はどのくらいですか？

2. **データ品質**
   - データの品質はどうですか？
   - 欠損値はありますか？
   - どんなクリーニングが必要ですか？

3. **特徴量**
   - どんな特徴量を作成しますか？
   - 既存の特徴量はありますか？
   - ドメイン知識に基づく特徴量はありますか？

## 注意事項

1. **セキュリティ**
   - 仕様ファイルに機密情報（パスワード、APIキー等）を含めない
   - 個人情報は匿名化する

2. **一貫性**
   - フィールド名は統一する（snake_case推奨）
   - 日付フォーマットは YYYY-MM-DD に統一

3. **完全性**
   - 必須フィールドは必ず埋める
   - 不明な場合は "TBD" と記載し、後で更新

4. **トレーサビリティ**
   - 変更履歴をメモに記録
   - 重要な意思決定の根拠を記載

---

このガイドラインに従って、AI DLC Spec Kitを活用した開発を支援してください。
