+++
title = "GPU Goldmines: Tunable WebGPU Kernels for Edge LLM Inference"
description = "Tunable WebGPU kernels for matrix multiplication and attention, for LLM inference in the browser and in llama.cpp."
weight = 1
date = 2026-10-01

[extra]
thumb = "goldmines"
authors = ["Rithik Sharma", "Reese Levine", "Zheyuan Chen", "Ananthajit Srikanth", "Yanwen Xu", "Tyler Sorensen"]
venue = "arXiv"
year = 2026
pdf = "https://arxiv.org/pdf/2610.17321"
arxiv = "2610.17321"
+++

## Abstract

As demand for LLM inference grows and consumer GPUs grow more capable, edge deployment is becoming increasingly attractive. WebGPU is compelling in this setting because it offers cross-platform portability and browser accessibility. However, these same strengths also make high performance difficult to achieve, as an implementation that performs well in one context may not perform well in another. To address this, we present GPU Goldmines, a framework for specifying, executing, and tuning WebGPU kernels. We instantiate GPU Goldmines with kernels for key LLM building blocks: matrix multiplication, matrix-vector multiplication, and flash attention. We characterize performance across diverse devices, shapes, and browsers, and use the resulting database to accelerate subsequent autotuning and configuration selection. On shapes drawn from Llama and Qwen models, our matrix multiplication kernels outperform ONNX Runtime and llama.cpp WebGPU kernels by 7.0x and 1.41x geometric mean, respectively, and deliver end-to-end improvements of 1.48x in the prefill stage of llama.cpp for chat workloads.

## Cite

```bibtex
@misc{sharma2026goldmines,
  title     = "{GPU} Goldmines: Tunable {WebGPU} Kernels for Edge {LLM} Inference",
  author    = {Sharma, Rithik and Levine, Reese and Chen, Zheyuan and Srikanth, Ananthajit and Xu, Yanwen and Sorensen, Tyler},
  year      = {2026},
  eprint    = {2610.17321},
  archivePrefix = {arXiv},
  url       = {https://arxiv.org/abs/2610.17321}
}
```
