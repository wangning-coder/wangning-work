# 子智能体角色动效资源

组件接收运行时分组标识、Agent 标识、状态和展开状态。头像外观、2D/3D、表情和 Hover 都由组件处理。

## 1. 输入

| 字段 | 说明 |
| --- | --- |
| `groupKey` | 当前头像分组标识，例如本轮执行 ID |
| `identity` | 稳定的 Agent 标识，用于保持头像不变 |
| `state` | `queued / working / retrying / done / failed` |
| `expanded` | `false` 使用 2D，`true` 使用 3D |

```html
<tianxi-avatar
  group-key="runtime-group-id"
  avatar-key="agent-runtime-id"
  state="working"
  expanded
></tianxi-avatar>
```

```js
const avatar = document.querySelector('tianxi-avatar');

avatar.setGroup('runtime-group-id');
avatar.setIdentity('agent-runtime-id');
avatar.setState('working');
avatar.setExpanded(true);
```

研发不需要传颜色、头型、视图、等待样式或表情名。

## 2. 自动头像匹配

组件内部提供：

```text
22 种纯色头型
×
8 组纯色主色
=
176 种稳定头像组合
```

同一 `groupKey` 内，新的 `identity` 第一次出现时，组件会从洗牌后的造型池自动随机分配头像：

1. 前 8 个头像优先保证头型和配色都不重复。
2. 第 9–22 个头像继续保证头型不重复，8 种配色循环均衡使用。
3. 前 176 个头像的“头型 + 配色”组合不重复。
4. 超过 176 个后开始复用，但同一标识仍保持固定头像。

如果每轮执行需要重新随机且复用了相同分组和标识，可在新一轮开始时调用：

```js
import { resetAvatarAssignments } from './src/tianxi-avatar.js';
resetAvatarAssignments('runtime-group-id');
```

```js
avatar.setGroup('runtime-group-id');
avatar.setIdentity('agent-runtime-id');
console.log(avatar.resolvedAppearance);
```

## 3. 收起与展开

| 场景 | 自动配置 | 自动动效 |
| --- | --- | --- |
| `expanded = false` | 2D | `waiting-wave` |
| `expanded = true` | 3D | `waiting-wrap` |

```js
avatar.setExpanded(false);
avatar.setExpanded(true);
```

## 4. 状态映射

共 5 个通用状态：

```ts
type AvatarState = 'queued' | 'working' | 'retrying' | 'done' | 'failed';
```

| 状态 | 收起 2D | 展开 3D |
| --- | --- | --- |
| `queued` | `idle` | `idle` |
| `working` | `waiting-wave` | `waiting-wrap` |
| `retrying` | `failure` → `waiting-wave` | `failure` → `waiting-wrap` |
| `done` | `success` | `success` |
| `failed` | `failure` | `failure` |

```js
avatar.setState('queued');
avatar.setState('working');
avatar.setState('retrying');
avatar.setState('done');
avatar.setState('failed');
```

状态改变后自动执行对应动画，研发不用再调用表情。

## 5. 依次出现

收起后，各头像建议间隔 `90ms` 依次出现：

```js
import { revealAvatarSequence } from './src/avatar-motion-adapter.js';

const items = document.querySelectorAll('.tx-avatar-sequence-item');
const cancel = revealAvatarSequence(items, { delay: 90 });

// 重新播放前先取消上一轮计时
cancel();
revealAvatarSequence(items, { delay: 90 });
```

入场样式：

```css
.tx-avatar-sequence-item {
  border: 2px solid #fff;
  background: #f1f2f3;
  opacity: 0;
  transform: translateY(4px) scale(.72);
}

.tx-avatar-sequence-item.is-avatar-visible {
  animation: txAvatarEnter .34s cubic-bezier(.22, 1, .36, 1) both;
}

[data-theme="dark"] .tx-avatar-sequence-item,
.tx-theme-dark .tx-avatar-sequence-item {
  border-color: #212121;
  background: #3B3B3B;
}

@keyframes txAvatarEnter {
  to {
    opacity: 1;
    transform: none;
  }
}
```

## 6. 状态适配器

如果产品已有统一状态分发，也可以调用辅助函数：

```js
import { applyAvatarState } from './src/avatar-motion-adapter.js';

applyAvatarState(avatar, 'working', { expanded: false });
applyAvatarState(avatar, 'working', { expanded: true });
applyAvatarState(avatar, 'retrying', { expanded: true });
applyAvatarState(avatar, 'done', { expanded: true });
applyAvatarState(avatar, 'failed', { expanded: true });
```

它内部只转调：

```js
avatar.setExpanded(expanded);
avatar.setState(state);
```

## 7. 自动 Hover

展开态由组件自动处理：

| 状态 | Hover 进入 | Hover 移出 |
| --- | --- | --- |
| 非 `done` | 眼睛跟随 + `smug-bounce` | 恢复当前状态动效 |
| `done` | 眼睛跟随 + `idle` | 恢复 `success` |

研发不需要添加 Hover 监听。

## 8. 生命周期

```html
<tianxi-avatar
  id="avatar"
  group-key="runtime-group-id"
  avatar-key="agent-runtime-id"
  state="queued"
></tianxi-avatar>
```

状态变化：

```js
avatar.state = 'working';
avatar.expanded = false;
```

展开：

```js
avatar.expanded = true;
```

完成：

```js
avatar.state = 'done';
```

列表移除该头像时，Web Component 会自动解除内部事件和动画引用。

## 9. 接入边界

- 现代浏览器，要求 ES Modules 和 Custom Elements。
- 依赖 DOM，不支持 SSR。
- 需要通过 HTTP(S) 加载模块。
- 大量头像应复用实例或只初始化视口内头像。
- Chromium 已完成验证，Safari、Firefox 和正式 CSP 需接入方联调。

完整文件、许可证和运行方式见 `README.md`。
