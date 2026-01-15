# AI DLC Spec Kit - クイックスタートガイド

このガイドでは、AI DLC Spec Kitを使って最初のAI/MLプロジェクトを始める手順を説明します。

## 前提条件

- Node.js 14以上がインストールされていること
- GitとGitHubの基本的な知識

## ステップ1: AI DLC Spec Kitのセットアップ

### インストール

```bash
# リポジトリをクローン
git clone https://github.com/yourusername/ai-dlc-spec-kit.git
cd ai-dlc-spec-kit

# 依存関係をインストール
npm install

# CLIをグローバルにインストール（オプション）
npm link
```

インストールが成功したか確認:

```bash
ai-dlc --version
# 出力: 1.0.0
```

## ステップ2: 新規プロジェクトの作成

```bash
# 新しいプロジェクトを初期化
ai-dlc init my-ml-project

# 出力例:
# ✔ Project my-ml-project initialized successfully!
#
# Next steps:
#   cd my-ml-project
#   ai-dlc create define

# プロジェクトディレクトリに移動
cd my-ml-project
```

これにより、以下の構造のプロジェクトが作成されます:

```
my-ml-project/
├── ai-dlc-project.json    # プロジェクトメタデータ
├── README.md               # プロジェクトREADME
├── specs/                  # 仕様ファイル格納ディレクトリ
│   ├── define/
│   ├── data-preparation/
│   ├── model-development/
│   ├── deployment/
│   └── monitor-optimize/
├── templates/              # フェーズテンプレート
└── schemas/                # バリデーションスキーマ
```

## ステップ3: Defineフェーズの仕様を作成

```bash
# Defineフェーズの仕様を作成
ai-dlc create define

# 出力例:
# ✔ define specification created successfully!
#
# Specification file: /path/to/my-ml-project/specs/define/specification.yaml
# Edit the file to add your project details.
```

## ステップ4: 仕様を編集

エディタで `specs/define/specification.yaml` を開き、プロジェクトの情報を記入します。

### 最低限記入すべき項目:

1. **プロジェクト情報**
   ```yaml
   project:
     name: "あなたのプロジェクト名"
     description: "プロジェクトの説明"
     business_objective: "達成したいビジネス目標"
   ```

2. **ユースケース**
   ```yaml
   use_cases:
     - id: "UC001"
       title: "主要なユースケース"
       description: "何を実現したいか"
       priority: "high"
   ```

3. **成功指標**
   ```yaml
   success_metrics:
     business_metrics:
       - name: "指標名"
         target: "目標値"
         measurement_method: "測定方法"
   ```

💡 **ヒント**: 最初から完璧を目指さず、わかる範囲で記入して始めましょう。後から更新できます。

## ステップ5: 仕様を検証

```bash
# 仕様の妥当性をチェック
ai-dlc validate

# 出力例:
# Validation Results:
#
# ┌─────────┬─────────┬────────┐
# │ Phase   │ Status  │ Errors │
# ├─────────┼─────────┼────────┤
# │ define  │ ✓ Valid │        │
# └─────────┴─────────┴────────┘
#
# ✓ All specifications are valid!
```

エラーがある場合は、メッセージに従って仕様を修正してください。

## ステップ6: プロジェクトステータスの確認

```bash
# 現在のプロジェクト状況を確認
ai-dlc status

# 出力例:
# my-ml-project
# My machine learning project
# Created: 1/15/2026
#
# ┌───────────────────┬─────────────┬──────┐
# │ Phase             │ Status      │ Spec │
# ├───────────────────┼─────────────┼──────┤
# │ define            │ in progress │ ✓    │
# │ data-preparation  │ not started │ ✗    │
# │ model-development │ not started │ ✗    │
# │ deployment        │ not started │ ✗    │
# │ monitor-optimize  │ not started │ ✗    │
# └───────────────────┴─────────────┴──────┘
```

## ステップ7: 次のフェーズへ進む

Defineフェーズが完了したら、次のフェーズ（Data Preparation）に進みます。

```bash
# Data Preparationフェーズの仕様を作成
ai-dlc create data-preparation

# 仕様を編集
# specs/data-preparation/specification.yaml を編集

# 検証
ai-dlc validate --phase data-preparation
```

## よくあるコマンド

### すべての仕様をリスト表示
```bash
ai-dlc list
```

### 特定のフェーズのみ検証
```bash
ai-dlc validate --phase define
```

### ヘルプを表示
```bash
ai-dlc --help
ai-dlc create --help
```

## ベストプラクティス

### 1. バージョン管理
仕様ファイルは必ずGitで管理しましょう:

```bash
git init
git add .
git commit -m "Initial AI DLC project setup"
```

### 2. 定期的な更新
プロジェクトの進行に合わせて仕様を更新:

```yaml
updated_at: "2026-02-01"  # 日付を更新
status: "in_review"        # ステータスを更新
```

### 3. チームでのレビュー
仕様をチームメンバーにレビューしてもらい、承認を記録:

```yaml
approvals:
  - role: "Data Scientist"
    name: "山田太郎"
    date: "2026-01-20"
    status: "approved"
```

### 4. 段階的な詳細化
最初は高レベルの情報から始め、プロジェクトの進行とともに詳細を追加していきましょう。

## サンプルプロジェクトで学ぶ

実際の記入例を見たい場合は、サンプルプロジェクトを参照してください:

```bash
# サンプルプロジェクトのDefine仕様を確認
cat examples/customer-churn-prediction/define-specification.yaml
```

このサンプルには、「顧客離反予測モデル」の完全な仕様例が含まれています。

## トラブルシューティング

### Q: バリデーションエラーが出る
A: エラーメッセージを確認し、必須項目が記入されているか、データ形式が正しいかチェックしてください。

### Q: テンプレートが見つからない
A: `ai-dlc init` で作成したプロジェクトディレクトリ内で `ai-dlc create` を実行してください。

### Q: CLIコマンドが見つからない
A: `npm link` を実行するか、`npx ai-dlc` でコマンドを実行してください。

## 次のステップ

- [README.md](../README.md) - 全体的な概要とコマンドリファレンス
- [サンプルプロジェクト](../examples/customer-churn-prediction/) - 実践的な例
- [テンプレートリファレンス](./template-reference.md) - 各フィールドの詳細説明

## サポート

質問やフィードバックがある場合:
- GitHub Issues: https://github.com/yourusername/ai-dlc-spec-kit/issues
- ドキュメント: https://github.com/yourusername/ai-dlc-spec-kit/docs

Happy AI/ML Development! 🚀
