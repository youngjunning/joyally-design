/** shadcn/ui AI Elements are copyable patterns, not registry components. */
export const aiPatterns = [
  { slug: "chain-of-thought", name: "Chain of Thought", label: "思路轨迹", use: "折叠查看 Agent 已完成的步骤", bases: ["Trace", "Code Block", "Badge"] },
  { slug: "chat", name: "Chat", label: "会话", use: "把消息和输入组织成一段对话", bases: ["Message Scroller", "Message", "Bubble", "Input Group"] },
  { slug: "checkpoint", name: "Checkpoint", label: "检查点", use: "标出可以返回的会话节点", bases: ["Trace", "Button"] },
  { slug: "confirmation", name: "Confirmation", label: "操作确认", use: "在工具执行前取得批准或拒绝", bases: ["Trace", "Button"] },
  { slug: "context", name: "Context", label: "上下文", use: "展示上下文窗口使用量", bases: ["Progress", "Tooltip"] },
  { slug: "file-tree", name: "File Tree", label: "文件树", use: "按目录查看 Agent 修改的文件", bases: ["Collapsible", "Trace"] },
  { slug: "inline-citation", name: "Inline Citation", label: "行内引用", use: "在句子中悬停查看来源", bases: ["Hover Card"] },
  { slug: "message", name: "Message", label: "消息回合", use: "区分提问与含操作的回复", bases: ["Message", "Bubble", "Trace"] },
  { slug: "model-selector", name: "Model Selector", label: "模型选择", use: "分别选择模型和思考强度", bases: ["Dropdown Menu"] },
  { slug: "plan", name: "Plan", label: "执行计划", use: "显示步骤和当前进度", bases: ["Trace", "Progress"] },
  { slug: "prompt-input", name: "Prompt Input", label: "提示输入", use: "输入消息、附加文件和发送", bases: ["Input Group", "Attachment", "Dropdown Menu"] },
  { slug: "queue", name: "Queue", label: "任务队列", use: "分开展示待办与已完成事项", bases: ["Trace", "Badge"] },
  { slug: "reasoning", name: "Reasoning", label: "推理过程", use: "逐步展开 Agent 的处理中信息", bases: ["Trace"] },
  { slug: "sources", name: "Sources", label: "来源", use: "列出回答引用的链接", bases: ["Trace", "Hover Card"] },
  { slug: "stack-trace", name: "Stack Trace", label: "错误堆栈", use: "展示失败的工具调用与堆栈", bases: ["Trace", "Code Block"] },
  { slug: "subagent", name: "Subagent", label: "子任务 Agent", use: "展示委派任务的步骤与结果", bases: ["Trace", "Badge"] },
  { slug: "suggestion", name: "Suggestion", label: "建议问题", use: "一键填入可继续追问的问题", bases: ["Button"] },
  { slug: "task", name: "Task", label: "任务步骤", use: "按执行顺序显示 Agent 行动", bases: ["Trace"] },
  { slug: "terminal", name: "Terminal", label: "终端输出", use: "显示命令及输出", bases: ["Code Block", "Trace"] },
  { slug: "test-results", name: "Test Results", label: "测试结果", use: "展示测试套件及失败项", bases: ["Trace", "Badge", "Code Block"] },
  { slug: "tool", name: "Tool", label: "工具调用", use: "展开工具输入与输出", bases: ["Trace", "Code Block"] },
] as const

export type AiPatternSlug = (typeof aiPatterns)[number]["slug"]
export const aiPatternUrl = (slug: AiPatternSlug) => `https://ui.shadcn.com/docs/ai-elements/base/${slug}`
