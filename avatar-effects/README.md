# 子智能体角色动效资源

组件在 Agent 第一次出现时从造型池随机分配头像，同一运行时标识随后保持不变，并根据状态调用对应动效。

## 文件

```text
package.json                   私有包入口与版本信息
index.html                     子智能体角色动效示例
MOTION_GUIDE.md                完整接入与动效代码
src/tianxi-avatar.js           自动头像 Web Component
src/tianxi-avatar.d.ts         TypeScript 类型声明
src/tianxi-avatar.css          尺寸、依次入场与 reduced-motion
src/avatar-group-assignment.js 同组头像随机分配约束
src/avatar-motion-adapter.js   状态与依次入场辅助代码
src/avatar-motion-adapter.d.ts 类型声明
vendor/boopface/               BoopFace Lite 0.10.3
vendor/boopface-LICENSE.txt
THIRD_PARTY_NOTICES.md         第三方许可证与角色权利说明
```

## 本地预览（仅用于验收）

`index.html` 和 GitHub Pages 只用于查看头像、配色和动效效果，不是软件里的生产入口，也不应通过 iframe 嵌入产品。

```bash
cd tianxi-avatar-effects-rd
python3 -m http.server 8767
```

预览地址：

```text
http://127.0.0.1:8767/index.html
```

## 软件接入

实际产品使用时，研发把组件和样式加载到现有前端工程中，由软件运行数据驱动 `groupKey / identity / state / expanded`。

```html
<link rel="stylesheet" href="/path/to/tianxi-avatar.css" />
<script type="module" src="/path/to/tianxi-avatar.js"></script>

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

## 研发输入

组件接收四个运行时值：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `groupKey` | `string` | 当前头像分组标识，例如本轮执行 ID |
| `identity` | `string` | Agent 的稳定标识，用于保持头像不变 |
| `state` | `AvatarState` | 控制自动动效 |
| `expanded` | `boolean` | `false` 为收起 2D，`true` 为展开 3D |

同一 `groupKey` 内按以下优先级分配：

1. 前 8 个头像优先保证“不同头型 + 不同配色”。
2. 第 9–22 个头像继续保证不同头型，配色按 8 色循环均衡使用。
3. 前 176 个头像的“头型 + 配色”组合不重复。
4. 超过 176 个后开始复用，但同一标识仍保持固定头像。

如果不同执行轮次复用同一组标识，可在新一轮开始时清理该分组缓存：

```js
import { resetAvatarAssignments } from './src/tianxi-avatar.js';

resetAvatarAssignments('runtime-group-id');
```

不传 `groupKey` 时使用组件内部的默认分组。

## 状态映射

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

## 属性 API

```html
<tianxi-avatar group-key="runtime-group-id" avatar-key="agent-runtime-id"></tianxi-avatar>
<tianxi-avatar group-key="runtime-group-id" avatar-key="agent-runtime-id" state="working"></tianxi-avatar>
<tianxi-avatar group-key="runtime-group-id" avatar-key="agent-runtime-id" state="working" expanded></tianxi-avatar>
```

## JavaScript API

```js
avatar.setGroup('runtime-group-id');
avatar.setIdentity('agent-runtime-id');
avatar.setState('working');
avatar.setExpanded(true);
```

也可以直接赋属性：

```js
avatar.group = 'runtime-group-id';
avatar.identity = 'agent-runtime-id';
avatar.state = 'done';
avatar.expanded = true;
```

## 依次出现

```js
import { revealAvatarSequence } from './src/avatar-motion-adapter.js';

const items = document.querySelectorAll('.tx-avatar-sequence-item');
const cancel = revealAvatarSequence(items, { delay: 90 });
```

对应样式已经写入 `src/tianxi-avatar.css`：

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
```

## 自动 Hover

- 收起态不启用头像 Hover。
- 展开态自动开启眼睛跟随。
- 非 `done` 状态 Hover：播放 `smug-bounce`。
- `done` 状态 Hover：恢复 `idle` 并跟随眼睛。
- Hover 移出后自动恢复当前状态动效。

研发不需要手动绑定或选择表情。

## 接入边界

- 适用于支持 ES Modules 和 Custom Elements 的现代浏览器，不支持 IE。
- 组件依赖浏览器 DOM，不提供 SSR 渲染。
- 正式环境需通过 HTTP(S) 提供，不能直接用 `file://` 打开业务页面。
- 已完成 Chromium 中的 2D、3D、状态串联、自动匹配和移动端布局验证。
- Safari、Firefox 和正式 CSP 环境需要接入方完成最终兼容性验证。
- 每个头像实例都有独立动画循环。大量列表应复用实例或只初始化视口内头像。

完整状态流程、代码和接入说明见 [`MOTION_GUIDE.md`](./MOTION_GUIDE.md)。
