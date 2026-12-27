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
takeaway = "Runs tree traversal on Duet, an open-source design where CPU cores and small FPGAs share one cache-coherent network."
story = [
    { title = "The usual way", figure = "oscar-1", text = "A separate accelerator takes nearly all the work. Moving data over PCIe and launching kernels makes frequent interaction costly." },
    { title = "Duet", figure = "oscar-2", text = "Embedded FPGAs sit on the same network as the CPU cores and share coherent memory, so starting one takes only a few register accesses." },
    { title = "A workload that fits", figure = "oscar-3", text = "Tree traversal needs that interaction: the CPU handles irregular memory accesses, and the FPGA handles regular computation at the leaves." },
]
fits = [
    "Applications that combine tree traversal with computation at the leaves",
    "Systems where an accelerator shares coherent memory with the CPU",
    "Architecture studies that need real workloads on open-source hardware",
]
limits = [
    "Simulated with Gem5-Duet, a cycle-level model, and not measured on a chip",
]
earlier = [
    { name = "Discrete accelerators", text = "Take nearly all the computation, at the cost of PCIe transfers and kernel launches." },
    { name = "CPU-GPU chips", text = "Nvidia Tegra and Intel chips were evaluated in the Redwood paper. Launching a kernel on them costs more than starting an FPGA in Duet." },
]
relevant_to = [
    "Cache-coherent CPU-FPGA architectures",
    "Open-source hardware evaluation with real workloads",
    "Fine-grained heterogeneous computing",
    "Accelerating Barnes-Hut and nearest neighbor search",
]
keywords = [
    { name = "Hardware", terms = ["CPU-FPGA", "embedded FPGA", "shared memory", "cache coherence", "open-source hardware", "Duet"] },
    { name = "Workloads", terms = ["heterogeneous computing", "tree traversal", "Barnes-Hut", "k-nearest neighbors", "benchmarks"] },
    { name = "Code", terms = ["high-level synthesis", "gem5"] },
]

[extra.summary.tested]
title = "The FPGA works best with much bigger leaves"
note = "Best leaf size for the CPU alone (left) and with the FPGA (right), averaged over three kernels, on a log scale. Results are compared with a sequential CPU version."
first = "Workload"
scale = "Best leaf size"
results = ["With the FPGA"]
devices = [
    { name = "Barnes-Hut", hardware = "Gravity, Gaussian, top hat", scale = { from = 8, from_text = "3", at = 89, text = "512" }, results = ["Faster"] },
    { name = "Nearest neighbor", hardware = "Euclidean, Manhattan, Chebyshev", scale = { from = 42, from_text = "27", at = 86, text = "427" }, results = ["Faster"] },
    { name = "k-nearest neighbors", hardware = "Euclidean, Manhattan, Chebyshev", scale = { from = 42, from_text = "27", at = 67, text = "128" }, results = ["Faster"] },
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
