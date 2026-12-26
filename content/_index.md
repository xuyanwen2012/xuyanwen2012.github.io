+++
template = "homepage.html"

[extra]
lead = "I am a GPU driver engineer at Samsung Advanced Computing Lab, working on Vulkan and OpenCL for Exynos. In open source, I write and tune Vulkan compute kernels for on-device inference. My Ph.D. at UC Santa Cruz was on scheduling and performance modeling for chips that combine CPUs and GPUs."
+++

## Cooperative-matrix kernels in ExecuTorch

<div class="beside">
<div>

[ExecuTorch](https://github.com/pytorch/executorch) is PyTorch's on-device runtime. Its Vulkan backend had cooperative-matrix kernels for 4-bit linear layers, but they ran only on Radeon and Xclipse GPUs with 64-wide subgroups. I added kernels for Intel Xe2, which runs them in subgroups of 16, and for NVIDIA, in subgroups of 32.

Both GPUs use the same shader templates. What changes is the tile each workgroup computes, how subgroups split it, and how the operands sit in shared memory. Long reductions on NVIDIA also switch from fp16 to fp32 accumulation, because fp16 went out of tolerance on Llama 3.1 8B. The runtime picks a kernel from the matrix shapes the driver reports, the features enabled on the device, and the size of the layer, never from the device name.

<p class="links"><a href="https://github.com/pytorch/executorch/pull/24000">Pull request</a> <a href="https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854">PyTorch Conference poster</a></p>

</div>
<figure>
<div class="figure-row">
{{ <tile_diagram name="Intel Xe2" note="8 × 2 subgroups of 16\n8×16×16 matrices" tile={[128, 128, 16]} grid={[8, 2]} mma={[8, 16]} /> }}
{{ <tile_diagram name="NVIDIA" note="4 × 2 subgroups of 32\n16×16×16 matrices" tile={[256, 128, 16]} grid={[4, 2]} mma={[16, 16]} /> }}
</div>
<figcaption>The output tile of one workgroup, to scale, for one kernel variant per GPU. A is on the left and B on top, one step of K deep. Light blue is what one subgroup computes and the operands it uses; solid blue is one cooperative matrix. Matrix sizes are M×N×K.</figcaption>
</figure>
</div>

## BetterTogether: profiling a chip while it is busy

<div class="beside">
<div>

To place the stages of a program on a phone's CPU cores and GPU, the usual method times each stage alone. Those times stop holding once the other processors are busy. When every other processor ran the same computation, the big cores slowed down, and on both phones we tested the GPU got _faster_. For a sparse AlexNet on a Pixel 7a, a schedule predicted from isolated timings to take 4.95 ms took 7.77 ms.

BetterTogether profiles each stage under that load. A solver then looks for schedules that keep the processors evenly busy, and the best candidates can be run on the device to pick one. The paper received a [Best Paper Award](https://iiswc.org/iiswc2025/) at IISWC 2025.

<p class="links"><a href="/publications/pdf-iiswc.pdf">Paper</a> <a href="/publications/pdf-iiswc-slides.pdf">Slides</a> <a href="https://github.com/ucsc-redwood/better-together">Code</a></p>

</div>
<figure>
<div class="figure-row">
{{ <load_chart device="Google Pixel 7a" rows={[{"name": "Cortex-X1", "ratio": 1.387, "label": "1.39×"}, {"name": "Cortex-A78", "ratio": 1.202, "label": "1.20×"}, {"name": "Cortex-A55", "ratio": 1.397, "label": "1.40×"}, {"name": "Mali-G710", "ratio": 0.863, "label": "0.86×"}]} /> }}
{{ <load_chart device="OnePlus 11" rows={[{"name": "Cortex-X3", "ratio": 1.384, "label": "1.38×"}, {"name": "Cortex-A715", "ratio": 1.006, "label": "1.01×"}, {"name": "Cortex-A510", "ratio": 0.582, "label": "0.58×"}, {"name": "Adreno 740", "ratio": 0.639, "label": "0.64×"}]} /> }}
</div>
<figcaption>Run time of a stage while every other processor runs the same computation, divided by its run time alone. Red is slower, blue is faster. Averages over three applications, from Fig. 8 of the paper. The A510 cores raised their clocks under load; we did not establish why the GPUs sped up.</figcaption>
</figure>
</div>

## Also

- [**GPU Goldmines**](https://arxiv.org/abs/2610.17321): tunable WebGPU kernels for LLM inference in the browser and in llama.cpp. With Rithik Sharma, Reese Levine, and others.
- [**Redwood**](/publications/pdf-ispass.pdf): the CPU walks the tree, the accelerator computes the nodes, and both work in the same memory. ISPASS 2023, [code](https://github.com/ucsc-redwood/redwood-aio).
- [All publications](@/publications/_index.md)

## News

- **Nov 2026**: The Intel and NVIDIA kernels were merged into ExecuTorch.
- **Oct 2026**: I presented ["Day-1 Cooperative Matrix Support in ExecuTorch"](https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854) at PyTorch Conference, with Pavan Kumar Lanka and Sicheng Stephen Jia.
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
