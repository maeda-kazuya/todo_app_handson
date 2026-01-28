# Issue #4 実装記録

## 目的

現在日本語のみに対応しているアプリケーションに国際化（i18n）機能を導入し、日本語と英語の2言語をサポートすることで、英語圏のユーザーにもアプリを利用可能にする。

## 達成したこと

- react-i18next、i18next、i18next-browser-languagedetectorの3パッケージを導入し、i18n設定を構築
- 日本語（ja）と英語（en）の翻訳ファイルを機能別のネスト構造（common, todoList, editPage, editor, dialog）で作成
- 5つの対象コンポーネント（EditPageView.tsx、MarkdownEditor.tsx、TodoListView.tsx、ConfirmDialogContainer.tsx、EditPageContainer.tsx）の約30箇所のハードコードテキストを翻訳キーに置き換え
- ヘッダー右上にJA/ENトグル形式の言語切り替えUIを追加
- 言語設定をlocalStorageに永続化し、次回訪問時に自動復元される仕組みを実装
- 日付表示をブラウザ標準のIntl APIを使用して言語に応じたフォーマット（ja-JP/en-US）に対応
- TypeScript型定義ファイル（i18next.d.ts）を追加し、翻訳キーの型補完を有効化
- ConfirmDialogContainerのデフォルトラベル（確認/キャンセル）を国際化対応

## アプローチ

react-i18nextを採用し、i18next-browser-languagedetectorで言語検出（localStorage優先、次にブラウザ設定）を行う構成とした。翻訳ファイルは機能別にネストした構造で管理し、既存のUIレイアウト・デザインを維持しながら各コンポーネントにuseTranslation hookを導入してテキストを翻訳キーから取得するように変更した。言語切り替えUIはシンプルなトグル形式でヘッダーに配置し、日付表示は追加ライブラリを使わずブラウザ標準のIntl APIで対応した。

## 重要な判断と理由

### i18nライブラリの選択

**決定**: react-i18nextを採用

**理由**: 業界標準として最も広く使われており、豊富なドキュメント、TypeScriptサポート、プラグインエコシステムが充実している。ReactのhooksベースAPIとの統合がスムーズでモダンな開発に適している。

### 言語検出の方法

**決定**: i18next-browser-languagedetectorを使用し、検出順序を['localStorage', 'navigator']に設定

**理由**: ユーザーが一度言語を切り替えるとlocalStorageに保存され次回訪問時に優先される。初回訪問時はブラウザの言語設定を参照することで、ユーザー体験の向上と設定の永続化を両立。

### 翻訳ファイルの構造

**決定**: 機能別のネスト構造（common, todoList, editPage, editor, dialog）を採用

**理由**: 翻訳の管理が容易になり、翻訳者が文脈を理解しやすく、開発者も該当キーを見つけやすい。

### デフォルト言語（fallbackLng）

**決定**: 日本語（ja）をデフォルトに設定

**理由**: 既存アプリが日本語でハードコードされていたため、翻訳キーが見つからない場合や非対応言語からのアクセス時に日本語が表示されるようにした。

### 言語切り替えUIのデザイン

**決定**: JA/ENトグルボタン形式を採用

**理由**: サポート言語が2言語のみであるため、シンプルなトグル形式で現在の状態が一目でわかり、クリック一つで切り替えられる直感的なUIを実現。

### 日付表示の言語対応方法

**決定**: ブラウザ標準のIntl.DateTimeFormat / toLocaleStringを使用

**理由**: 追加ライブラリを導入せず、i18n.languageの値に基づいてja-JP/en-USのlocaleを動的に切り替えることで、日本語では「2024年1月15日」、英語では「January 15, 2024」のような自然な形式で表示。

## 注意点

- 新しい依存関係として i18next、react-i18next、i18next-browser-languagedetector の3パッケージが追加されている
- 言語設定は localStorage の「i18nextLng」キーに保存され、次回訪問時に自動復元される
- デフォルト言語は日本語（ja）に設定されており、対応外の言語からアクセスした場合は日本語にフォールバックする
- 未完了タスク数の英語表示は「X incomplete tasks」で統一しており、単数形（1 task）との厳密な使い分けは未対応。必要に応じてi18nextのplural機能で対応可能
- 言語数が3言語以上に増える場合は、JA/ENトグルからドロップダウンへの変更を検討すべき
- TypeScript型定義ファイル（i18next.d.ts）により、存在しない翻訳キーを使用した場合に型エラーが発生するため、タイポや参照ミスを防止できる
