# プレースホルダー画像の追加方法

## 方法 1: Unsplash などの無料画像サービスを使用

記事の frontmatter で以下のように指定：

```
coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop'
```

## 方法 2: ローカル画像ファイルの追加

1. `public/images/` ディレクトリに画像を配置
2. frontmatter で `/images/filename.jpg` として指定

## 方法 3: 動的な画像生成

OGP 画像などを動的に生成する機能を実装
