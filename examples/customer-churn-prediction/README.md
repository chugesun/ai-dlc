# 顧客離反予測モデル - サンプルプロジェクト

このディレクトリには、AI DLC Spec Kitを使用した実際のプロジェクト例として、顧客離反予測モデルの仕様が含まれています。

## プロジェクト概要

**目的**: 機械学習を用いて顧客の離反リスクを予測し、事前にリテンション施策を実施することで顧客維持率を向上させる。

**ビジネス目標**: 顧客維持率を15%向上させ、年間の顧客離反による損失を30%削減する。

## フェーズ別仕様

### 1. Define（定義）フェーズ
- **ファイル**: `define-specification.yaml`
- **内容**: ビジネス目標、ユースケース、成功指標、リスク評価
- **ステータス**: 承認済み

### 2. Data Preparation（データ準備）フェーズ
- **ファイル**: `data-preparation-specification.yaml`
- **内容**: データソース定義、クリーニング戦略、特徴量エンジニアリング計画
- **ステータス**: 進行中

### 3. Model Development（モデル開発）フェーズ
- **ファイル**: `model-development-specification.yaml`
- **内容**: モデル選択、トレーニング戦略、評価メトリクス
- **ステータス**: 未開始

### 4. Deployment（デプロイ）フェーズ
- **ファイル**: `deployment-specification.yaml`
- **内容**: デプロイ戦略、インフラ設計、API仕様
- **ステータス**: 未開始

### 5. Monitor & Optimize（監視と最適化）フェーズ
- **ファイル**: `monitor-optimize-specification.yaml`
- **内容**: モニタリング戦略、ドリフト検出、再トレーニング計画
- **ステータス**: 未開始

## プロジェクトタイムライン

- **2026年1月**: Define & Data Preparation
- **2026年2月**: Model Development
- **2026年3月**: Deployment (Staging)
- **2026年4月**: Production Deployment & Monitoring

## チーム構成

- **ビジネスオーナー**: 山田太郎（カスタマーサクセス部門長）
- **データサイエンティスト**: 佐藤花子
- **MLエンジニア**: 鈴木一郎
- **データエンジニア**: 田中美咲

## 使用技術

- **データ処理**: Python, Pandas, Apache Spark
- **モデル開発**: scikit-learn, XGBoost, LightGBM
- **実験管理**: MLflow
- **デプロイ**: AWS SageMaker
- **監視**: Amazon CloudWatch, Evidently

## 学習ポイント

このサンプルプロジェクトから学べること:

1. **包括的な仕様定義**: 各フェーズでどのような情報を記録すべきか
2. **フェーズ間の連携**: 前フェーズの成果物を次フェーズでどう活用するか
3. **リスク管理**: プロジェクト全体を通じたリスクの特定と対策
4. **メトリクス駆動**: ビジネスメトリクスと技術メトリクスの両方を追跡
5. **継続的改善**: Monitor & Optimizeフェーズでの改善サイクル

## 参考資料

- [AWS SageMaker ドキュメント](https://docs.aws.amazon.com/sagemaker/)
- [顧客離反予測のベストプラクティス](https://aws.amazon.com/blogs/machine-learning/)
- [AI DLC Spec Kit 公式ドキュメント](../../README.md)
