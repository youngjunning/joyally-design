# 铅笔稿主题

[Sketchbook UI 的原始样张](https://github.com/SarthakRawat-1/sketchbook-ui/blob/1377765abf1f67afb72b05104b6d1946e9136cc1/public/hero.png)把暖纸、石墨轮廓和小幅笔迹集中到标题与操作。项目采用 [MIT 许可](https://github.com/SarthakRawat-1/sketchbook-ui/blob/1377765abf1f67afb72b05104b6d1946e9136cc1/LICENSE.md)。Joyally Design 借用这三个视觉线索，用自己的 CSS、组件和内容组织校样页面。

- **首屏**以朱红页边分隔文字与校样。方格只出现在样张和预览台外缘，正文保留系统字体与实色纸面。窄屏按标题、操作、校样的顺序阅读。
- **组件目录**把分类和明暗控制集中到左侧索引，条目按分类纵向排布。窄屏把索引放回内容上方，分类链接仍跳转到相同条目。
- **操作**采用墨蓝、略不对称的轮廓和短硬阴影。按下时收起阴影，焦点用独立朱红描边。成功、警告、错误与信息沿用 Joyally 组件状态，配合文字和图标。
- **明暗**浅色用暖纸与石墨，深色用炭灰纸面与浅墨蓝。明暗各自映射正文、次级文字、操作、输入、焦点和反馈角色。浮层共用相同语义取值。

从[主题卡片](https://joyally-design.youngjunning.com/themes/#scene-pencil-draft)打开组件预览，或在页头选择「铅笔稿」。[运行时主题样式](../website/app/%28site%29/pencil-draft.css)是当前 Web token 与布局的事实源。复用时保持现有组件的键盘语义，并检查目录、表单、弹窗和窄屏。
