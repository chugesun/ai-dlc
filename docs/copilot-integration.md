# GitHub Copilot 統合ガイド

AI DLC Spec Kit を GitHub Copilot で使用するためのガイドです。

## 📋 目次

1. [概要](#概要)
2. [セットアップ](#セットアップ)
3. [基本的な使い方](#基本的な使い方)
4. [コンテキストの活用](#コンテキストの活用)
5. [よく使うプロンプト集](#よく使うプロンプト集)

---

## 概要

GitHub Copilot は `.github/copilot-instructions.md` を読み込んで、プロジェクト固有のコンテキストを理解します。AI DLC Spec Kit はこの機能を活用して、仕様作成を支援します。

### できること

- ✅ テンプレートに基づいた仕様の生成
- ✅ 既存コードからの情報抽出
- ✅ 仕様ファイルの自動補完
- ✅ ベストプラクティスの提案

---

## セットアップ

### 前提条件

- GitHub Copilot のサブスクリプション
- VS Code または GitHub Copilot 対応エディタ

### 1. リポジトリのクローン

```bash
git clone <your-ai-dlc-repo>
cd ai-dlc
```

### 2. Copilot Instructions の確認

`.github/copilot-instructions.md` が存在することを確認します。
このファイルに AI DLC Spec Kit のガイドラインが記載されています。

### 3. ワークスペースで開く

VS Code でプロジェクトを開きます。

```bash
code .
```

### 4. Copilot が有効化されていることを確認

VS Code の右下に Copilot のアイコンが表示されていれば OK です。

---

## 基本的な使い方

### 新規仕様ファイルの作成

#### 方法1: ファイル作成 + プロンプト

1. 新しいファイルを作成: `specs/define/specification.yaml`
2. ファイルの先頭にコメントでプロンプトを記述

```yaml
# AI DLC Define フェーズの仕様を作成してください
# プロジェクト名: 顧客離反予測モデル
# ビジネス目標: 顧客維持率を85%から95%に向上

```

3. Enter を押すと、Copilot が続きを提案

```yaml
version: "1.0"
phase: define
created_at: "2026-01-15"
updated_at: "2026-01-15"
status: draft

project:
  name: "顧客離反予測モデル"
  description: "機械学習を用いて顧客の離反リスクを予測"
  business_objective: "顧客維持率を85%から95%に向上"
  # ... 続きの提案
```

#### 方法2: GitHub Copilot Chat を使用

VS Code で `Ctrl+I` (または `Cmd+I`) を押して、Chat を開きます。

```
@workspace specs/define/specification.yaml を作成してください。

プロジェクト名: 顧客離反予測モデル
ビジネス目標: 顧客維持率を15%向上
```

Copilot が仕様ファイルを生成します。

---

## コンテキストの活用

GitHub Copilot は以下のファイルをコンテキストとして参照します：

### 1. テンプレートファイル

`templates/` ディレクトリのテンプレートを参照させる：

```
@workspace templates/define.yaml を参考に、
顧客離反予測プロジェクトの Define 仕様を作成してください
```

### 2. サンプルプロジェクト

`examples/` ディレクトリのサンプルを参照：

```
@workspace examples/customer-churn-prediction/define-specification.yaml
と同じ形式で、私のプロジェクトの仕様を作成してください。

私のプロジェクト:
- プロジェクト名: 需要予測システム
- 業界: 小売
- 目標: 在庫削減30%
```

### 3. 既存のプロジェクトファイル

README.md や他のドキュメントから情報を抽出：

```
@workspace README.md の内容を元に、
Define フェーズの仕様を生成してください
```

---

## よく使うプロンプト集

### Define フェーズ

#### 新規作成

```
@workspace Define フェーズの仕様を作成してください。

プロジェクト情報:
- 名前: [プロジェクト名]
- 説明: [概要]
- ビジネス目標: [目標]
- ドメイン: [業界]

テンプレートは templates/define.yaml を参考にしてください。
```

#### 既存 README から生成

```
@workspace README.md を読んで、
Define フェーズの仕様（specs/define/specification.yaml）を生成してください。

以下の情報を抽出してください:
- プロジェクト名と説明
- ビジネス目標
- 想定されるユースケース
```

#### サンプルから学習

```
@workspace examples/customer-churn-prediction/define-specification.yaml
を参考に、同じ構造で私のプロジェクトの仕様を作成してください。

私のプロジェクトは:
[プロジェクトの説明]
```

---

### Data Preparation フェーズ

#### CSV ファイルから生成

```
@workspace data/customers.csv のスキーマを読み取って、
Data Preparation フェーズの仕様を作成してください。

特に以下を含めてください:
- データソースの定義
- 各カラムの説明
- データ品質要件
```

#### データベーススキーマから生成

```
@workspace schema.sql を読んで、
Data Preparation の仕様を生成してください。

各テーブルをデータソースとして定義し、
カラムを特徴量候補としてリストアップしてください。
```

---

### Model Development フェーズ

#### 訓練スクリプトから生成

```
@workspace src/train.py と config/params.yaml を読んで、
Model Development フェーズの仕様を生成してください。

以下を抽出してください:
- 使用しているアルゴリズム
- ハイパーパラメータ
- 評価指標
- クロスバリデーション設定
```

#### requirements.txt から依存関係を抽出

```
@workspace requirements.txt を見て、
Model Development の仕様に使用ライブラリのセクションを追加してください。

バージョンも含めて記載してください。
```

---

### Deployment フェーズ

#### Dockerfile から生成

```
@workspace Dockerfile と docker-compose.yml を読んで、
Deployment フェーズの仕様を生成してください。

以下を含めてください:
- コンテナ構成
- 環境変数
- ポート設定
- ボリュームマウント
```

#### Kubernetes マニフェストから生成

```
@workspace kubernetes/ ディレクトリのマニフェストを読んで、
Deployment の仕様を生成してください。

以下を抽出してください:
- レプリカ数
- リソース要求/制限
- Service の設定
- Ingress の設定
```

---

## 高度な使い方

### 複数ファイルから情報を統合

```
@workspace 以下のファイルから情報を抽出して、
包括的な Define フェーズの仕様を作成してください:

- README.md: プロジェクト概要
- docs/requirements.md: 要件定義
- docs/architecture.md: システム構成
- CHANGELOG.md: 開発履歴

templates/define.yaml の形式に従ってください。
```

### 不完全な仕様の補完

```
@workspace specs/define/specification.yaml を確認して、
空欄になっている部分を提案してください。

プロジェクトの他のファイル（README.md, docs/等）から
推測できる情報を使ってください。
```

### 既存仕様の更新

```
@workspace specs/define/specification.yaml の
success_metrics セクションを更新してください。

新しい目標:
- 予測精度（AUC）を0.85から0.90に向上
- レイテンシを100msから50msに短縮
```

### フェーズ間の整合性チェック

```
@workspace specs/define/specification.yaml と
specs/model-development/specification.yaml を比較して、
整合性がとれているか確認してください。

特に以下をチェック:
- Define で定義した成功指標が Model Development で評価されているか
- ビジネス目標とモデル評価指標が一致しているか
```

---

## ベストプラクティス

### 1. 明確なプロンプトを使う

❌ 悪い例:
```
仕様を作って
```

✅ 良い例:
```
@workspace templates/define.yaml を参考に、
顧客離反予測プロジェクトの Define フェーズの仕様を
specs/define/specification.yaml に作成してください。

プロジェクト情報:
- 名前: 顧客離反予測モデル
- ビジネス目標: 顧客維持率15%向上
- ドメイン: SaaS
```

### 2. コンテキストファイルを明示する

```
@workspace templates/define.yaml と
examples/customer-churn-prediction/define-specification.yaml
を参考に...
```

### 3. 段階的に作成する

一度にすべてを生成するのではなく、セクションごとに作成：

```
# ステップ1
まず project セクションだけ作成してください

# ステップ2
次に use_cases セクションを追加してください

# ステップ3
最後に success_metrics セクションを追加してください
```

### 4. レビューと修正

Copilot が生成したコードは必ずレビューして、修正が必要な箇所を手動で調整します。

---

## トラブルシューティング

### Copilot が Instructions を読んでいない

**症状**: Copilot が AI DLC のフォーマットを認識しない

**解決策**:
1. `.github/copilot-instructions.md` が存在することを確認
2. ワークスペースのルートディレクトリで作業しているか確認
3. `@workspace` を使ってコンテキストを明示的に指定

### 生成された仕様が不完全

**症状**: 必須フィールドが欠けている

**解決策**:
1. テンプレートファイルを明示的に参照する
2. サンプルプロジェクトを参考にするよう指示する
3. 不足している情報を追加でプロンプトで提供する

```
@workspace 先ほど生成した仕様に、
以下の情報を追加してください:

stakeholders:
  - Business Owner: 山田太郎
  - Data Scientist: 佐藤花子
```

### フォーマットが崩れる

**症状**: YAML の構造が不正

**解決策**:
1. 生成後に YAML バリデーターでチェック
2. テンプレートを厳密に参照するよう指示

```
@workspace templates/define.yaml の構造を
厳密に維持しながら、内容を埋めてください。

インデントやフィールド名は変更しないでください。
```

---

## VS Code 拡張機能との連携

### YAML 拡張機能

YAML ファイルを快適に編集するために、以下の拡張機能を推奨：

- **YAML** by Red Hat: YAML の構文ハイライトと検証
- **YAML Embedded Languages** by Henrik Høegh: YAML 内のコードブロック対応

### Git 連携

仕様の変更を追跡するために：

```bash
# 仕様の変更を確認
git diff specs/

# 変更をコミット
git add specs/
git commit -m "Update Define phase specification"
```

---

## CI/CD への統合

### GitHub Actions で仕様を検証

`.github/workflows/validate-specs.yml`:

```yaml
name: Validate AI DLC Specs

on:
  push:
    paths:
      - 'specs/**'
  pull_request:
    paths:
      - 'specs/**'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: |
          cd cli
          npm install

      - name: Validate specifications
        run: |
          npx ai-dlc validate

      - name: Comment on PR
        if: failure()
        uses: actions/github-script@v6
        with:
          script: |
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: '❌ 仕様の検証に失敗しました。詳細はログを確認してください。'
            })
```

---

## さらに詳しく

- [Claude Code 統合ガイド](./claude-code-integration.md)
- [対話的仕様作成ガイド](../prompts/interactive-define.md)
- [Copilot Instructions リファレンス](../.github/copilot-instructions.md)

---

**質問やフィードバックは Issues でお願いします！**
