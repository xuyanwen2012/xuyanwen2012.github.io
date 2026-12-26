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
rows = [
    { name = "Problem", text = "Many applications use only one processor of a chip. Using all of them means splitting the application in a way that suits each processor and each device." },
    { name = "Approach", text = "REDwood splits tree applications in two: the CPU traverses the tree and the GPU computes the reductions at the leaf nodes. The leaf node size balances the two sides, double buffering lets them run in parallel, and lightweight coroutines keep the CPU busy while it waits for a reduction." },
    { name = "Finding", text = "In preliminary results, the best speedups over sequential CPU versions are 8.46× for nearest neighbor with Euclidean distance, 3.88× with Manhattan distance, and 2.56× for Barnes-Hut, each at a different leaf node size." },
    { name = "Applies to", text = "Applications that repeatedly traverse a spatial tree and reduce the data at its nodes, on chips with a CPU and an integrated GPU." },
    { name = "Tested on", text = "Jetson Nano (128-core Maxwell GPU, quad-core Arm Cortex-A57) with C++ and CUDA, on 1 million uniformly distributed particles. The 2023 ISPASS paper extends this work to nine applications and five systems." },
]
relevant_to = [
    "Splitting work between a CPU and an integrated GPU",
    "Tree traversal and reductions on GPUs",
    "Barnes-Hut and nearest neighbor search on embedded GPUs",
]
keywords = [
    "heterogeneous computing",
    "integrated GPU",
    "tree traversal",
    "parallel reduction",
    "Barnes-Hut",
    "nearest neighbor",
    "coroutines",
    "double buffering",
    "CUDA",
    "Jetson Nano",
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
