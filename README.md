# JDH Design Portal

JDH Design / 京东健康设计能力门户 MVP 验证版。

本轮只实现 3 个代表页面：

- 首页 `/`
- Gen UI `/gen-ui`
- 设计规范 / Docs `/guidelines`

Skill、组件库、用户调研保留轻量占位入口，验证统一性后再扩展完整列表与外链。

## 技术栈

- React
- Vite
- TypeScript
- CSS variables + 全局样式
- lucide-react

## 启动

```bash
pnpm install
pnpm dev
```

构建验证：

```bash
pnpm build
```

## 数据维护

页面内容集中在 `src/data`：

- `src/data/nav.ts`：顶部导航
- `src/data/home.ts`：首页 Hero、入口、Skill 快捷数据
- `src/data/genui.ts`：Gen UI 能力数据、工作原理、FAQ
- `src/data/guidelines.ts`：设计规范 tabs、目录、外链列表

## 样式维护

- `src/styles/tokens.css`：JDH Design 基础 token
- `src/styles/global.css`：布局、组件、页面共享样式

扩展完整版本时，优先新增数据文件和页面组件，继续复用 `Header`、`Footer`、`Button`、`Card`、`Tag`、`SectionTitle`、`DocsLayout` 等基础组件。
