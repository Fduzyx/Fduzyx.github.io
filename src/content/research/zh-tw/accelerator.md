---
title: "加速器模擬中的讀取軌跡一致性"
heroTitle: "讓每次讀取|都能追溯到記憶體"
cardTitle: "SCALE-Sim 的|讀取軌跡一致性"
description: "將每次已服務的讀取追溯到對應的 DRAM 傳輸，並探討量測區間如何改變資料流排名。"
order: 1
year: "2026"
category: "復旦 FDUROP 曦源計畫"
tags: ["SCALE-Sim", "資料流", "驗證"]
image: /images/research/accelerator.webp
imageAlt: "加速器裸晶的示意插圖。"
status: "研討會論文 · ICICM 2026"
statusChecked: "2026-11-04"
role: "研究負責人 · 三人學生團隊"
resources:
  - title: "實驗室公告"
    url: https://krz.engineer/news/#icicm-best-presentation-2026
  - title: "研究團隊論文列表"
    url: https://krz.engineer/publications/#paper-C68
  - title: "SCALE-Sim 模擬器"
    url: https://github.com/scalesim-project/SCALE-Sim
  - title: "朱可人教授 · CODA Lab"
    url: https://krz.engineer/keren/
sections:
  - id: contribution
    title: "從讀取軌跡|到資料流比較"
    paragraphs:
      - "我在復旦 FDUROP 曦源計畫中帶領一支三人學生團隊，由朱可人教授（CODA Lab）指導。我們為 SCALE-Sim 開發了傳輸層級的一致性檢查，並在 8×8 陣列上評估 MobileNet V1 與 DS-CNN-S 中的 17 種層形狀，採用輸出固定（output-stationary）、權重固定（weight-stationary）與輸入固定（input-stationary）三種資料流。"
  - id: method
    title: "檢查讀取，|解釋假命中"
    paragraphs:
      - "觀測器追蹤預取、回填、命中查詢與讀取服務，並維持它們的參數、回傳值與模擬時序不變。對每個被請求的位址，它檢查三點：確實產生過對應的傳輸；所記錄的最早完成時間不晚於讀取回傳時間；回傳時間符合所設定的命中延遲。"
      - "受控探針實驗找出了假命中（false hit）背後的兩種機制。其一，空槽位會占用預取排程中的位置，使首次傳輸涵蓋的位址變少。其二，命中邏輯會將預算向上取整到整組的非空項目，因而可能擴大被回報為命中的集合。全部 27 個探針的結果，都與以傳輸為基準的參考結果和預測的命中預算一致。"
  - id: findings
    title: "讀取軌跡|揭露了什麼"
    paragraphs:
      - "全部 612 次執行均正常完成。讀取因果性檢查發現，459 個緩衝區受限的組態中有 333 個出現違規；153 個大型緩衝區對照組態全部通過。這些檢查揭露了模擬器的讀取路徑，與它所記錄的傳輸或服務時間之間的不一致。"
      - "為了探討運算元容納邊界，我們圍繞一個最小容量執行了 150 個組態，這個容量剛好能容納每層全部不重複的輸入與權重。在達到或超過該邊界的 102 個組態中，有 9 個未通過檢查，且全部是權重固定。它們的運算元能放進目前使用中的半個緩衝區，但首次傳輸仍漏掉了一些被命中邏輯回報為已駐留的位址。"
      - "在 MN conv0 中，當每個運算元的緩衝區為 216 Ki 字組時，WS 命中邏輯回報有 110,592 個輸入位址已駐留。首次傳輸只涵蓋了 102,921 個相異位址，留下 7,671 個假命中位址。它的排程前綴為 110,592 個槽位，短於涵蓋全部所需輸入位址的 131,052 個槽位。"
  - id: outcome
    title: "在 ICICM 2026 |進行口頭報告"
    paragraphs:
      - "2026 年 10 月 17 日，我在西安舉行的 ICICM 2026 報告了這項研究，口頭報告獲得最佳報告獎（分場）。"
---

以軌跡為基礎的記憶體研究，仰賴加速器模擬器產生的 DRAM 請求。如果一次已服務的讀取沒有對應的傳輸，重播時就會漏掉一部分記憶體流量。我們在 SCALE-Sim 中檢查了這種對應關係，再以通過本研究納入檢查的組態，比較兩種量測區間下的資料流排名。
