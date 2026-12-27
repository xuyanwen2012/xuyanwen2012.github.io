+++
title = "REDwood: Heterogeneous Implementation of Tree Applications with Accelerated REDuctions"
description = "A framework that splits tree applications between the CPU, which traverses the tree, and an accelerator, which computes the reductions."
weight = 5
date = 2022-10-01

[extra]
thumb = "reduction"
authors = ["Yanwen Xu", "Tyler Sorensen"]
venue = "PACT"
venue_full = "Parallel Architectures and Compilation Techniques, ACM Student Research Competition"
year = 2022
pdf = "/publications/pdf-pact.pdf"
poster = "/publications/pdf-pact-poster.pdf"

# Shown above the paper as "At a glance". State only what the paper supports
[extra.summary]
takeaway = "Splits tree applications between the CPU and the GPU of one chip, with three techniques that keep both sides busy."
story = [
    { title = "Adjustable leaves", figure = "pact-1", text = "Small leaves mean more traversal for the CPU. Big leaves mean more reduction for the GPU. The leaf size balances the two." },
    { title = "Double buffering", figure = "pact-2", text = "The CPU fills one buffer while the GPU reduces the other. Then they swap, so both work at the same time." },
    { title = "Coroutines", figure = "pact-3", text = "When a traversal has to wait for a reduction, the CPU switches to another one instead of stalling." },
]
fits = [
    "Applications that traverse a spatial tree many times and reduce the data at its nodes",
    "Chips with a CPU and an integrated GPU",
]
limits = [
    "Preliminary results: three applications on one board",
    "The ISPASS 2023 paper, Redwood, extends this to nine applications and five systems",
]
earlier = [
    { name = "Graph algorithms", text = "Have also been split between a CPU and a GPU. This work does the same for tree traversals with reductions." },
    { name = "Treelogy", text = "A benchmark suite for tree traversals, and a source of applications to add." },
]
relevant_to = [
    "Splitting work between a CPU and an integrated GPU",
    "Tree traversal and reductions on GPUs",
    "Barnes-Hut and nearest neighbor search on embedded GPUs",
]
keywords = [
    { name = "Hardware", terms = ["integrated GPU", "Jetson Nano"] },
    { name = "Workloads", terms = ["tree traversal", "parallel reduction", "Barnes-Hut", "nearest neighbor"] },
    { name = "Methods", terms = ["heterogeneous computing", "coroutines", "double buffering"] },
    { name = "Code", terms = ["CUDA"] },
]

[extra.summary.tested]
title = "Each application has its own best leaf size"
note = "Tested on a Jetson Nano (Maxwell GPU with CUDA, Cortex-A57 CPU), with 1 million particles. Leaf size is on a log scale. Results are compared with a sequential CPU version."
first = "Application"
scale = "Best leaf size"
results = ["With the GPU"]
devices = [
    { name = "Barnes-Hut", hardware = "Particle simulation", scale = { at = 43, text = "128" }, results = ["Faster"] },
    { name = "Nearest neighbor", hardware = "Euclidean distance", scale = { at = 71, text = "512" }, results = ["Faster"] },
    { name = "Nearest neighbor", hardware = "Manhattan distance", scale = { at = 86, text = "1024" }, results = ["Faster"] },
]
+++

This is the poster's title. The one-page paper is titled "REDwood: A Framework for Accelerating Traverse-REDuce Applications on Heterogeneous Systems".

## From the introduction

In this work, we identify a class of applications, which we call traverse-reduce applications, that have a flexible heterogeneous decomposition. Traverse-reduce applications utilize spatial partitioning trees: the tree is repeatedly traversed, and reduction operators are applied to the visited nodes. Spatial partitioning provides the flexibility to tune leaf node sizes to a given heterogeneous system. A large leaf node size will reduce the number of traversed tree nodes but increase the number of elements to compute; thus, the overall application will be bottlenecked by node computations. On the other hand, a small leaf node size will reduce the number of elements to be computed; thus, the overall application will be bottlenecked by the irregular memory accesses from the tree traversal.

To efficiently implement these applications on heterogeneous systems, we propose REDwood: a framework that provides a high-level interface to efficiently implement a wide range of traverse-REDuction algorithms. The REDwood backends will offload the reduction computation to accelerator PUs and manage data communications and synchronization.

## Cite

```bibtex
@misc{xu2022redwood,
  title     = {REDwood: Heterogeneous Implementation of Tree Applications with Accelerated REDuctions},
  author    = {Xu, Yanwen and Sorensen, Tyler},
  howpublished = {ACM Student Research Competition at PACT},
  year      = {2022},
  url       = {https://xuyanwen2012.github.io/publications/pdf-pact-poster.pdf}
}
```
