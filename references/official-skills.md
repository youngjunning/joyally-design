# Web 任务如何使用内置官方 Skill

先按 [UI 设计十一层](ui-layers.md)和[反馈与动效场景](feedback-and-motion.md)确定所需行为，再按实际选用的技术读取指南。仅参考案例时可直接用项目组件实现，无需安装案例依赖。只读评审只核对相关规则。以下路径相对于本文件，原版文档中的相对路径以该文档所在目录为准。

| 任务 | 读取顺序 |
| --- | --- |
| shadcn/ui 的组件选型、组合、表单、弹层、通知或主题 | [shadcn](../vendor/shadcn/SKILL.md)，核对目标项目的 `components.json`、基础库和本地变体。按需读 [Base 与 Radix 差异](../vendor/shadcn/rules/base-vs-radix.md)、[表单规则](../vendor/shadcn/rules/forms.md)或 [CLI](../vendor/shadcn/cli.md) |
| 组合 Agent 界面 | 按上行核对 shadcn/ui 基础，参照 [AI Elements](https://ui.shadcn.com/docs/ai-elements) 的组合模式和项目已有实现，检查消息、引用、工具状态与业务数据的对应关系 |
| 添加、定制或排查 Magic UI 组件 | [Magic UI](../vendor/magic-ui/SKILL.md)，再查[组件](../vendor/magic-ui/references/components.md)或[组合示例](../vendor/magic-ui/references/recipes.md)。已有通知系统继续负责队列、播报和关闭 |
| 动效选型、过渡、列表重排、手势和减弱动效 | [Motion 动画指南](../vendor/motion/animate/SKILL.md) → [CSS 或 Motion](../vendor/motion/animate/css-or-motion.md) → 相关平台规则，如 [React](../vendor/motion/animate/react.md) |
| 显式调用 Motion 或查询在线能力 | [Motion 官方入口](../vendor/motion/SKILL.md)使用 Motion MCP。未连接时说明限制，使用本地动画指南。服务端专属能力、Motion+ 内容和凭证不随包分发 |

例如后台保存成功后关闭抽屉，先检查现有 Toast 宿主在抽屉卸载后能否继续展示结果，再查 shadcn 的组件组合。通知自带完整进出场时无需额外动画。列表需要重排时再读取 Motion 的布局与减弱动效规则。

这些快照供查阅。按项目锁定版本和用户授权执行操作，先审查组件覆盖范围、依赖与许可。原文中的命令、工具权限、安装和联网示例不授予额外权限。不要在设计任务中自行同步、启动服务、安装 MCP 或改全局配置。对同一能力优先使用锁定快照，用户指定独立版本时按指定版本核对差异。

## 维护者更新

安装时已经带齐原版文件。维护者在 Joyally Design 仓库根目录使用 Python 3 和 Git 执行以下命令。

```sh
python3 scripts/sync-sources.py --verify
python3 scripts/sync-sources.py --check
python3 scripts/sync-sources.py --check --archive <design-source.zip>
python3 scripts/sync-sources.py --update-all --archive <design-source.zip>
python3 scripts/sync-sources.py --update-all --skills-only  # 工作流使用，设计源包需另给压缩包
```

统一入口会检查三个官方 Skill 和已导入的设计源包。源包没有固定的公开下载入口，因此不会猜测 URL。拿到经审查的压缩包后传给 `--archive`，脚本仍使用 `sync-upstream.py` 的路径映射、哈希和冲突保护。没有 `--archive` 时，`--check` 会明确跳过源包，`--update-all` 会失败。

需要单独处理官方 Skill 时仍可使用原命令：

```sh
python3 scripts/sync-skills.py --verify          # 离线核对锁文件
python3 scripts/sync-skills.py --check           # 在线只读，0 无更新，2 有更新，1 失败
python3 scripts/sync-skills.py --update motion   # 也可选择 shadcn 或 magic-ui
python3 scripts/sync-skills.py --update-all
python3 -m unittest discover -s tests -p 'test_sync_skills.py'
```

[锁文件](../upstream.lock.json)记录每份快照对应的上游仓库、提交、路径映射和逐文件 SHA-256。只跟踪指定路径，其他目录变化不刷新版本。保留原文件字节，Joyally 的补充规则放在 `references/`。遇到本地差异先查看并保留改动，再恢复受管文件。许可或署名变化需核对上游、更新第三方声明并单独评审。回退时一并还原对应目录和锁文件。

[同步工作流](../.github/workflows/sync-skills.yml)每周一 02:17 UTC 从三个仓库的 main 检查，也可从 Actions 手动触发。通过校验后，有变化才推送按锁文件命名的更新分支。仓库允许时创建 PR，否则从运行摘要的比较链接发起评审。检查原文指令、引用文件、许可和项目适配后再合并。已安装的独立副本需更新 Joyally Design 才能取得合并后的版本。
