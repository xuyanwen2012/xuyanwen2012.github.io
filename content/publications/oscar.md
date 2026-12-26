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

# Shown above the paper as "At a glance". State only what the paper supports
[extra.summary]
rows = [
    { name = "Problem", text = "Offloading whole tasks to a separate accelerator adds data transfer and launch costs, a poor fit for applications whose processors have to interact often." },
    { name = "Approach", text = "Tree applications from the Grove benchmark suite run on Duet, an open-source architecture that attaches small FPGAs to the cache-coherent network of a multicore CPU. The CPU traverses the tree and the FPGA computes the leaf nodes." },
    { name = "Finding", text = "The nine applications run up to 13.53× faster than sequential CPU versions, with a geometric mean of 6.43×. The best leaf node size is on average about 18× larger with the FPGA than on the CPU alone." },
    { name = "Applies to", text = "Applications that combine tree traversal with computation at the leaf nodes, on systems where an accelerator shares coherent memory with the CPU." },
    { name = "Tested on", text = "Gem5-Duet, a cycle-level simulator, with the CPU at 1.5 GHz and the FPGA at 333 MHz. Not measured on a chip." },
]
relevant_to = [
    "Cache-coherent CPU-FPGA architectures",
    "Open-source hardware evaluation with real workloads",
    "Fine-grained heterogeneous computing",
    "Accelerating Barnes-Hut and nearest neighbor search",
]
keywords = [
    "heterogeneous computing",
    "shared memory",
    "CPU-FPGA",
    "embedded FPGA",
    "cache coherence",
    "open-source hardware",
    "Duet",
    "gem5",
    "tree traversal",
    "Barnes-Hut",
    "k-nearest neighbors",
    "high-level synthesis",
    "benchmarks",
]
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
