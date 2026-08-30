export const documents = [
  {
    id: "doc-001",
    title: "操作系统：进程与线程",
    type: "pdf",
    size: "2.4 MB",
    updatedAt: "今天 09:42",
    status: "ready",
    chunks: 128,
  },
  {
    id: "doc-002",
    title: "RAG 应用设计笔记",
    type: "md",
    size: "48 KB",
    updatedAt: "昨天 18:20",
    status: "ready",
    chunks: 64,
  },
  {
    id: "doc-003",
    title: "数据库系统原理复习",
    type: "pdf",
    size: "5.1 MB",
    updatedAt: "8 月 28 日",
    status: "processing",
    chunks: 0,
  },
  {
    id: "doc-004",
    title: "分布式系统阅读清单",
    type: "txt",
    size: "16 KB",
    updatedAt: "8 月 27 日",
    status: "waiting",
    chunks: 0,
  },
];

export const activities = [
  { id: "activity-1", action: "完成解析", target: "操作系统：进程与线程", time: "12 分钟前", icon: "check" },
  { id: "activity-2", action: "上传文档", target: "数据库系统原理复习", time: "昨天 18:20", icon: "upload" },
  { id: "activity-3", action: "发起提问", target: "什么是向量检索？", time: "昨天 16:08", icon: "chat" },
];

export const initialAnswer = {
  question: "什么是 RAG？它为什么适合知识库问答？",
  answer:
    "RAG（Retrieval-Augmented Generation）是一种先检索、再生成的问答方式。系统会先从知识库中找到与问题最相关的内容，再把这些内容交给模型生成回答。这样既能利用外部文档保持信息新鲜，也能通过引用来源让回答更容易核验。",
  citations: [
    { title: "RAG 应用设计笔记", detail: "第 2 节 · 检索增强生成", mark: "01" },
    { title: "AI 知识库项目学习计划", detail: "第 6 周 · 向量检索与 RAG", mark: "02" },
  ],
};

export const mockUser = {
  name: "林晓",
  email: "lin.xiao@university.edu",
};
