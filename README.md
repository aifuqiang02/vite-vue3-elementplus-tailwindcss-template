# Smart Regulation Admin

智慧监管项目后台管理前端，基于 Vue 3 中后台模板初始化，内置 `Element Plus`、`Tailwind CSS`、登录鉴权、权限路由、`axios` 请求层和完整工程化能力。

## 技术栈

- Vue 3
- TypeScript
- Vite 8
- Element Plus
- Tailwind CSS
- Vue Router
- Pinia
- Axios
- Vitest

## 已内置能力

- 后台布局、桌面端组件和 Tailwind 原子化样式
- Mock 登录、权限路由、按钮级权限控制
- `401 -> refresh token -> 原请求重试`
- Lint、Test、Build、Husky、CI

## 快速开始

```sh
pnpm install
pnpm dev
```

开发环境默认开启 Mock 登录。

Mock 登录账号：

- `admin` / 任意 6 位以上密码
- `editor` / 任意 6 位以上密码

## 常用命令

```sh
pnpm lint
pnpm test:run
pnpm build
```

## 环境变量

| 变量 | 说明 | 默认值 |
| --- | --- | --- |
| `VITE_APP_TITLE` | 页面标题 | `智慧监管后台` |
| `VITE_API_BASE_URL` | API 基础地址 | `/api` |
| `VITE_REQUEST_TIMEOUT` | 请求超时时间 | `10000` |
| `VITE_ENABLE_MOCK` | 是否启用 Mock | 开发环境 `true`，生产环境 `false` |
