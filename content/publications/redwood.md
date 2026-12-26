+++
title = "Redwood: Flexible and Portable Heterogeneous Tree Traversal Workloads"
description = "A framework and benchmark suite for tree traversals on shared-memory chips with CUDA, SYCL, and FPGA backends: the CPU walks the tree while the accelerator computes the leaves."
weight = 3
date = 2023-04-23

[extra]
thumb = "redwood"
authors = ["Yanwen Xu", "Ang Li", "Tyler Sorensen"]
venue = "ISPASS"
venue_full = "IEEE International Symposium on Performance Analysis of Systems and Software"
year = 2023
pdf = "/publications/pdf-ispass.pdf"
slides = "/publications/pdf-ispass-slides.pdf"
code = "https://github.com/xuyanwen2012/redwood-rt"
doi = "10.1109/ISPASS57527.2023.00028"
+++

## Abstract

Shared memory heterogeneous systems are now mainstream, with nearly every mobile phone and tablet containing integrated processing units. However, developing applications for such devices is difficult as workloads must be decomposed across different processing units, and the decomposition must be flexible to account for the growing diversity of devices, each with different relative processing unit throughput. Furthermore, many devices require distinct programming front ends, requiring significant effort to write cross-platform applications.

In this work, we identify a pragmatic class of applications, which we call traverse-compute applications, that are ideal for shared memory heterogeneous systems. These applications have a flexible heterogeneous decomposition where CPUs excel at traversing a tree structure, while accelerators excel at node computations. Leveraging this insight, we present Redwood: a framework for writing heterogeneous traverse-compute workloads. Redwood provides a simple processing unit abstraction and a tree traversal library that enables heterogeneous optimizations. Using Redwood, we implement Grove, a benchmark suite containing nine pragmatic tree traversal applications, e.g., k-nearest neighbors. We instantiate Redwood for three different heterogeneous programming platforms: CUDA, SYCL, and High-Level Synthesis; we use Grove to evaluate five shared memory heterogeneous systems. Our evaluation highlights the importance of flexible heterogeneous decomposition as the optimal parameters differ widely across platforms and applications. However, once optimally configured, heterogeneous implementations can provide up to 13.53× speedups (geomean of 3.01×) over homogeneous implementations, showcasing the potential of heterogeneous computing for these workloads.

## Cite

```bibtex
@inproceedings{xu2023redwood,
  title     = {Redwood: Flexible and Portable Heterogeneous Tree Traversal Workloads},
  author    = {Xu, Yanwen and Li, Ang and Sorensen, Tyler},
  booktitle = {2023 IEEE International Symposium on Performance Analysis of Systems and Software (ISPASS)},
  year      = {2023},
  pages     = {201--213},
  publisher = {IEEE},
  doi       = {10.1109/ISPASS57527.2023.00028}
}
```
