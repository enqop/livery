# LikeButton

Says "I like this", with a small celebration.

**Use** for one thing on a page that someone can like, keep or star.

**Avoid** it for settings and for anything with consequences: use `Switch` or `Button`.

```tsx
import { LikeButton } from "@/components/ui/like-button";
```

| Prop | Type | |
| --- | --- | --- |
| `label` | `string` | **Required.** What is liked: "Like this lesson". |
| `pressed` | `boolean` |  |
| `defaultPressed` | `boolean` | Default: `false`. |
| `onPressedChange` | `(pressed: boolean) => void` |  |
| `icon` | `React.ReactNode` | Any other icon that can be filled. Default: `a heart`. |
| `disabled` | `boolean` |  |
| `className` | `string` |  |

## Examples

### Basic

```tsx
<LikeButton label="Like this lesson" />
```

### Icons

Any icon that looks right when it is filled.

```tsx
<div className="flex gap-3">
  <LikeButton label="Star this project" icon={<Star />} className="data-pressed:text-warning" />
  <LikeButton label="Keep this page" icon={<Bookmark />} className="data-pressed:text-signal" />
</div>
```
