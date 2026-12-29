---
title: "GPU 記憶體系統協同模擬"
heroTitle: "觀測 GPU |記憶體系統"
cardTitle: "GPU 架構與模擬"
description: "一個 L2 快取觀測器：在三組軌跡重播比較中，模擬週期數、指令數與輸出皆維持不變。"
order: 2
year: "2026 年 4 月至今"
category: "大學部研究 · 復旦大學"
tags: ["GPU", "GPGPU-Sim", "記憶體系統"]
image: /images/research/gpu-simulation.webp
imageAlt: "GPU 硬體及其記憶體系統的示意插圖。"
status: "PR 審查中 · #151"
statusChecked: "2026-11-04"
role: "L2 觀測器的設計與實作"
resources:
  - title: "L2 快取觀測器 · PR 151"
    url: https://github.com/accel-sim/gpgpu-sim_distribution/pull/151
  - title: "觀測器介面與事件語意"
    url: https://github.com/accel-sim/gpgpu-sim_distribution/blob/2beb8a461c50918caa2475b9c2075a1a73ec8934/doc/l2-cache-observer.md
sections:
  - id: contribution
    title: "可選用的|快取事件介面"
    paragraphs:
      - "我為 GPGPU-Sim 設計並實作了一個可選用的回呼介面，用來觀測被接受的 L2 存取。使用端可以為每個模擬器實例註冊一個觀測器來蒐集快取活動，而不必在模擬器中加入特定工具的計數器或相依套件。我也加入了註冊檢查、定向快取測試與使用文件，讓整合時有明確的事件約定可依循。"
  - id: method
    title: "一次被接受的存取，|一個事件"
    paragraphs:
      - "註冊回呼後，每當 L2 的 data_cache::access() 路徑接受一次呼叫，觀測器會在原生統計更新之後回報。事件包含原始存取位址、請求的中繼資料、存取類型與統計狀態。GPU 週期與快取呼叫各有獨立的時間戳記，保留兩種時序脈絡。狀態沿用 select_stats_status() 的結果，與模擬器自身的統計相同。"
  - id: validation
    title: "三組重播，|結果不變"
    paragraphs:
      - "我以三種組態重播了 Rodinia backprop 4096 的 SASS 軌跡：未修改的模擬器、未註冊觀測器的候選版本，以及掛接觀測器的候選版本。三者都完成了兩個 kernel，週期與指令總數相同，正規化輸出一致。在這次重播中，觀測器呈現了被接受的 L2 存取，同時維持模擬器所回報的行為不變。"
      - "針對正式快取程式碼的定向測試，還涵蓋了等待中命中、區段未命中、拒絕與重試、位址變更、寫入配置、非全域存取類型與註冊錯誤。10 份原生行為摘要與未修改的 dev 分支一致，並且在掛接觀測器時與取消註冊之後都維持不變。"
  - id: outcome
    title: "公開的|模擬器貢獻"
    paragraphs:
      - "我將觀測器、相關文件與可選擇啟用的測試，以 PR #151 提交到 Accel-Sim 的 GPGPU-Sim 儲存庫。該 PR 目前正在等待審查。"
---

比較記憶體系統時，需要時序與計數語意都精確的事件。在復旦大學一個比較 C++ GPU 模型與 RTL 的專案中，我為 GPGPU-Sim 打造了一個可選用的 L2 快取觀測器。它透過小型的回呼介面提供被接受的存取，並讓每個事件都能追溯到模擬器的原生統計。
