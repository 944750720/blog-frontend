---
name: 博客技术栈重构计划
overview: 从零新建 Next.js 项目，使用 shadcn/ui + SWR + Axios + Tailwind CSS 技术栈，分 6 个阶段重写当前博客的全部 25 个页面。
todos:
  - id: phase-1
    content: 阶段一：项目初始化 + 基础配置（Next.js 16 + pnpm + shadcn/ui + Tailwind 4 + Biome + next-intl + 主题变量迁移）【前端独立，Mock 数据开发】
    status: completed
  - id: phase-2
    content: 阶段二：数据层迁移（①Type 定义 ②HTTP Client 最小版 ③SWR Provider + locale middleware ④Service + MSW Mock）【已完成】
    status: completed
  - id: phase-3
    content: 阶段三：复刻 astro-theme-pure 布局（Header 滚动胶囊 + Footer + SideBar + BackToTop + ThemeSwitcher + LanguageSwitcher）+ shadcn/ui 基础组件 + 首页【前端独立】
    status: pending
  - id: phase-4
    content: 阶段四：公开页面（博客列表/详情/评论 + 项目 + 友链 + About + 静态页，共 7 页）【与后端阶段一~三并行，用 Mock 数据】
    status: pending
  - id: phase-5
    content: 阶段五：认证 + 支付（AuthContext + 登录/注册/重置密码 + Stripe 支付流程，共 6 页）【认证页等后端认证就绪再联调，支付页用 Mock】
    status: pending
  - id: phase-6
    content: 阶段六：Dashboard（布局 + analytics/editor/posts/projects/tags/seo/media/friends/users/preview + profile/saved-blog + payments，共 14 页）【与后端阶段四~六并行，逐页面对接真实 API 替换 Mock】
    status: pending
isProject: false
---

# 博客前端重构 - 完整分阶段计划

## 技术栈对比

**当前 → 新**

- UI 组件：手写 22 个 ui/ 组件 → **shadcn/ui**（基于 Radix UI）
- 数据获取：**SWR + Axios**（保持不变）
- 包管理：Bun → **pnpm**
- 保留不变：Next.js 16、React 19、TypeScript 5、Tailwind CSS 4、Motion、Lucide React、TipTap、next-intl、Stripe、Mapbox、GA、Biome、Turbopack

## 项目初始化（新仓库）

```bash
pnpm create next-app@latest blog-frontend --ts --tailwind --app --turbopack
```

核心依赖安装顺序：
1. `shadcn/ui` init（会自动配置 Tailwind CSS、`cn()` 工具函数、CSS 变量主题）
2. `swr`
3. `axios`、`motion`、`lucide-react`、`next-intl`、`next-themes`
4. `@tiptap/*` 编辑器相关
5. `@stripe/*`、`mapbox-gl`、`echarts`、`recharts` 等业务依赖
6. Biome（替代 ESLint + Prettier）

---

## 阶段一：项目脚手架 + 基础架构 【前端独立，Mock 数据开发】

**目标**：搭好骨架，跑通开发服务器，所有基础配置就绪。

### 需完成项

- 初始化 Next.js 16 项目（pnpm、TypeScript、Tailwind 4、Turbopack）
- 初始化 shadcn/ui（`pnpm dlx shadcn@latest init`），配置主题色变量
- 将当前 `globals.css` 的设计令牌（`@theme` 中的语义色 `primary-*`、`foreground-*`、`border-*`、`card-*` 等）迁移为 shadcn/ui 兼容的 CSS 变量格式
- 配置 Biome（[biome.json](app/../biome.json)）
- 配置 `next.config.ts`（参考当前的 next-intl plugin + images 配置）
- 配置 `tsconfig.json` 路径别名（`@/*`）
- 搭建 i18n 结构：`i18n/request.ts` + `i18n/messages/en.json` + `zh.json`（从当前项目拷贝翻译文件）

### 目录结构规划

```
app/
├── layout.tsx              # 根布局（ThemeProvider + NextIntlClientProvider + SWRConfig + AuthProvider）
├── globals.css             # Tailwind + shadcn 主题变量
├── page.tsx                # 首页
├── not-found.tsx
├── sitemap.ts
├── (pages)/
│   ├── (auth)/             # 登录/注册/重置密码
│   ├── (site)/             # 博客详情/版权/隐私
│   ├── dashboard/          # 仪表盘（admin + user）
│   ├── payment/            # 支付
│   └── user/               # 用户主页
├── components/
│   ├── layout/             # Header, Footer, SideBar, Dashboard
│   ├── ui/                 # shadcn/ui 组件（自动生成）
│   └── (feature)/          # 业务组件（按域划分）
├── lib/
│   ├── http/               # Axios 客户端（client.ts）
│   ├── services/           # API Service 层
│   ├── utils/              # 工具函数
│   └── extensions/         # TipTap 扩展
├── hooks/                  # 自定义 hooks
├── contexts/               # AuthContext
├── providers/              # SWRProvider
└── types/                  # 类型定义
```

---

## 阶段二：数据层迁移 【已完成】

**目标**：数据类型定义完成，HTTP 请求基础设施就绪，所有 API Service 可用（MSW Mock）。

### ✅ 已完成项

- **Type 定义** — `app/types/` 下 10 个类型文件（user、blog、section、friend、board、seo、media、coffee、common、locale）
- **HTTP Client** — `app/lib/http/client.ts`（Axios 最小版本）
- **SWR Provider** — `app/components/SWRProvider.tsx` + locale middleware 自动注入语言
- **Service 层** — `app/lib/services/` 下 10 个 service 文件
- **MSW Mock** — `app/lib/services/mock/` 下 handlers + data，开发环境自动拦截请求

### 目录结构

```
app/
├── types/                  # 类型定义（10 个文件）
│   ├── user.ts
│   ├── blog.ts
│   ├── section.ts
│   ├── friend.ts
│   ├── board.ts
│   ├── seo.ts
│   ├── media.ts
│   ├── coffee.ts
│   ├── common.ts
│   ├── locale.ts
│   └── index.ts
├── lib/
│   ├── http/
│   │   ├── client.ts       # Axios 实例
│   │   ├── fetcher.ts      # SWR fetcher（支持 locale）
│   │   └── swrMiddleware.ts # locale middleware
│   └── services/
│       ├── index.ts         # 统一导出
│       ├── authService.ts
│       ├── userService.ts
│       ├── blogService.ts
│       ├── tagService.ts
│       ├── sectionService.ts
│       ├── seoService.ts
│       ├── mediaService.ts
│       ├── coffeeService.ts
│       ├── friendService.ts
│       ├── boardService.ts
│       └── mock/
│           ├── constants.ts
│           ├── data.ts
│           ├── browser.ts
│           └── handlers/   # 10 个 handler 文件
└── components/
    ├── SWRProvider.tsx
    └── MswProvider.tsx
```

---

## 阶段三：布局 + shadcn/ui 基础组件 + 首页 【前端独立】

**目标**：复刻 astro-theme-pure 的布局系统，网站有头有脚能看了，首页完成。

**参考主题**：[cworld1/astro-theme-pure](https://github.com/cworld1/astro-theme-pure)

### 3.0 安装 shadcn/ui 基础组件

```bash
pnpm dlx shadcn@latest add button card badge avatar skeleton separator \
  dropdown-menu navigation-menu sheet tooltip scroll-area
```

这些是布局和首页必需的组件，其余组件在后续阶段按需安装。

映射关系（完整 22 个手写组件 → shadcn/ui）：

| 当前组件 | shadcn/ui 替代 | 安装阶段 |
|----------|---------------|---------|
| `Button.tsx` + `ActionButton.tsx` | `shadcn button` | 本阶段 |
| `BaseCard.tsx` / `BlogCard.tsx` / `ContentCard.tsx` | `shadcn card` | 本阶段 |
| `StatusBadge.tsx` | `shadcn badge` | 本阶段 |
| `UserAvatar.tsx` | `shadcn avatar` | 本阶段 |
| `LoadingSpinner.tsx` | `shadcn skeleton` | 本阶段 |
| `BaseModal.tsx` + `DeleteConfirmModal.tsx` | `shadcn dialog` + `alert-dialog` | 阶段四 |
| `InputField.tsx` | `shadcn input` + `label` | 阶段四 |
| `SearchableDropdown.tsx` / `MultiSelectDropdown.tsx` | `shadcn select` + `command` | 阶段四 |
| `ErrorDisplay.tsx` / `EmptyState.tsx` | `shadcn alert` | 阶段四 |
| `OffsetPagination.tsx` | `shadcn pagination` | 阶段四 |
| `Share.tsx` | `shadcn popover` | 阶段四 |
| `StatsCard.tsx` | `shadcn card` 变体 | 阶段四 |
| `SiteLogo.tsx` | 保留自定义（品牌） | 本阶段 |
| `Copyright.tsx` | 保留自定义 | 阶段四 |
| `DefaultBackground.tsx` / `AuthBackground.tsx` | 保留自定义（装饰性） | 阶段五 |
| `GithubIcon.tsx` / `GoogleIcon.tsx` | 保留自定义（SVG） | 本阶段 |

### 3.1 全局布局容器（复刻 BaseLayout）

**参考**：`src/layouts/BaseLayout.astro`

改造 `app/layout.tsx`，在 body 内添加核心布局结构：

```
<body class="flex justify-center bg-background text-foreground">
  <div class="w-full max-w-[70rem] min-h-dvh flex flex-col justify-between
              px-4 sm:px-7 lg:px-10">
    <Header />
    <main class="flex-1 w-full">
      {children}
    </main>
    <Footer />
  </div>
</body>
```

关键样式：
- `max-w-[70rem]`（1120px）最大宽度，`flex justify-center` 居中
- `min-h-dvh` 撑满视口，`flex-col justify-between` 把 Footer 推到底部
- 响应式水平内边距：`px-4 sm:px-7 lg:px-10`（对应原主题的 1rem / 1.75rem / 2.5rem）

### 3.2 Header 组件（复刻 Header.astro）

**参考**：`packages/pure/components/basic/Header.astro`

**文件**：`components/layout/Header.tsx`（`"use client"`）

结构：
```
<header> (sticky top-4 z-50)
  <div> (flex items-center justify-between, rounded-2xl)
    <Link> 品牌 Logo（文字即可）
    <div> (flex items-center gap-x-2)
      <nav> 导航链接（桌面端可见）
      <SearchButton /> (lucide Search 图标，链接到 /search)
      <ThemeSwitcher />
      <LanguageSwitcher />
      <MobileMenuToggle /> (sm:hidden，汉堡按钮)
    </div>
  </div>
</header>
```

滚动行为（`useEffect` + `scroll` 事件监听）：
1. **初始状态**：透明背景，无边框
2. **滚动 > 20px**：添加 `not-top` 样式 —— 可见边框、背景色（`bg-background/80 backdrop-blur`）、内边距、阴影；桌面端（>=800px）两侧留 `mx-[8%]` 变成浮动胶囊
3. **滚动 > 350px 且向下**：`-translate-y-20` 隐藏 Header
4. **向上滚动**：移除隐藏，Header 重新出现

导航配置（来自 site config）：
```ts
header: {
  menu: [
    { title: 'Blog', link: '/blog' },
    { title: 'Projects', link: '/projects' },
    { title: 'Links', link: '/links' },
    { title: 'About', link: '/about' },
  ]
}
```

移动端菜单（`<Sheet>` 或自定义）：
- 屏幕 < 640px 时隐藏导航链接
- 汉堡按钮点击后展开菜单（`grid-template-rows: 0fr → 1fr` 动画或 Sheet 侧滑）

### 3.3 Footer 组件（复刻 Footer.astro）

**参考**：`packages/pure/components/basic/Footer.astro`

**文件**：`components/layout/Footer.tsx`（RSC，无需 `"use client"`）

结构：
```
<footer class="mx-auto mb-5 mt-16 w-full">
  <div class="border-t pt-5">
    <div class="flex items-center gap-y-3 max-sm:flex-col sm:justify-between">
      <div class="text-muted-foreground flex-wrap">
        <!-- 左侧：链接（用 · 分隔）+ 版权年份 + 作者名 -->
      </div>
      <div class="flex items-center gap-x-2">
        <!-- 右侧：社交图标（GitHub, RSS 等） -->
      </div>
    </div>
  </div>
</footer>
```

要点：
- `border-t` 顶部分割线，`mt-16` 与内容拉开距离
- 移动端垂直堆叠（`max-sm:flex-col`），桌面端左右分布（`sm:justify-between`）
- 社交图标用 lucide-react 图标 + `rel="me"` + sr-only 标签

### 3.4 SideBar 组件（复刻 ContentLayout.astro 的侧边栏）

**参考**：`src/layouts/ContentLayout.astro`

**文件**：`components/layout/SideBar.tsx`（`"use client"`）

用于博客详情、文档等有 TOC 的页面。**不在根布局中使用**，在子页面布局中按需引入。

桌面端（>= 768px）：
```
<aside class="sticky top-20 min-w-48 basis-60 overflow-y-scroll
              hidden md:block md:order-2 lg:shrink-0"
       style="height: calc(100vh - 7rem);">
  {children}  {/* TOC 或其他侧边栏内容 */}
</aside>
```
- `md:sticky` + `top-20` 固定在滚动位置
- `md:order-2` 渲染在右侧（DOM 顺序在文章之后，视觉上在右侧）
- 高度 `calc(100vh - 7rem)`，`overflow-y-scroll` 内部滚动

移动端（< 768px）：
- 默认隐藏，通过 BackToTop 浮动按钮中的图标触发
- 从右侧滑入的覆盖层（`Sheet` 或自定义动画）
- 宽度：`min-w-[55vw] sm:min-w-[40vw] max-w-[75vw]`
- 带遮罩层（backdrop shade）

### 3.5 ContentLayout 包装组件（复刻 ContentLayout.astro）

**参考**：`src/layouts/ContentLayout.astro`

**文件**：`components/layout/ContentLayout.tsx`（RSC）

博客详情、项目详情等有侧边栏的页面使用的布局包装：

```
<div class="md:flex items-start gap-x-10">
  <div id="content-header" class="animate min-w-0 grow">
    {header}  {/* 页面标题、Hero 等 */}
  </div>
  <div id="content" class="animate min-w-0 grow md:min-w-[45ch]">
    {children}  {/* 主要内容 */}
  </div>
  <SideBar>
    {sidebar}  {/* TOC 等 */}
  </SideBar>
</div>
<BackToTop />
```

动画：`.animate` 类使用 `fade-in-up`（translateY 2rem, 300ms），各区域错开延迟：
- `#content-header`: 50ms
- `#content`: 100ms
- `#sidebar`: 150ms

### 3.6 BackToTop 组件（复刻 BackToTop.astro）

**参考**：`packages/pure/components/pages/BackToTop.astro`

**文件**：`components/layout/BackToTop.tsx`（`"use client"`）

浮动操作按钮，固定在右下角：
- 显示滚动百分比（圆形进度条）
- 点击平滑滚动回顶部
- 移动端额外包含 SideBar 打开按钮（< 768px 时）
- 使用 `motion` 库做进入/退出动画

### 3.7 ThemeSwitcher 组件（复刻主题切换按钮）

**参考**：Header.astro 中的 dark mode toggle

**文件**：`components/layout/ThemeSwitcher.tsx`（`"use client"`）

三态切换：system → light → dark，循环切换：
- 使用 `next-themes` 的 `useTheme()`
- 图标：`Monitor` / `Sun` / `Moon`（lucide-react）
- 存储在 `localStorage.theme`

可选方案 A：简单按钮（直接切换，与原主题一致）
可选方案 B：`shadcn dropdown-menu`（下拉选择三态）

建议用方案 A，更贴近原主题交互。

### 3.8 LanguageSwitcher 组件

**文件**：`components/layout/LanguageSwitcher.tsx`（`"use client"`）

- 使用 `shadcn dropdown-menu`
- 显示当前语言缩写（ZH / EN / JA）
- 切换时导航到对应 locale 路由

### 3.9 SiteConfig 站点配置

**文件**：`lib/config.ts`（或 `site.config.ts`）

集中管理站点配置，对应原主题的 `src/site.config.ts`：

```ts
export const siteConfig = {
  title: 'CHJ Blog',
  description: '...',
  header: {
    menu: [
      { title: 'Blog', link: '/blog' },
      { title: 'Projects', link: '/projects' },
      { title: 'Links', link: '/links' },
      { title: 'About', link: '/about' },
    ],
  },
  footer: {
    links: [
      { title: 'Copyright', link: '/copyright' },
      { title: 'Privacy', link: '/privacy-policy' },
    ],
    social: {
      github: 'https://github.com/...',
    },
  },
  // ...
}
```

### 3.10 首页（`app/page.tsx`）

**参考**：`src/pages/index.astro`（astro-theme-pure 首页）

首页使用 `BaseLayout`（无侧边栏），结构：

```
<main class="flex flex-col items-center">
  <!-- Hero 区域 -->
  <section class="flex flex-col items-center gap-y-4 pt-12 md:pt-20">
    <Avatar />
    <h1>站点标题</h1>
    <p class="text-muted-foreground">描述 / 标语</p>
    <div class="flex gap-x-2">
      <Button>主要 CTA</Button>
      <Button variant="outline">次要 CTA</Button>
    </div>
  </section>

  <!-- 内容区块 -->
  <section class="w-full md:w-4/5 lg:w-5/6 mt-16">
    <!-- 最新文章 / 项目展示等 -->
  </section>
</main>
```

要点：
- 居中布局，`flex flex-col items-center`
- Hero 区域：头像 + 标题 + 标语 + CTA 按钮
- 内容区块宽度：`md:w-4/5 lg:w-5/6`
- 项目卡片用 `grid grid-cols-1 sm:grid-cols-2`

### 3.11 目录结构变更

```
components/
├── layout/
│   ├── Header.tsx          # 粘性头部 + 滚动行为
│   ├── Footer.tsx          # 页脚
│   ├── SideBar.tsx         # 侧边栏（TOC 容器）
│   ├── ContentLayout.tsx   # 内容页布局（文章 + 侧边栏）
│   ├── BackToTop.tsx       # 回到顶部浮动按钮
│   ├── ThemeSwitcher.tsx   # 主题切换（三态）
│   ├── LanguageSwitcher.tsx # 语言切换
│   ├── MobileMenu.tsx      # 移动端菜单
│   └── index.ts            # 统一导出
├── ui/                     # shadcn/ui 组件（自动生成）
└── ...

lib/
├── config.ts               # 站点配置（菜单、社交链接等）
└── ...

app/
├── layout.tsx              # 根布局（添加 Header + Footer + 容器结构）
├── page.tsx                # 首页（Hero + 内容区块）
└── ...
```

### 3.12 实施顺序

1. **3.0** — 安装 shadcn/ui 基础组件
2. **3.9** — 创建 `site.config.ts` 站点配置（Header/Footer 都依赖它）
3. **3.7 + 3.8** — ThemeSwitcher + LanguageSwitcher（Header 的子组件）
4. **3.2** — Header 组件（最复杂，需要滚动行为逻辑）
5. **3.3** — Footer 组件
6. **3.1** — 改造 `app/layout.tsx`（组装 Header + Footer + 容器结构）
7. **3.6** — BackToTop 组件
8. **3.4** — SideBar 组件
9. **3.5** — ContentLayout 包装组件
10. **3.10** — 首页实现

### 3.13 验证检查点

- [x] 页面有 Header 和 Footer，布局与 astro-theme-pure 一致
- [x] Header 滚动时有胶囊效果 + 自动隐藏/显示
- [x] 暗色/亮色主题切换正常（三态）
- [x] 移动端菜单正常展开/收起
- [x] 首页 Hero 区域展示正常
- [x] 中英文切换正常
- [x] `pnpm build` 无错误

---

## 阶段四：公开页面（博客 + 项目 + 友链 + About）【与后端阶段一~三并行，用 Mock 数据】

**目标**：所有访客可见的页面完成。涉及 **7 个页面**。

### 博客系统（核心）

- `[...slug]/page.tsx` — 动态路由（博客/项目由 slug 决定）
- `BlogPage.tsx` — 博客列表
- `BlogDetails.tsx` — 博文详情 + `TextContent` + `TOC` + `ImagePreview`
- `BlogAction.tsx` + `BlogAudio.tsx` + `BlogNavigation.tsx` + `BlogStats.tsx`
- `CommentList.tsx` + `CommentTextInput.tsx` + `CommentItemInput.tsx`

### 其他公开页面

- 项目列表/详情：`ProjectPage.tsx` + `ProjectDetails.tsx`
- 友链：`FriendPage.tsx` + `FriendLinkList.tsx` + `FriendTextInput.tsx`
- About：`about/page.tsx`
- 静态页面：`copyright/page.tsx`、`privacy-policy/page.tsx`

---

## 阶段五：认证 + 支付 【认证页等后端认证就绪再联调，支付页用 Mock】

**目标**：AuthContext 认证状态管理 + 登录/注册/重置密码 + 支付流程完成。涉及 **6 个页面**。

### AuthContext（认证状态管理）

在 `app/contexts/AuthContext.tsx`：

- `AuthProvider` 内部用 `useSWR('/api/v1/auth/me')` 获取当前用户
- `useAuth()` hook 暴露：`user`、`isLoading`、`isAuthenticated`、`login`、`logout`
- 在 `app/layout.tsx` 中包裹到 SWRProvider 内部

### 认证（3 页）

- `/login` — 使用 shadcn `form` + `input` + `button`
- `/register`
- `/reset-password`
- 共用 `AuthBackground.tsx`

### 支付（3 页）

- `/payment` — Stripe Elements 集成
- `/payment/success`
- `/payment/cancel`
- 迁移 `CheckoutForm.tsx` + `PaymentElement.tsx`

---

## 阶段六：Dashboard（管理后台 + 用户面板）【与后端阶段四~六并行，逐页面对接真实 API 替换 Mock】

**目标**：仪表盘全部完成。涉及 **14 个页面**，是工作量最大的阶段。

### Dashboard 布局

- `dashboard/layout.tsx` — shadcn `sidebar` + `Dashboard.tsx`
- `dashboard/page.tsx` — 概览

### Admin 页面（8 页）

- `/dashboard/analytics` — ECharts/Recharts 图表（GrowthChart、DistributionChart、UserLocationMap、TopPerformersChart、RevenueProjectList）
- `/dashboard/editor` — TipTap 编辑器（最复杂的页面，13 个编辑器子组件）
- `/dashboard/posts` — 文章管理列表 + shadcn `data-table`
- `/dashboard/projects` — 项目管理
- `/dashboard/seo` — SEO 管理
- `/dashboard/media` — 媒体管理（上传弹窗、视频预览）
- `/dashboard/friends` — 友链管理
- `/dashboard/users` — 用户管理

### User 页面（2 页）

- `/dashboard/profile` — 个人资料（改头像/简介）
- `/dashboard/saved-blog` — 已保存文章

### Payment 页面（1 页）

- `/dashboard/payments` — 支付记录列表

---

## 里程碑 & 工作量估算

| 阶段 | 内容 | 页面数 | 预估工作量 | 状态 |
|------|------|--------|-----------|------|
| 一 | 脚手架 + 基础配置 | 0 | 0.5 天 | ✅ 已完成 |
| 二 | 数据层（Types + HTTP + SWR + Services + MSW） | 0 | 1-2 天 | ✅ 已完成 |
| 三 | 布局（Header/Footer/SideBar/BackToTop）+ UI 组件 + 首页 | 1 | 2-3 天 | 待开始 |
| 四 | 公开页面（博客 + 项目 + 友链 + About） | 7 | 2-4 天 | 待开始 |
| 五 | AuthContext + 认证 + 支付 | 6 | 1-2 天 | 待开始 |
| 六 | Dashboard 全部 | 12 | 4-7 天 | 待开始 |
| **总计** | | **20+** | **11-19 天** | |

## 每阶段验证检查点

每个阶段完成后应验证：
- `pnpm build` 无错误
- `pnpm lint` 通过
- 页面可正常访问和交互
- 暗色/亮色主题切换正常
- 中英文切换正常
- 移动端响应式正常
