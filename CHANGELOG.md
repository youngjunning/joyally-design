# Joyally Design 更新记录

## 未发布

新增浅色 App 层次指令，把淡彩分组、操作聚焦、任务分区、内容优先和调节有序写成可复用的 VibeCoding 设计与验收约束。

## Web 下拉验收

普通截图提示可见原生下拉，`--gates` 默认拦截，保留 `--admin-controls` 单项检查。任务生成器、交互案例和离线样例使用共享选择器或直接展示少量选项。

## v0.1.0

本仓开始独立发布。完整变更按版本保存在 [GitHub Releases](https://github.com/youngjunning/joyally-design/releases)。同一仓库的技能共用仓库版本，许可与安装路径保持原约定。

`main` 校验通过后串行发布。沿用 [Joyally Skills 的版本规则](https://github.com/youngjunning/joyally-skills/tree/v9.2.0#版本与发布)，破坏性变更升主版本，`feat:` 升次版本，其他提交升补丁版本。若只有标签，重跑原工作流补发，不移动旧标签。统一目录可以继续选用已验证的旧版。
