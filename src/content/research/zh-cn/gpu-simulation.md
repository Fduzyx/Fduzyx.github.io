---
title: "GPU 存储系统协同仿真"
heroTitle: "观测 GPU |存储系统"
cardTitle: "GPU 架构与模拟"
description: "一个 L2 缓存观测器：在三组轨迹重放对比中，模拟周期数、指令数和输出均保持不变。"
order: 2
year: "2026 年 4 月至今"
category: "本科生科研 · 复旦大学"
tags: ["GPU", "GPGPU-Sim", "存储系统"]
image: /images/research/gpu-simulation.webp
imageAlt: "GPU 硬件及其存储系统的示意插图。"
status: "PR 审阅中 · #151"
statusChecked: "2026-11-04"
role: "L2 观测器的设计与实现"
resources:
  - title: "L2 缓存观测器 · PR 151"
    url: https://github.com/accel-sim/gpgpu-sim_distribution/pull/151
  - title: "观测器接口与事件语义"
    url: https://github.com/accel-sim/gpgpu-sim_distribution/blob/2beb8a461c50918caa2475b9c2075a1a73ec8934/doc/l2-cache-observer.md
sections:
  - id: contribution
    title: "可选的|缓存事件接口"
    paragraphs:
      - "我为 GPGPU-Sim 设计并实现了一个可选的回调接口，用于观测被接受的 L2 访问。使用方可以为每个模拟器实例注册一个观测器来收集缓存活动，而不必在模拟器中加入特定工具的计数器或依赖。我还加入了注册检查、定向缓存测试和使用文档，让集成方有明确的事件约定可依。"
  - id: method
    title: "一次被接受的访问，|一个事件"
    paragraphs:
      - "注册回调后，每当 L2 的 data_cache::access() 路径接受一次调用，观测器会在原生统计更新之后上报。事件包含原始访问地址、请求元数据、访问类型和统计状态。GPU 周期与缓存调用各有独立的时间戳，保留两种时序语境。状态沿用 select_stats_status() 的结果，与模拟器自身的统计相同。"
  - id: validation
    title: "三组重放，|结果不变"
    paragraphs:
      - "我用三种配置重放了 Rodinia backprop 4096 的 SASS 轨迹：未修改的模拟器、未注册观测器的候选版本，以及挂接观测器的候选版本。三者都完成了两个 kernel，周期和指令总数相同，归一化输出一致。在这次重放中，观测器暴露了被接受的 L2 访问，同时保持模拟器报告的行为不变。"
      - "针对生产缓存代码的定向测试还覆盖了挂起命中、扇区未命中、拒绝与重试、地址变更、写分配、非全局访问类型和注册错误。10 份原生行为摘要与未修改的 dev 分支一致，并且在挂接观测器时和注销之后都保持不变。"
  - id: outcome
    title: "公开的|模拟器贡献"
    paragraphs:
      - "我把观测器、相应文档和可选启用的测试，以 PR #151 提交到 Accel-Sim 的 GPGPU-Sim 仓库。该 PR 目前正在等待审阅。"
---

比较存储系统，需要时序和计数语义都精确的事件。在复旦大学一个对比 C++ GPU 模型与 RTL 的项目中，我为 GPGPU-Sim 构建了一个可选的 L2 缓存观测器。它通过一个小型回调接口给出被接受的访问，并让每个事件都能追溯到模拟器的原生统计。
