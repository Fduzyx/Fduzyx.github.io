---
title: "Model2GDS — 再現可能なシストリックアレイ設計"
heroTitle: "モデルの予測から、|配線済みの|アレイへ"
cardTitle: "Model2GDS と|チップ設計"
description: "ISSCC 2027 Code-a-Chip の個人プロジェクト。モデルと RTL の照合 441 件すべてで、数値とサイクル数が一致しました。"
order: 3
year: "2026 年 10–11 月"
category: "個人プロジェクト · ISSCC 2027 Code-a-Chip"
tags: ["モデルから RTL へ", "シストリックアレイ", "EDA"]
image: /images/research/model2gds.webp
imageAlt: "Model2GDS の 4×4 シストリックアレイの配線図の一部。"
status: "Code-a-Chip 公式リポジトリにマージ済み"
statusChecked: "2026-11-04"
role: "個人プロジェクトの作者"
resources:
  - title: "ノートブックを開く"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/blob/main/ISSCC27/submitted_notebooks/Model2GDS/Model2GDS.ipynb
  - title: "公式リポジトリへの貢献 · PR 205"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/pull/205
  - title: "ノートブックと関連ファイル"
    url: https://github.com/sscs-ose/sscs-ose-code-a-chip.github.io/tree/main/ISSCC27/submitted_notebooks/Model2GDS
sections:
  - id: contribution
    title: "モデルから RTL まで、|実行できる道筋"
    paragraphs:
      - "Model2GDS は、ISSCC 2027 Code-a-Chip の個人プロジェクトです。互いに独立した数値モデルとトークンサイクルモデル、パラメータ化した SystemVerilog RTL、検証のワークフローを開発し、実行可能なノートブックでつなぎました。保存された入力と RTL の観測結果から、パーサと構造化した結果を経て、ここに示す図まで、読者自身が比較を再現できます。物理実装には、既存のオープンソース RTL-to-GDS ツールチェーンを使っています。"
  - id: validation
    title: "3 つのアレイ規模で|完全に一致"
    paragraphs:
      - "数値モデルは行列積の結果を検査し、トークンサイクルモデルは、クロックの立ち上がりエッジ数で完了時点を予測します。2×2、4×4、8×8 のアレイで行った 441 回のテストすべてで、2 つのモデルは記録された RTL と一致しました。サイクル差の絶対値は最大でもゼロでした。これらの検査により、アレイの演算と完了タイミングを独立に再現できます。"
  - id: physical
    title: "配線済みの |2×2 と 4×4 アレイ"
    paragraphs:
      - "オープンソースの RTL-to-GDS フローを使い、クロックの目標を 20 ns として、2×2 と 4×4 のアレイを SKY130 で実装しました。以下の配線図と面積の値は、この実装検討によるものです。フローの設定、指標の抽出方法、保存した物理設計の記録はノートブックの補足資料に含まれており、報告した各値を出典までたどれます。"
  - id: outcome
    title: "IEEE SSCS |Code-a-Chip に|マージ"
    paragraphs:
      - "IEEE SSCS は、PR #205 を通じて Model2GDS を Code-a-Chip の公式リポジトリにマージしました。ノートブック、RTL、検証ケース、保存した結果、再現手順は、ISSCC 2027 の提出ディレクトリにまとめて公開されています。"
---

Model2GDS は、ISSCC 2027 Code-a-Chip の個人プロジェクトで、IEEE SSCS の公式リポジトリにマージされています。互いに独立した数値モデルとトークンサイクルモデルから、3 つのシストリックアレイ規模で記録した RTL の動作まで、実行できる道筋を作りました。ノートブックでは、配線済みの 2×2 と 4×4 の実装を、物理設計の記録と面積の見積もりにも結び付けています。
