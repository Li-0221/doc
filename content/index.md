---
title: 后端工程与全栈技术文档
description: 聚焦 NestJS、FastAPI、PostgreSQL/MySQL、Prisma/Drizzle/SQLAlchemy 与 Redis 高并发缓存的后端架构实践与全栈工程文档。
navigation: false
---

::u-page-hero
---
orientation: horizontal
---
#headline
NestJS · FastAPI · PostgreSQL / MySQL · ORM · Redis

#title
后端工程与全栈技术文档

#description
系统沉淀 NestJS（Fastify + Drizzle / Prisma）与 FastAPI（SQLAlchemy 2.0 + Alembic + Pydantic v2）的服务端架构实践，覆盖数据库索引与锁、缓存穿透/击穿/雪崩治理、分布式锁与异步队列；同时保留 Vue、React 与工程化等全栈技术积累。

#links
  :::u-button
  ---
  color: primary
  size: xl
  to: /nestjs/architecture-fastify
  trailing-icon: i-lucide-arrow-right
  ---
  进入后端文档
  :::

  :::u-button
  ---
  color: neutral
  size: xl
  to: /fastapi/architecture-lifecycle
  variant: soft
  icon: i-simple-icons-fastapi
  ---
  FastAPI 专题
  :::

  :::u-button
  ---
  color: neutral
  size: xl
  to: https://resume.inwe-ai.com/
  variant: outline
  icon: i-lucide-user-round
  ---
  查看简历
  :::

  :::u-button
  ---
  color: neutral
  size: xl
  to: https://github.com/Li-0221/doc
  target: _blank
  variant: outline
  icon: i-simple-icons-github
  ---
  GitHub
  :::

  :::code-group
  ```ts [NestJS + Drizzle]
  // DbExecutor 支持独立调用与服务层事务透传
  async rotateRefreshToken(tokenId: string) {
    return this.db.transaction(async (tx) => {
      const [consumed] = await tx
        .update(refreshTokens)
        .set({ usedAt: new Date() })
        .where(and(eq(refreshTokens.id, tokenId), isNull(refreshTokens.usedAt)))
        .returning();

      if (!consumed) throw new UnauthorizedException('令牌已失效');
      return this.issueNextToken(consumed.familyId, tx);
    });
  }
  ```

  ```python [FastAPI + SQLAlchemy]
  @router.patch("/users/{user_id}")
  def update_user(
      user_id: Annotated[UUID, Path()],
      payload: UserPatchRequest,
      session: SessionDep,
      actor: CurrentUserDep,
  ) -> UserPublic:
      # Service 统一控制业务授权与事务边界 (exclude_unset 保留 null)
      return UserService(session).patch_user(
          actor, user_id, payload.model_dump(exclude_unset=True)
      )
  ```

  ```lua [Redis 分布式锁]
  -- 仅释放归属当前实例持有的锁，避免超时误删其他请求锁
  if redis.call("get", KEYS[1]) == ARGV[1] then
    return redis.call("del", KEYS[1])
  end
  return 0
  ```
  :::
::

::u-page-section
#headline
Backend Architecture

#title
核心后端技术体系

#description
从框架分层、请求生命周期与数据一致性，到数据库索引调优、主流 ORM 工具和 Redis 高并发控制。

#features
  :::u-page-feature
  ---
  icon: i-simple-icons-nestjs
  to: /nestjs/architecture-fastify
  ---
  #title
  NestJS 架构与工程实践

  #description
  Fastify 运行时装配、Zod / DTO 校验、统一响应信封与异常映射、JWT 令牌族轮换、RBAC Policy 与容器交付。
  :::

  :::u-page-feature
  ---
  icon: i-simple-icons-fastapi
  to: /fastapi/architecture-lifecycle
  ---
  #title
  FastAPI 分层与数据契约

  #description
  Router-Service-Repository 分层、Session 事务边界、Pydantic v2 三态 PATCH、OpenAPI 类型导出与 SSE 流式接口。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-database
  to: /database/postgresql-mysql-practice
  ---
  #title
  数据库与 ORM 工具

  #description
  PostgreSQL / MySQL 索引与悲观/乐观锁、游标分页，以及 Prisma、Drizzle ORM（DbExecutor）与 SQLAlchemy 2.0 + Alembic。
  :::

  :::u-page-feature
  ---
  icon: i-simple-icons-redis
  to: /redis/data-structures-and-keys
  ---
  #title
  Redis 缓存与高并发控制

  #description
  核心数据结构、Cache-Aside 与穿透/击穿/雪崩治理、分布式锁与幂等键、Lua 滑动窗口限流及 BullMQ / ARQ 队列。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-server
  to: /serve/booking-field-labels
  ---
  #title
  服务端网关与一致性实战

  #description
  跨端业务规则与并发锁闭环案例、Nginx 反向代理 / SSL / 负载均衡 / SSE 调优，以及 Express 基础实践。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-shield-check
  to: /engineering/docker
  ---
  #title
  容器化、网络协议与契约 CI

  #description
  Docker 多阶段构建、HTTP / CORS / WebSocket / SSE 排查、双 Token 刷新机制与前后端 OpenAPI 类型生成链路。
  :::
::

::u-page-section
#headline
Full-Stack Ecosystem

#title
全栈延伸与前端沉淀

#description
后端之外，保留完整的前端框架、状态管理、跨端适配与公共组件实践，支撑端到端独立交付。

#features
  :::u-page-feature
  ---
  icon: i-simple-icons-vuedotjs
  to: /vue/vue3
  ---
  #title
  Vue / Nuxt

  #description
  Vue 2/3、Nuxt SSR / 预渲染与 SEO、Vue Router、Pinia、Vuex 及 Electron 相关实践。
  :::

  :::u-page-feature
  ---
  icon: i-simple-icons-react
  to: /react/nextjs
  ---
  #title
  React / Next.js

  #description
  Next.js 预订页数据边界、运营列表 URL 状态同步与复杂排期交互性能优化。
  :::

  :::u-page-feature
  ---
  icon: i-simple-icons-javascript
  to: /js/es6
  ---
  #title
  JavaScript / TypeScript

  #description
  ES6、TypeScript 类型体操、大文件分片上传、权限控制与常用工具函数沉淀。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-palette
  to: /css/scss
  ---
  #title
  CSS 与样式工程

  #description
  SCSS、暗黑模式切换、响应式布局与常见视觉效果片段。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-smartphone
  to: /mobile/h5-app
  ---
  #title
  移动端开发

  #description
  H5 混合开发、UniApp 多端实践与 Vant 移动端适配方案。
  :::

  :::u-page-feature
  ---
  icon: i-lucide-component
  to: /components/virtualized-list
  ---
  #title
  组件与杂项记录

  #description
  虚拟列表、Web 终端、富文本、国际化与多项目常见疑难问题排查记录。
  :::
::
