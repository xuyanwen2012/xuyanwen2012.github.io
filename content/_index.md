+++
template = "homepage.html"

[extra]
lead = "I am a GPU driver engineer at Samsung Advanced Computing Lab. My open-source work is Vulkan compute kernels for on-device inference. My Ph.D. work at UC Santa Cruz split programs between the CPU and the GPU of one chip."
+++

## Cooperative-matrix kernels in ExecuTorch

<div class="beside">
<div>

`VK_KHR_cooperative_matrix` reports which matrix shapes a GPU can multiply. It says nothing about how to keep that multiplier fed. [ExecuTorch](https://github.com/pytorch/executorch), PyTorch's on-device runtime, had cooperative-matrix kernels for 4-bit linear layers, but they ran only on Radeon and Xclipse GPUs. I wrote the ones for Intel Xe2 and NVIDIA. Both do the same arithmetic with 256 invocations per workgroup, and almost everything around the multiply differs: how the output tile splits across subgroups, how shared memory is laid out, and how wide the accumulator has to be.

<p class="links"><a href="https://github.com/pytorch/executorch/pull/24000">Pull request</a> <a href="https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854">PyTorch Conference poster</a></p>

</div>
<figure>
<div class="figure-row">
{{ <tile_diagram name="Intel Xe2" note="16 subgroups of 16\n8×16 matrices" tile={[128, 128, 16]} grid={[8, 2]} mma={[8, 16]} /> }}
{{ <tile_diagram name="NVIDIA" note="8 subgroups of 32\n16×16 matrices" tile={[256, 128, 16]} grid={[4, 2]} mma={[16, 16]} /> }}
</div>
<figcaption>The output tile of one workgroup, to scale, with the slices of A and B it multiplies per step. Light blue is the share of one subgroup, solid blue is one cooperative matrix.</figcaption>
</figure>
</div>

## BetterTogether: profiling a chip while it is busy

<div class="beside">
<div>

To split a program across a phone's CPU cores and GPU, you need to know how long each stage takes on each of them. The usual way is to time every stage alone. That number stops being true once the other processors have work: the big cores slow down, and on two phones we measured, the GPU got _faster_. On a Pixel 7a, a pipeline predicted from isolated timings to take 4.95 ms took 7.77 ms.

BetterTogether times each stage with the rest of the chip loaded, then hands that table to a constraint solver that assigns stages to core clusters and the GPU. It received a [Best Paper Award](https://iiswc.org/iiswc2025/) at IISWC 2025.

<p class="links"><a href="/publications/pdf-iiswc.pdf">Paper</a> <a href="/publications/pdf-iiswc-slides.pdf">Slides</a> <a href="https://github.com/ucsc-redwood/better-together">Code</a></p>

</div>
<figure>
<div class="figure-row">
{{ <load_chart device="Google Pixel 7a" rows={[{"name": "Cortex-X1", "ratio": 1.387, "label": "1.39×"}, {"name": "Cortex-A78", "ratio": 1.202, "label": "1.20×"}, {"name": "Cortex-A55", "ratio": 1.397, "label": "1.40×"}, {"name": "Mali-G710", "ratio": 0.863, "label": "0.86×"}]} /> }}
{{ <load_chart device="OnePlus 11" rows={[{"name": "Cortex-X3", "ratio": 1.384, "label": "1.38×"}, {"name": "Cortex-A715", "ratio": 1.006, "label": "1.01×"}, {"name": "Cortex-A510", "ratio": 0.582, "label": "0.58×"}, {"name": "Adreno 740", "ratio": 0.639, "label": "0.64×"}]} /> }}
</div>
<figcaption>Time to run a stage while every other processor is loaded, divided by its time alone. Red is slower, blue is faster. Averages over three applications, from Fig. 8 of the paper. The speedups are probably clock boosting; we found no vendor documentation of it.</figcaption>
</figure>
</div>

## Also

- [**GPU Goldmines**](https://arxiv.org/abs/2610.17321): tunable WebGPU kernels for LLM inference in the browser and in llama.cpp. With Rithik Sharma, Reese Levine, and others.
- [**Redwood**](/publications/pdf-ispass.pdf): the CPU walks the tree, the accelerator computes the nodes, and both work in the same memory. ISPASS 2023, [code](https://github.com/ucsc-redwood/redwood-aio).
- [All publications](@/publications/_index.md)

## News

- **Nov 2026**: The Intel and NVIDIA kernels were merged into ExecuTorch.
- **Oct 2026**: I presented ["Day-1 Cooperative Matrix Support in ExecuTorch"](https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854) at PyTorch Conference, with Pavan Kumar Lanka and Sicheng Stephen Jia.
- **Oct 2026**: GPU Goldmines is on arXiv.
- **Mar 2026**: I defended my dissertation at UC Santa Cruz.
- **Oct 2025**: I presented BetterTogether at IISWC.
- **Sep 2025**: I joined Samsung Advanced Computing Lab full-time.

<details>
<summary>Earlier</summary>

- **Apr 2024**: I started a research internship at Mercedes-Benz R&D North America.
- **Jun 2023**: I gave a virtual talk on Redwood at OSCAR.
- **May 2023**: I advanced to Ph.D. candidacy.
- **Apr 2023**: I presented Redwood at ISPASS.

</details>
