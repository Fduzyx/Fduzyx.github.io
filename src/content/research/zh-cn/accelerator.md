---
title: "加速器模拟中的读取轨迹一致性"
heroTitle: "让每次读取|都能追溯到内存"
cardTitle: "SCALE-Sim 的|读取轨迹一致性"
description: "把每次已服务的读取追溯到对应的 DRAM 传输，并考察测量窗口如何改变数据流排名。"
order: 1
year: "2026"
category: "复旦 FDUROP 曦源项目"
tags: ["SCALE-Sim", "数据流", "验证"]
image: /images/research/accelerator.webp
imageAlt: "加速器裸片的示意插图。"
status: "会议论文 · ICICM 2026"
statusChecked: "2026-11-04"
role: "研究负责人 · 三人学生团队"
resources:
  - title: "实验室公告"
    url: https://krz.engineer/news/#icicm-best-presentation-2026
  - title: "课题组论文列表"
    url: https://krz.engineer/publications/#paper-C68
  - title: "SCALE-Sim 模拟器"
    url: https://github.com/scalesim-project/SCALE-Sim
  - title: "朱可人教授 · CODA Lab"
    url: https://krz.engineer/keren/
sections:
  - id: contribution
    title: "从读取轨迹|到数据流比较"
    paragraphs:
      - "我在复旦 FDUROP 曦源项目中带领一支三人学生团队，由朱可人教授（CODA Lab）指导。我们为 SCALE-Sim 开发了传输级的一致性检查，并在 8×8 阵列上评估了 MobileNet V1 和 DS-CNN-S 中的 17 种层形状，采用输出固定（output-stationary）、权重固定（weight-stationary）和输入固定（input-stationary）三种数据流。"
  - id: method
    title: "检查读取，|解释假命中"
    paragraphs:
      - "观测器跟踪预取、回填、命中查询和读取服务，并保持它们的参数、返回值和模拟时序不变。对每个被请求的地址，它检查三点：确实生成过对应的传输；记录到的最早完成时间不晚于读取返回时间；返回时间满足所配置的命中延迟。"
      - "受控探针实验找出了假命中（false hit）背后的两种机制。其一，空槽位会占用预取调度中的位置，使首次传输覆盖的地址变少。其二，命中逻辑会把预算向上取整到整组的非空项，因而可能扩大被报告为命中的集合。全部 27 个探针的结果，都与基于传输的参考结果和预测的命中预算一致。"
  - id: findings
    title: "读取轨迹|揭示了什么"
    paragraphs:
      - "全部 612 次运行均正常完成。读取因果性检查发现，459 个缓冲区受限的配置中有 333 个存在违例；153 个大缓冲区对照配置全部通过。这些检查揭示了模拟器的读取路径，与它所记录的传输或服务时间之间的不一致。"
      - "为考察操作数容纳边界，我们围绕一个最小容量运行了 150 个配置，这个容量刚好能容纳每层全部不重复的输入和权重。在达到或超过该边界的 102 个配置中，有 9 个未通过检查，且全部是权重固定。它们的操作数能放进当前使用的半个缓冲区，但首次传输仍漏掉了一些被命中逻辑报告为已驻留的地址。"
      - "在 MN conv0 中，当每个操作数的缓冲区为 216 Ki 字时，WS 命中逻辑报告有 110,592 个输入地址已驻留。首次传输只覆盖了 102,921 个不同的地址，留下 7,671 个假命中地址。它的调度前缀为 110,592 个槽位，短于覆盖全部所需输入地址的 131,052 个槽位。"
  - id: outcome
    title: "在 ICICM 2026 |作口头报告"
    paragraphs:
      - "2026 年 10 月 17 日，我在西安举行的 ICICM 2026 上报告了这项研究，口头报告获得最佳报告奖（分会场）。"
---

基于轨迹的存储研究，依赖加速器模拟器生成的 DRAM 请求。如果一次已服务的读取没有对应的传输，重放时就会漏掉一部分内存流量。我们在 SCALE-Sim 中检查了这种对应关系，再用通过本研究准入检查的配置，比较了两种测量窗口下的数据流排名。
