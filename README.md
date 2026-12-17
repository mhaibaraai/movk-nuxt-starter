# Movk Nuxt Starter

简体中文 | [English](./README.en.md)

[![Movk Nuxt](https://img.shields.io/badge/Made%20with-Movk%20Nuxt-00DC82?logo=nuxt&labelColor=020420)](https://nuxt.mhaibaraai.me)

基于 [Nuxt 4](https://nuxt.com)、[Nuxt UI](https://ui.nuxt.com) 与 [Movk Nuxt](https://nuxt.mhaibaraai.me) 的最简启动模板：开箱即用的自动深浅色主题、布局、ESLint、类型检查、单元测试与接口接入范式，支持 Node、Docker 与静态托管三种部署方式。

[Movk Nuxt 文档](https://nuxt.mhaibaraai.me) · [Nuxt UI 文档](https://ui.nuxt.com)

## 快速开始

### Nuxt 4 模板（根目录）

```bash
npm create nuxt@latest -- -t gh:mhaibaraai/movk-nuxt-starter
```

```bash
pnpm install
pnpm dev
```

### Vite + Vue 3 模板（`vue/`）

```bash
npx giget@latest gh:mhaibaraai/movk-nuxt-starter/vue my-app
cd my-app
pnpm install
pnpm dev
```

> 注：`vue/` 模板基于 `@movk/nuxt@^2.0.0-beta.6`，已开启 `movk({ api: true })`，与 Nuxt 版共享同一套 Zod 契约、认证回调与 `useClientApiFetch` 范式。

也可以在 GitHub 上点击 [Use this template](https://github.com/new?template_name=movk-nuxt-starter&template_owner=mhaibaraai) 创建仓库。替换为自己的项目时，只需修改 `package.json` 的 `name` 与 `description`，站点标题与描述会随之更新。

## 目录结构

```text
app/
├── assets/          # Tailwind CSS 入口与自定义 SVG 图标
├── components/
│   └── UserList.vue # 用户列表（筛选、分页与四态渲染）
├── composables/
│   ├── api/         # 按业务域组织的接口组合式函数（自动导入）
│   └── useAuth.ts   # 最小登录会话与按钮权限封装
├── layouts/
│   └── default.vue  # 默认布局（页头导航与深浅色切换）
├── pages/
│   ├── index.vue    # 首页（不发起业务请求）
│   └── users.vue    # 接口契约、会话登录、权限按钮与四态渲染完整示例
├── plugins/
│   └── session.client.ts # 401 会话失效统一清理
├── app.config.ts    # 应用级 UI 配置
├── app.vue          # 根入口（UApp + NuxtLayout）
└── error.vue        # 全局错误页
shared/
└── contracts/       # 前后端共享的 Zod 请求/响应契约
test/                # Vitest 契约与会话单元测试
```

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动开发服务器（`http://localhost:3000`） |
| `pnpm build` | 构建 SSR 产物至 `.output` |
| `pnpm preview` | 本地预览 SSR 构建 |
| `pnpm generate` | 构建 SPA 静态产物至 `.output/public` |
| `pnpm lint` | 运行 ESLint（含 `@nuxt/ui` Tailwind 校验） |
| `pnpm typecheck` | 运行 TypeScript 类型检查 |
| `pnpm test` | 运行契约与会话单元测试 |
| `pnpm clean` | 清理 `node_modules`、`.nuxt`、`.output` 等产物 |

## 接入后端范式

模板以 `/users` 示例页串联了一套最小完整流程，便于直接对照扩展业务页面：

1. **接口契约（[shared/contracts/users.ts](./shared/contracts/users.ts)）**：用 Zod 声明完整的请求与响应字段，区分必填、可选与可空，并与后端发布的 OpenAPI（含 Apifox 导出）核对；省略的可选筛选条件不要补空字符串。
2. **接口调用（[app/composables/api/useUsers.ts](./app/composables/api/useUsers.ts)）**：按业务域封装 `useClientApiFetch` / `useApiFetch`，默认复用 Movk 的端点、解包和缓存键策略。若某端点直接返回数组或对象，仅在该端点配置 `response: { businessCheck: false, unwrap: false }`。
3. **会话与权限（[app/composables/useAuth.ts](./app/composables/useAuth.ts)、[app/plugins/session.client.ts](./app/plugins/session.client.ts)）**：采用同源 Cookie 会话；后端负责鉴权与 CSRF 防护，前端仅消费后端返回的权限列表并用 `can('user:create')` 控制按钮显隐。401 时清空本地状态与请求缓存，403 保留登录态。
4. **页面实现（[app/pages/users.vue](./app/pages/users.vue)）**：登录后才挂载 [app/components/UserList.vue](./app/components/UserList.vue) 加载列表，未登录不发请求；展示登录态切换、权限按钮、筛选分页以及加载中、友好错误提示（含重试）、空状态和数据列表四种状态。开发调试可在本地查看 `error.value?.data?.response`，不要向最终用户直接暴露原始响应。

## 环境变量

复制 [`.env.example`](./.env.example) 为 `.env` 即可本地使用；Docker 运行时可通过 `--env-file` 注入，仓库另提供 [`.env.production`](./.env.production) 作为生产演示。

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `NUXT_APP_BASE_URL` | `/` | 应用基础路径（可选，子路径部署需以 `/` 结尾） |
| `NUXT_PUBLIC_MOVK_API_ENDPOINTS_DEFAULT_BASE_URL` | `/api` | 默认后端接口地址（可选） |
| `NUXT_SITE_URL` | — | 站点正式地址（可选，用于生成完整链接，如 `https://example.com`） |
| `NUXT_APP_SECRET` | — | 会话加密密钥（仅开启 `movk.api.auth` 会话认证时需要；开发可留空，生产必填，至少 32 位，可用 `openssl rand -base64 32` 生成） |
| `NUXT_SESSION_COOKIE_SECURE` | `true` | 会话 Cookie `Secure` 标记（开启 `movk.api.auth` 时生效；仅内网 HTTP 部署时设为 `false`） |

> [!IMPORTANT]
> 真实密钥请在部署环境中注入，不要提交到代码仓库。

## 部署

| 方式 | 构建 | 运行 | 适用场景 |
| --- | --- | --- | --- |
| Node | `pnpm build` | `node .output/server/index.mjs` | 需要 SSR 与服务端路由 |
| Docker | `pnpm docker:build` | `pnpm docker:prod` | 容器化多环境部署 |
| 静态托管 | `pnpm generate` | Nginx 等静态服务器 | 纯前端，对接独立后端 |

### Node 与 Docker

```bash
# Node
pnpm build
node .output/server/index.mjs

# Docker（一次构建，多环境运行时注入 --env-file）
pnpm docker:build
pnpm docker:prod
```

镜像中的 `sharp` 与构建机架构一致，跨架构部署请指定 `--platform`（如 `docker build --platform linux/amd64 -t movk-nuxt-starter .`）。其他环境可复制 `.env.production` 为 `.env.staging`（默认被 git 忽略）后使用 `--env-file .env.staging` 运行。

### 静态托管与同源代理

1. 执行 `pnpm generate`，将 `.output/public` 部署到站点目录。
2. 使用仓库中的 [`nginx.conf`](./nginx.conf)（已包含 `/_nuxt/` 长期缓存、gzip 预压缩与 `200.html` 路由回退）。
3. 如需同源代理后端接口，将 `nginx.conf` 中 `/api/` 块内的 `return 404` 替换为可信上游代理配置，保留路径前缀与原始 HTTP 状态码：

```nginx
proxy_pass http://backend;
proxy_connect_timeout 5s;
proxy_read_timeout 15s;
proxy_intercept_errors off;
```

> [!NOTE]
> 静态托管无 Nuxt 服务端运行时：`server/` 路由、服务端会话认证与图片实时处理不可用，请仅在需要私有凭据、会话转换或数据聚合时引入 Nuxt 服务端路由。

### 子路径部署

通过 `NUXT_APP_BASE_URL` 设置基础路径（以 `/` 结尾，如 `/admin/`），favicon 与 `NuxtImg` 会自动带上前缀：

| 方式 | 设置时机 | 示例 |
| --- | --- | --- |
| Node | 运行时 | `NUXT_APP_BASE_URL=/admin/ node .output/server/index.mjs` |
| Docker | 运行时（无需重建） | `docker run -p 3000:3000 -e NUXT_APP_BASE_URL=/admin/ movk-nuxt-starter` |
| 静态托管 | 构建时 | `NUXT_APP_BASE_URL=/admin/ pnpm generate` |

静态托管至子路径时，将产物放到站点目录 `admin/` 下，并同步把 `nginx.conf` 中的 `location` 前缀与回退地址调整为 `/admin/` 与 `/admin/200.html`。

## 许可证

[MIT](./LICENSE)
