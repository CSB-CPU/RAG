# AI Knowledge Hub 项目学习与开发计划

适用对象：大二升大三、已有 C/C++、数据结构、算法、数据库、操作系统基础，但缺少 Web 工程经验的学生。

项目目标：在 8 周内完成一个可部署、可演示、可写进简历的 AI 知识库 / RAG 学习助手。系统支持用户登录、文档上传、文档解析、向量检索、AI 问答、引用来源展示、历史会话、管理后台和 Docker 一键启动。

推荐技术栈：

| 模块 | 技术 |
|---|---|
| 前端 | Next.js、React、TypeScript、Tailwind CSS、shadcn/ui |
| 后端 | NestJS、Prisma、REST API |
| 数据库 | PostgreSQL、pgvector |
| 缓存/任务 | Redis、BullMQ |
| 文件存储 | MinIO 或本地文件存储 |
| AI 能力 | Embedding、RAG、Prompt Engineering、OpenAI 兼容 API |
| 部署 | Docker Compose、Vercel、Railway/Fly.io/Render、Supabase/Neon |
| 工程化 | Git、ESLint、Prettier、Jest、GitHub Actions |

## 一、最终项目形态

你最后应该交付这些东西：

1. 一个 GitHub 仓库，包含完整 README、架构图、启动说明和演示截图。
2. 一个可本地一键启动的 Docker Compose 环境。
3. 一个可在线访问的 Demo，至少前端可访问，后端和数据库可部署到云服务。
4. 一个 2-3 分钟演示视频或 GIF。
5. 一段可以直接放进简历的项目描述。
6. 一份项目复盘文档，能回答面试官的追问。

推荐仓库名：

```txt
rag-knowledge-hub
```

一句话介绍：

```txt
基于 Next.js、NestJS、PostgreSQL/pgvector 和 Redis 构建的 AI 知识库系统，支持文档上传、异步解析、向量检索和带引用来源的智能问答。
```

## 二、项目架构

```mermaid
flowchart LR
  User["用户"] --> Web["Next.js 前端"]
  Web --> API["NestJS API"]
  API --> PG["PostgreSQL + pgvector"]
  API --> Redis["Redis"]
  API --> Storage["MinIO / Local Storage"]
  Redis --> Worker["BullMQ Worker"]
  Worker --> Parser["PDF/Markdown 解析"]
  Parser --> Embed["Embedding 生成"]
  Embed --> PG
  API --> LLM["LLM API"]
```

核心流程：

1. 用户上传 PDF/Markdown/TXT。
2. 后端保存文件并创建文档记录。
3. 后端把解析任务放入 Redis 队列。
4. Worker 读取文件、切分文本、生成 embedding。
5. 向量和原文片段写入 PostgreSQL/pgvector。
6. 用户提问时，后端先做向量召回。
7. 把召回片段和问题交给大模型生成答案。
8. 前端展示答案、引用来源和历史会话。

## 三、建议目录结构

```txt
rag-knowledge-hub/
├─ apps/
│  ├─ web/
│  │  ├─ app/
│  │  ├─ components/
│  │  ├─ features/
│  │  │  ├─ auth/
│  │  │  ├─ documents/
│  │  │  ├─ chat/
│  │  │  └─ dashboard/
│  │  ├─ lib/
│  │  └─ tests/
│  └─ api/
│     ├─ src/
│     │  ├─ modules/
│     │  │  ├─ auth/
│     │  │  ├─ users/
│     │  │  ├─ documents/
│     │  │  ├─ chunks/
│     │  │  ├─ embeddings/
│     │  │  ├─ chat/
│     │  │  └─ jobs/
│     │  ├─ common/
│     │  ├─ config/
│     │  └─ main.ts
│     ├─ prisma/
│     └─ tests/
├─ packages/
│  ├─ shared/
│  └─ prompts/
├─ infra/
│  ├─ docker-compose.yml
│  ├─ postgres/
│  └─ nginx/
├─ docs/
│  ├─ architecture.md
│  ├─ database-design.md
│  ├─ api.md
│  ├─ deployment.md
│  └─ interview-notes.md
└─ README.md
```

## 四、8 周总体节奏

| 周数 | 学习重点 | 项目进度 | 最低验收标准 |
|---:|---|---|---|
| 第 1 周 | JS、TS、React、HTTP、Git | 搭建前端原型 | 能跑起来首页、登录页、文档页静态页面 |
| 第 2 周 | Next.js、组件化、表单、请求 | 完成前端主流程 UI | 能模拟登录、上传文档、进入聊天页面 |
| 第 3 周 | Node/NestJS、REST API、JWT | 后端基础服务 | 登录注册、用户信息、接口文档可用 |
| 第 4 周 | PostgreSQL、Prisma、数据库设计 | 文档模块落库 | 文档上传、列表、删除、详情可用 |
| 第 5 周 | Redis、BullMQ、异步任务 | 文档解析任务 | 上传后自动解析文本并生成 chunk |
| 第 6 周 | Embedding、pgvector、RAG | AI 问答闭环 | 能基于文档回答问题并展示引用 |
| 第 7 周 | 测试、日志、权限、异常处理 | 工程质量提升 | 有核心测试、错误处理、管理页面 |
| 第 8 周 | Docker、部署、README、简历 | 发布和包装 | Docker 一键启动、线上 Demo、简历文案完成 |

## 五、详细学习清单

### 第 1 周：Web 基础与前端入门

目标：从 C/C++ 思维切换到 Web 工程思维，知道浏览器、前端、后端、数据库之间如何协作。

学习内容：

- JavaScript 基础：变量、函数、对象、数组、异步、Promise、async/await。
- TypeScript 基础：类型、接口、泛型、联合类型、类型推导。
- HTML/CSS 基础：语义标签、Flex、Grid、响应式布局。
- React 基础：组件、props、state、事件、条件渲染、列表渲染。
- HTTP 基础：GET、POST、PUT、DELETE、状态码、Header、Cookie、Token。
- Git 基础：commit、branch、merge、pull request。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D1 | 学 JS 基础语法和异步 | 建 GitHub 仓库 | 仓库初始化 |
| D2 | 学 TypeScript 类型系统 | 配置 Next.js 项目 | 前端项目可运行 |
| D3 | 学 React 组件和状态 | 写布局组件 | 顶部导航、侧边栏 |
| D4 | 学表单和事件处理 | 写登录/注册页面 | 静态登录注册页 |
| D5 | 学 HTTP 和 REST | 写 API 请求封装 | `lib/api.ts` |
| D6 | 学 Tailwind CSS | 写文档列表页面 | 静态文档页 |
| D7 | 复盘和整理笔记 | 写 README 初稿 | 项目介绍和截图 |

第 1 周验收：

- 能解释浏览器访问一个网页时发生了什么。
- 能写出 3 个 React 组件并用 props 传值。
- 能用 TypeScript 定义用户、文档、消息类型。
- GitHub 仓库有 README 和至少 10 次有效 commit。

### 第 2 周：Next.js 前端主流程

目标：做出一个看起来像真实产品的前端，而不是几个孤立页面。

学习内容：

- Next.js App Router。
- 路由、布局、服务端组件和客户端组件。
- shadcn/ui 基础组件。
- 表单校验：react-hook-form、zod。
- 请求状态：loading、error、empty state。
- 前端鉴权：Token 保存、路由保护。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D8 | 学 App Router | 设计页面路由 | `/login`、`/documents`、`/chat` |
| D9 | 学 shadcn/ui | 搭建基础 UI | Button、Input、Dialog |
| D10 | 学表单校验 | 登录注册表单 | 有校验提示 |
| D11 | 学文件上传交互 | 上传文档弹窗 | 可选择文件 |
| D12 | 学聊天 UI | 聊天页面 | 消息气泡、输入框 |
| D13 | 学状态管理 | 前端 mock 数据 | 模拟完整流程 |
| D14 | 复盘整理 | 前端截图入 README | 前端 Demo 初版 |

第 2 周验收：

- 前端可以完整模拟：登录 -> 上传文档 -> 进入文档 -> 提问 -> 显示回答。
- 所有按钮、表单、空状态、加载状态都有基本处理。
- README 中有前端截图。

### 第 3 周：NestJS 后端与认证

目标：搭建真实后端，理解前后端如何通过 API 协作。

学习内容：

- Node.js 基础。
- NestJS Controller、Service、Module。
- DTO、Pipe、Guard、Exception Filter。
- JWT 登录认证。
- 密码哈希：bcrypt。
- 环境变量和配置管理。
- Swagger/OpenAPI 接口文档。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D15 | 学 NestJS 基础 | 创建 API 项目 | 后端可启动 |
| D16 | 学 Controller/Service | 写 health check | `/health` |
| D17 | 学 DTO 和校验 | 写注册接口 | `POST /auth/register` |
| D18 | 学 JWT | 写登录接口 | `POST /auth/login` |
| D19 | 学 Guard | 写用户信息接口 | `GET /users/me` |
| D20 | 学 Swagger | 生成接口文档 | `/api/docs` |
| D21 | 联调前后端 | 替换前端 mock | 登录闭环 |

第 3 周验收：

- 可以真实注册、登录、获取当前用户。
- 前端能保存 Token 并访问受保护接口。
- Swagger 文档可访问。
- 密码不能明文保存。

### 第 4 周：数据库与文档模块

目标：把系统从“能登录”推进到“能管理文档”。

学习内容：

- PostgreSQL 表设计。
- Prisma Schema、Migration、Client。
- 一对多关系：User -> Document。
- 文件上传：multipart/form-data。
- 文件元数据和存储路径管理。
- 基础权限：用户只能访问自己的文档。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D22 | 学 PostgreSQL 基础 | 设计 users/documents 表 | ER 图 |
| D23 | 学 Prisma | 写 schema 和 migration | 数据库迁移 |
| D24 | 学文件上传 | 写上传接口 | `POST /documents` |
| D25 | 学列表分页 | 写文档列表接口 | `GET /documents` |
| D26 | 学详情和删除 | 写详情/删除接口 | `GET/DELETE /documents/:id` |
| D27 | 前后端联调 | 接入真实文档接口 | 文档页可用 |
| D28 | 补异常处理 | 处理文件类型和大小限制 | 稳定上传 |

第 4 周验收：

- 用户能上传 PDF、Markdown、TXT。
- 用户能查看自己的文档列表。
- 用户不能访问别人的文档。
- 数据库表结构写入 `docs/database-design.md`。

### 第 5 周：异步任务与文档解析

目标：把耗时任务从 API 中拆出来，做出真实工程里的异步处理。

学习内容：

- Redis 基础。
- BullMQ 队列。
- Worker 进程。
- PDF 文本提取。
- Markdown/TXT 解析。
- 文本切分 chunk。
- 任务状态：pending、processing、completed、failed。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D29 | 学 Redis | Docker 启动 Redis | Redis 可用 |
| D30 | 学 BullMQ | 创建解析队列 | `document-parse.queue` |
| D31 | 学 Worker | 写解析 Worker | Worker 可启动 |
| D32 | 学 PDF 解析 | 提取 PDF 文本 | PDF -> text |
| D33 | 学 chunk 策略 | 文本切分并入库 | chunks 表 |
| D34 | 学任务状态 | 前端展示解析状态 | pending/completed |
| D35 | 失败重试 | 错误日志和重试 | 任务稳定性 |

第 5 周验收：

- 上传文档后不会阻塞 API。
- Worker 能自动解析文档。
- 文档有解析状态。
- 数据库中能看到 chunk 记录。

### 第 6 周：Embedding、向量检索与 RAG

目标：完成项目最核心、最有简历价值的 AI 闭环。

学习内容：

- Embedding 的基本概念。
- pgvector 安装和使用。
- 向量相似度检索。
- RAG 基本流程。
- Prompt 模板设计。
- 引用来源生成。
- 流式输出可作为加分项。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D36 | 学 Embedding | 接入 embedding API | chunk 向量化 |
| D37 | 学 pgvector | 给 chunks 加 vector 字段 | 向量入库 |
| D38 | 学相似度搜索 | 实现 topK 召回 | `searchSimilarChunks` |
| D39 | 学 RAG Prompt | 写问答接口 | `POST /chat` |
| D40 | 学引用来源 | 返回引用片段 | answers + citations |
| D41 | 前端联调 | 聊天页接真实接口 | 可问答 |
| D42 | 优化准确性 | 调 chunk 大小和 prompt | 回答更稳定 |

第 6 周验收：

- 用户上传一份文档后，可以围绕文档提问。
- AI 回答必须带引用来源。
- 引用来源能定位到文档片段。
- README 中解释 RAG 流程。

### 第 7 周：工程质量与管理后台

目标：让项目从“能跑”变成“像真实工程”。

学习内容：

- 单元测试和集成测试。
- 日志和错误处理。
- 权限设计。
- 管理后台设计。
- API 限流。
- 基础安全：文件校验、Token 过期、异常隐藏。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D43 | 学 Jest | 写 auth 测试 | 登录注册测试 |
| D44 | 学 e2e 测试 | 写文档接口测试 | 文档模块测试 |
| D45 | 学日志 | 接入请求日志 | 日志可读 |
| D46 | 学权限 | 管理员角色 | admin 字段 |
| D47 | 管理后台 | 文档/用户管理页 | admin 页面 |
| D48 | 学限流 | 登录和聊天限流 | 防滥用 |
| D49 | 修 bug | 全流程回归测试 | 稳定版本 |

第 7 周验收：

- 至少 10 个后端测试。
- 有统一错误格式。
- 有管理员页面。
- 能解释项目做了哪些安全限制。

### 第 8 周：部署、包装与简历

目标：把项目包装成“面试官能看懂、能试用、能追问”的作品。

学习内容：

- Dockerfile。
- Docker Compose。
- 环境变量。
- 前后端部署。
- README 写法。
- 项目演示和简历表达。

每日安排：

| 天 | 学习任务 | 项目任务 | 产出 |
|---:|---|---|---|
| D50 | 学 Dockerfile | 写 web/api Dockerfile | 镜像可构建 |
| D51 | 学 Compose | 编排 Postgres/Redis/API/Web | 一键启动 |
| D52 | 学云部署 | 部署数据库和后端 | 后端在线 |
| D53 | 学 Vercel | 部署前端 | 前端在线 |
| D54 | 写 README | 完善截图、架构图、启动说明 | README 完整 |
| D55 | 录演示 | 录制 2-3 分钟视频/GIF | 演示材料 |
| D56 | 写简历 | 打磨项目描述和面试问答 | 可投递版本 |

第 8 周验收：

- 本地 `docker compose up` 可以启动主要服务。
- GitHub README 有：项目介绍、技术栈、架构图、功能截图、启动方式、环境变量说明。
- 有线上 Demo 或录屏。
- 有最终简历描述。

## 六、按时间的项目完成进度

### 版本路线图

| 时间 | 版本 | 功能范围 | 状态定义 |
|---|---|---|---|
| 第 1 周末 | v0.1 | 前端静态原型 | 页面完整、无真实数据 |
| 第 2 周末 | v0.2 | 前端 mock 闭环 | 能模拟完整使用流程 |
| 第 3 周末 | v0.3 | 认证系统 | 注册、登录、Token、用户信息 |
| 第 4 周末 | v0.4 | 文档管理 | 上传、列表、详情、删除 |
| 第 5 周末 | v0.5 | 文档解析 | Redis 队列、Worker、chunk 入库 |
| 第 6 周末 | v0.6 | RAG 问答 | 向量检索、AI 回答、引用来源 |
| 第 7 周末 | v0.7 | 工程增强 | 测试、日志、权限、管理后台 |
| 第 8 周末 | v1.0 | 可展示版本 | Docker、部署、README、简历 |

### 每周 GitHub 产出要求

| 周数 | Commit 数 | 文档 | 可演示内容 |
|---:|---:|---|---|
| 第 1 周 | 10+ | README 初稿 | 前端页面截图 |
| 第 2 周 | 10+ | 前端页面说明 | mock 使用流程 |
| 第 3 周 | 8+ | API 文档 | 登录注册接口 |
| 第 4 周 | 8+ | 数据库设计 | 文档上传列表 |
| 第 5 周 | 8+ | 任务队列设计 | 文档解析状态 |
| 第 6 周 | 8+ | RAG 流程说明 | 文档问答 |
| 第 7 周 | 6+ | 测试说明 | 管理后台 |
| 第 8 周 | 6+ | 部署说明、复盘 | 线上 Demo/录屏 |

## 七、每日固定学习节奏

如果每天有 4 小时：

| 时间 | 内容 |
|---|---|
| 30 分钟 | 复习昨天代码和笔记 |
| 60 分钟 | 学当天新知识 |
| 120 分钟 | 写项目代码 |
| 30 分钟 | 调试、commit、写日报 |

如果每天有 6 小时：

| 时间 | 内容 |
|---|---|
| 40 分钟 | 复习和整理 issue |
| 90 分钟 | 学新技术 |
| 210 分钟 | 项目实现 |
| 40 分钟 | 测试和重构 |
| 20 分钟 | 写文档和 commit |

每日结束必须完成：

1. 至少 1 次 commit。
2. 记录今天学了什么。
3. 记录今天解决了什么 bug。
4. 记录明天第一件事做什么。

## 八、数据库初版设计

```txt
users
- id
- email
- password_hash
- name
- role
- created_at
- updated_at

documents
- id
- user_id
- title
- file_name
- file_type
- file_size
- storage_path
- parse_status
- error_message
- created_at
- updated_at

document_chunks
- id
- document_id
- content
- chunk_index
- token_count
- embedding
- created_at

chat_sessions
- id
- user_id
- title
- created_at
- updated_at

chat_messages
- id
- session_id
- role
- content
- created_at

message_citations
- id
- message_id
- document_id
- chunk_id
- quote
- score
```

## 九、接口清单

认证：

```txt
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout
GET  /users/me
```

文档：

```txt
POST   /documents
GET    /documents
GET    /documents/:id
DELETE /documents/:id
GET    /documents/:id/chunks
POST   /documents/:id/reparse
```

聊天：

```txt
POST /chat/sessions
GET  /chat/sessions
GET  /chat/sessions/:id
POST /chat/sessions/:id/messages
```

管理后台：

```txt
GET /admin/users
GET /admin/documents
GET /admin/jobs
```

## 十、面试官可能追问

你需要能回答这些问题：

1. 为什么文档解析要用异步队列？
2. 为什么不用 MySQL，而选择 PostgreSQL + pgvector？
3. chunk 大小如何选择？
4. RAG 和直接把全文塞给大模型有什么区别？
5. 如果用户上传 1000 份文档，系统瓶颈在哪里？
6. 如何防止用户访问别人的文档？
7. 如果 embedding API 调用失败怎么办？
8. 如何降低大模型调用成本？
9. Docker Compose 里有哪些服务？它们怎么通信？
10. 你的项目做了哪些测试？

## 十一、简历描述模板

简洁版：

```txt
AI 知识库系统 | Next.js, NestJS, PostgreSQL/pgvector, Redis, Docker
- 构建支持文档上传、异步解析、向量检索和带引用来源问答的 RAG 知识库系统。
- 使用 Redis + BullMQ 实现 PDF/Markdown 文档解析任务队列，将文本切分为 chunks 后写入 PostgreSQL/pgvector。
- 设计 JWT 认证、文档权限校验、聊天历史和引用来源追踪，并通过 Docker Compose 完成多服务一键启动。
```

加强版：

```txt
AI Knowledge Hub：面向课程资料和技术文档的 RAG 知识库系统
- 使用 Next.js + TypeScript 实现文档管理、聊天问答、引用来源展示和管理后台，完成登录态、空状态、加载态和错误态处理。
- 基于 NestJS 设计认证、文档、解析任务、向量检索和聊天模块，使用 PostgreSQL/pgvector 存储文档片段向量，Redis + BullMQ 处理异步解析任务。
- 实现 PDF/Markdown/TXT 文档上传、chunk 切分、embedding 生成、topK 语义召回和 Prompt 组装，使回答能够附带来源片段。
- 编写核心接口测试、Swagger 文档和 Docker Compose 部署配置，沉淀架构说明、数据库设计和项目复盘文档。
```

## 十二、推荐学习资源

基础：

- JavaScript：https://javascript.info/
- TypeScript：https://www.typescriptlang.org/docs/
- React：https://react.dev/
- Next.js：https://nextjs.org/docs

后端：

- NestJS：https://docs.nestjs.com/
- Prisma：https://www.prisma.io/docs
- PostgreSQL：https://www.postgresql.org/docs/
- Redis：https://redis.io/docs/latest/

AI 工程：

- pgvector：https://github.com/pgvector/pgvector
- OpenAI API：https://platform.openai.com/docs
- LangChain JS：https://js.langchain.com/docs/

部署与工程化：

- Docker：https://docs.docker.com/
- GitHub Actions：https://docs.github.com/actions
- Vercel：https://vercel.com/docs

## 十三、最低完成版与高分完成版

最低完成版：

1. 登录注册。
2. 文档上传。
3. 文档解析。
4. 基于文档问答。
5. 引用来源展示。
6. Docker Compose 本地启动。
7. README 完整。

高分完成版：

1. 流式输出。
2. 多文档知识库。
3. 文档权限共享。
4. 管理后台。
5. 调用成本统计。
6. 测试覆盖核心模块。
7. 线上 Demo。
8. 演示视频。

如果时间紧，优先保证最低完成版。一个完成度高、能演示、能讲清楚的项目，比三个半成品项目更有用。
