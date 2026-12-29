---
title: "Model2GDS — 可复现的脉动阵列设计"
heroTitle: "从模型预测|到布线完成的阵列"
cardTitle: "Model2GDS |与芯片设计"
description: "我的 ISSCC 2027 Code-a-Chip 个人项目：441 项模型与 RTL 对比中，数值和周期数全部一致。"
order: 3
year: "2026 年 10–11 月"
category: "个人项目 · ISSCC 2027 Code-a-Chip"
tags: ["模型到 RTL", "脉动阵列", "EDA"]
image: /images/research/model2gds.webp
imageAlt: "Model2GDS 4×4 脉动阵列布线视图的局部。"
status: "已合并到 Code-a-Chip 官方仓库"
statusChecked: "2026-11-04"
role: "个人项目作者"
resources:
  - title: "打开 notebook"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/blob/main/ISSCC27/submitted_notebooks/Model2GDS/Model2GDS.ipynb
  - title: "官方贡献 · PR 205"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/pull/205
  - title: "项目 notebook 及支撑文件"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/tree/main/ISSCC27/submitted_notebooks/Model2GDS
sections:
  - id: contribution
    title: "从模型到 RTL 的|可执行路径"
    paragraphs:
      - "Model2GDS 是我的 ISSCC 2027 Code-a-Chip 个人项目。我开发了相互独立的数值模型和 token 周期模型、参数化的 SystemVerilog RTL 以及验证流程，并在一个可执行的 notebook 中把它们连接起来。读者可以从保存的输入和 RTL 观测出发，经过解析器和结构化结果，一直重放到这里展示的图。物理实现使用现有的开源 RTL-to-GDS 工具链。"
  - id: validation
    title: "三种阵列规模，|结果完全一致"
    paragraphs:
      - "数值模型检查矩阵乘法的结果；token 周期模型以时钟上升沿计数来预测完成时间。在 2×2、4×4 和 8×8 阵列的全部 441 次测试运行中，两个模型都与记录的 RTL 结果吻合，最大绝对周期差为零。这些检查让阵列的算术结果和完成时序都可以独立复现。"
  - id: physical
    title: "完成布线的 |2×2 与 4×4 阵列"
    paragraphs:
      - "我用开源的 RTL-to-GDS 流程，在 SKY130 工艺上以 20 ns 时钟为目标实现了 2×2 和 4×4 阵列。下方的布线视图和面积数据都来自这次实现研究。它的流程配方、指标提取和保存的物理设计记录都收录在 notebook 的补充材料中，读者可以把每个报告的数值追溯到来源。"
  - id: outcome
    title: "已合并到 |IEEE SSCS |Code-a-Chip"
    paragraphs:
      - "IEEE SSCS 通过 PR #205 将 Model2GDS 合并到 Code-a-Chip 官方仓库。notebook、RTL、验证用例、保存的结果和复现说明，都可以在 ISSCC 2027 的提交目录中找到。"
---

Model2GDS 是我的 ISSCC 2027 Code-a-Chip 个人项目，现已合并到 IEEE SSCS 官方仓库。我搭建了一条可执行的路径，从相互独立的数值模型和 token 周期模型，一直连到三种脉动阵列规模下记录的 RTL 行为。notebook 还把布线完成的 2×2 和 4×4 实现，与它们的物理设计记录和面积估计对应起来。
