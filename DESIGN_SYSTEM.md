# Research Slideshow デザインシステム

## Tailwind CSS設定

このプロジェクトはTailwind CSSを使用しています。

## カラーパレット

プロジェクト全体で使用する色定義（`tailwind.config.js`で拡張）:

```javascript
colors: {
  'background': '#f8f8f8',    // 明るいグレーの背景色
  'foreground': '#181818',    // ほぼ黒のテキスト色
  'primary': '#33b3dd',       // 明るい青（メインアクセント）
  'secondary': '#8fe4f4',     // 薄い水色（サブアクセント）
  'darkgray': '#303030',      // 濃いグレー
  'gray': '#808080',          // 中間のグレー
  'lightgray': '#e0e0e0',     // 薄いグレー
  'white': '#ffffff',         // 白
}
```

### Tailwindクラスでの使用方法
- 背景色: `bg-background`, `bg-white`, `bg-primary` など
- テキスト色: `text-foreground`, `text-darkgray`, `text-primary` など
- ボーダー色: `border-lightgray`, `border-primary` など
- グラデーション: `bg-gradient-to-r from-primary to-secondary`

## カラー使用ガイドライン

### 背景
- **メイン背景**: `bg-background` - アプリケーション全体の背景
- **カード/モーダル背景**: `bg-white` - コンテンツカードやモーダルの背景

### テキスト
- **メインテキスト**: `text-foreground` - 本文、タイトル
- **サブテキスト**: `text-darkgray` - 著者名、サブタイトル
- **説明文**: `text-gray` - アブストラクト、説明文
- **白抜きテキスト**: `text-white` - ボタン上のテキスト

### アクセントカラー
- **プライマリアクション**: `bg-primary` / `text-primary` - メインボタン、リンク、重要な要素
- **セカンダリアクション**: `bg-secondary` / `text-secondary` - サブボタン、ホバー状態
- **グラデーション**: `bg-gradient-to-r from-primary to-secondary`

### ボーダー・区切り線
- **軽いボーダー**: `border-lightgray` - カードの境界線、区切り線
- **ホバー時のボーダー**: `border-primary` - インタラクティブ要素のホバー状態

## コンポーネント別Tailwindクラス適用

### スライドショー（Slideshow.tsx）
- **背景**: `bg-background`
- **タイトル**: `bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent`
- **著者名**: `text-darkgray`
- **ジャーナル名/年**: `text-primary`
- **アブストラクト**: `text-gray`
- **タグ**: 
  - 通常: `bg-secondary text-darkgray border-primary`
  - ホバー時: `hover:bg-primary hover:text-white`
- **ナビゲーションボタン**:
  - 通常: `bg-white text-primary border-lightgray`
  - ホバー時: `hover:bg-primary hover:text-white hover:border-primary`

### ローダー（Loader.tsx）
- **背景**: `bg-background`
- **ローダー外枠**: `bg-white border-lightgray`
- **ローダー中心**: `bg-gradient-to-br from-primary to-secondary`
- **テキスト**: `text-darkgray`

### エラー画面（App.tsx）
- **背景**: `bg-background`
- **エラーテキスト**: `text-red-500`
- **説明テキスト**: `text-gray`
- **リトライボタン**: `bg-gradient-to-r from-primary to-secondary text-white`

## 影（Shadow）の定義

Tailwindクラス:
- **軽い影**: `shadow-[0_4px_12px_rgba(0,0,0,0.1)]`
- **中程度の影**: `shadow-[0_10px_30px_rgba(51,179,221,0.3)]`
- **強い影（ホバー時）**: `hover:shadow-[0_15px_40px_rgba(51,179,221,0.5)]`
- **カード用の影**: `shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]`

## トランジション

すべてのインタラクティブ要素に統一されたトランジション:
- Tailwindクラス: `transition-all duration-300`

## レスポンシブデザイン

Tailwindのレスポンシブプレフィックス:
- モバイル: デフォルト（プレフィックスなし）
- タブレット: `md:` (768px以上)
- デスクトップ: `lg:` (1024px以上)

例:
```html
<div className="text-base md:text-lg lg:text-xl">
  レスポンシブなテキストサイズ
</div>
```