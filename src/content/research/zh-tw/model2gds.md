---
title: "Model2GDS — 可重現的脈動陣列設計"
heroTitle: "從模型預測|到完成繞線的陣列"
cardTitle: "Model2GDS |與晶片設計"
description: "我的 ISSCC 2027 Code-a-Chip 個人專案：441 項模型與 RTL 比對中，數值與週期數全部一致。"
order: 3
year: "2026 年 10–11 月"
category: "個人專案 · ISSCC 2027 Code-a-Chip"
tags: ["模型到 RTL", "脈動陣列", "EDA"]
image: /images/research/model2gds.webp
imageAlt: "Model2GDS 4×4 脈動陣列繞線視圖的局部。"
status: "已合併到 Code-a-Chip 官方儲存庫"
statusChecked: "2026-11-04"
role: "個人專案作者"
resources:
  - title: "開啟 notebook"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/blob/main/ISSCC27/submitted_notebooks/Model2GDS/Model2GDS.ipynb
  - title: "官方貢獻 · PR 205"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/pull/205
  - title: "專案 notebook 與支援檔案"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/tree/main/ISSCC27/submitted_notebooks/Model2GDS
sections:
  - id: contribution
    title: "從模型到 RTL 的|可執行路徑"
    paragraphs:
      - "Model2GDS 是我的 ISSCC 2027 Code-a-Chip 個人專案。我開發了彼此獨立的數值模型與 token 週期模型、參數化的 SystemVerilog RTL 以及驗證流程，並在一個可執行的 notebook 中將它們串接起來。讀者可以從保存的輸入與 RTL 觀測出發，經過解析器與結構化結果，一路重播到這裡呈現的圖。實體實作使用現有的開源 RTL-to-GDS 工具鏈。"
  - id: validation
    title: "三種陣列規模，|結果完全一致"
    paragraphs:
      - "數值模型檢查矩陣乘法的結果；token 週期模型以時脈上升緣計數來預測完成時間。在 2×2、4×4 與 8×8 陣列的全部 441 次測試執行中，兩個模型都與記錄的 RTL 結果相符，最大絕對週期差為零。這些檢查讓陣列的算術結果與完成時序都能獨立重現。"
  - id: physical
    title: "完成繞線的 |2×2 與 4×4 陣列"
    paragraphs:
      - "我使用開源的 RTL-to-GDS 流程，在 SKY130 製程上以 20 ns 時脈為目標實作了 2×2 與 4×4 陣列。下方的繞線視圖與面積數據都來自這次實作研究。其流程配方、指標擷取與保存的實體設計紀錄都收錄在 notebook 的補充資料中，讀者可以將每個回報的數值追溯到來源。"
  - id: outcome
    title: "已合併到 |IEEE SSCS |Code-a-Chip"
    paragraphs:
      - "IEEE SSCS 透過 PR #205 將 Model2GDS 合併到 Code-a-Chip 官方儲存庫。notebook、RTL、驗證案例、保存的結果與重現說明，都可以在 ISSCC 2027 的提交目錄中找到。"
---

Model2GDS 是我的 ISSCC 2027 Code-a-Chip 個人專案，現已合併到 IEEE SSCS 官方儲存庫。我建立了一條可執行的路徑，從彼此獨立的數值模型與 token 週期模型，一路連到三種脈動陣列規模下記錄的 RTL 行為。notebook 也將完成繞線的 2×2 與 4×4 實作，與它們的實體設計紀錄和面積估計對應起來。
