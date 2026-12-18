---
title: "PathPinpointR: Predicting the progression of sc-RNAseq samples through reference trajectories"
type: "tool"
description: "A lightweight R package that places scRNA-seq samples along reference biological trajectories using switching-gene events."
icon: "trajectory"
status: "active"
role: "Sole developer"
order: 1
urls:
  github: "https://github.com/moi-taiga/PathPinpointR"
  paper: "https://doi.org/10.64898/2026.04.21.715327"
tags:
  - "R"
  - "scRNA-seq"
  - "pseudotime"
  - "trajectory inference"
---

Single-cell RNA sequencing (scRNA-seq) can show how cells change through a developmental process, but it is often computationally intensive to place new samples on an existing trajectory.

PathPinpointR (PPR) is a lightweight R package for placing query cells along reference trajectories built from large cell atlases. It uses switching-gene events as positional markers, then assigns each cell a pseudotime value. This makes it possible to stage cells within a known process and compare how samples behave along disease or treatment trajectories.

During my doctorate, I designed, implemented and released PathPinpointR, with guidance from my supervisor, Owen Rackham.

PathPinpointR is available at [https://github.com/moi-taiga/PathPinpointR](https://github.com/moi-taiga/PathPinpointR).