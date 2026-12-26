+++
title = "Evaluating Shared Memory Heterogeneous Systems Using Traverse-Compute Workloads"
description = "Traverse-compute workloads on Duet, an open-source cache-coherent CPU-FPGA architecture, using the Grove benchmark suite."
weight = 4
date = 2023-06-01

[extra]
thumb = "shared-memory"
authors = ["Yanwen Xu", "Ang Li", "Tyler Sorensen"]
venue = "OSCAR"
venue_full = "Open-Source Computer Architecture Research Workshop"
year = 2023
pdf = "/publications/pdf-oscar.pdf"
slides = "https://oscar-workshop.github.io/files/03_OSCAR2023-yanwenxu.pdf"
video = "https://youtu.be/Ebvd9IFk1g8"
+++

## From the introduction

Many applications can benefit from fine-grained PU interaction by decomposing the workload into smaller tasks and mapping them according to the architectural strengths of each PU. In this work, we present one such application class, which we call traverse-compute. These applications are a special type of tree applications that involve repetitive traversals of tree data structures, combined with performing computations on data located at the leaf node. Traverse-compute applications have widespread implications in scientific computing, statistical learning, and computer graphics.

In summary, this work will present how open-source hardware can be used to accelerate a pragmatic class of applications. Specifically, we show that the Duet system can accelerate a suite of traverse-compute applications by up to 13.5× with a geomean of 6.43×. We will highlight the use of Grove: an open-source benchmark suite of traverse-compute workloads that utilize fine-grained synchronization across PUs, and thus can provide a way for architecture researchers to evaluate their heterogeneous designs.

## Cite

```bibtex
@inproceedings{xu2023evaluating,
  title     = {Evaluating Shared Memory Heterogeneous Systems Using Traverse-Compute Workloads},
  author    = {Xu, Yanwen and Li, Ang and Sorensen, Tyler},
  booktitle = {Open-Source Computer Architecture Research (OSCAR) Workshop},
  year      = {2023},
  url       = {https://xuyanwen2012.github.io/publications/pdf-oscar.pdf}
}
```
