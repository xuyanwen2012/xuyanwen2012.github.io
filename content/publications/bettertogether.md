+++
title = "BetterTogether: An Interference-Aware Framework for Fine-grained Software Pipelining on Heterogeneous SoCs"
description = "A scheduling framework that pipelines one application across the CPU cores and GPU of a mobile chip, using a performance model profiled under interference. Best Paper Award, IISWC 2025."
weight = 2
date = 2025-10-12

[extra]
thumb = "bettertogether"
authors = ["Yanwen Xu", "Rithik Sharma", "Zheyuan Chen", "Shaan Mistry", "Tyler Sorensen"]
venue = "IISWC"
venue_full = "IEEE International Symposium on Workload Characterization"
year = 2025
award = "Best Paper Award"
pdf = "/publications/pdf-iiswc.pdf"
slides = "/publications/pdf-iiswc-slides.pdf"
code = "https://github.com/ucsc-redwood/better-together"
doi = "10.1109/IISWC66894.2025.00028"
+++

## Abstract

Data processing on the edge offers advantages over cloud-based solutions, including reduced latency and lower energy consumption. However, to fully utilize edge SoCs, applications must be efficiently mapped onto these devices' constituent heterogeneous processing units. This mapping is challenging, as modern SoCs incorporate diverse compute units, such as big.LITTLE architectures and GPUs with distinct performance characteristics. Furthermore, due to edge SoCs' integration and resource constraints, execution on one processing unit can interfere with the runtime of others, complicating the construction of modular and composable performance models.

To address these challenges, we present BetterTogether, a flexible scheduling framework that enables fine-grained software pipelining on heterogeneous SoCs. Applications are provided as a sequence of stages, each with a CPU and GPU implementation. These stages can then be pipelined across the various processing units on the SoC. The novel component of BetterTogether is its ability to generate accurate and efficient pipeline schedules using a profile-guided performance model that captures execution time under representative intra-application interference. We demonstrate the portability of BetterTogether by evaluating it on three SoCs with GPUs from different vendors (NVIDIA, Arm, and Qualcomm) and using three computer vision edge workloads with different computational characteristics. Our performance model yields predictions that correlate strongly with measured results. Using these models, we construct efficient pipeline schedules specialized to each workload-platform combination, outperforming homogeneous GPU baselines in nearly all cases, with a geomean speedup of 2.14x and a maximum of 7.59x. Finally, we present a preliminary exploration with Google's EdgeTPU, highlighting BetterTogether's extensibility to incorporate an even wider variety of processing units into its backend.

## Cite

```bibtex
@inproceedings{xu2025bettertogether,
  title     = {BetterTogether: An Interference-Aware Framework for Fine-grained Software Pipelining on Heterogeneous SoCs},
  author    = {Xu, Yanwen and Sharma, Rithik and Chen, Zheyuan and Mistry, Shaan and Sorensen, Tyler},
  booktitle = {2025 IEEE International Symposium on Workload Characterization (IISWC)},
  year      = {2025},
  pages     = {233--245},
  publisher = {IEEE},
  doi       = {10.1109/IISWC66894.2025.00028}
}
```
