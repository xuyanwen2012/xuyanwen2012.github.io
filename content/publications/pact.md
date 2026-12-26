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
