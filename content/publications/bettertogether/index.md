+++
title = "BetterTogether: An Interference-Aware Framework for Fine-grained Software Pipelining on Heterogeneous SoCs"
description = "Pipeline scheduling for heterogeneous SoCs: run one application across the CPU cores and the integrated GPU, using profiles taken under interference. Best Paper Award, IISWC 2025."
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
full_text = true

# Shown above the paper as "At a glance". State only what the paper supports
[extra.summary]
takeaway = "Runs one application across CPU cores and an integrated GPU at once, on a schedule planned from timings taken while the whole chip is busy."
story = [
    { title = "The usual way", figure = "bettertogether-1", text = "One processor runs the whole application, one input after another. The rest sit idle." },
    { title = "The catch", figure = "bettertogether-2", text = "On a busy Pixel 7a, the CPU cores slow down and the GPU speeds up. A plan built from each processor timed alone (dashed line) goes wrong.", source = "Fig. 8", href = "#fig-8" },
    { title = "BetterTogether", figure = "bettertogether-3", text = "Time each stage while the other processors are busy, then let a solver find a pipeline that keeps them all working." },
]
fits = [
    "Input that keeps arriving, such as camera frames",
    "Applications that split into stages, each with a CPU and a GPU version",
    "Chips where the CPU and the GPU share memory",
]
limits = [
    "The schedule is fixed and does not adapt while the application runs",
    "Discrete GPUs are left to future work",
]
earlier = [
    { name = "Pipeline schedulers", text = "Rely on static cost models that do not capture interference." },
    { name = "StarPU, MOSCOA", text = "Schedule task graphs dynamically (StarPU) or search for static schedules (MOSCOA), but do not specifically address edge devices with big.LITTLE cores." },
    { name = "Interference studies", text = "Measure mobile and embedded chips, but not interference between the stages of one application." },
    { name = "Redwood", text = "Covers only tree traversals." },
]
relevant_to = [
    "Running one application on the CPU cores and the integrated GPU at the same time",
    "Pipeline parallelism and scheduling on heterogeneous mobile and edge SoCs",
    "Predicting performance when processors that share memory slow each other down",
    "Mapping the stages of an application to big.LITTLE cores and a GPU",
    "Vision and neural network workloads on phones and Jetson boards",
]
keywords = [
    { name = "Hardware", terms = ["heterogeneous SoC", "mobile SoC", "edge computing", "integrated GPU", "big.LITTLE", "unified memory", "graphics processing units"] },
    { name = "Methods", terms = ["heterogeneous computing", "software pipelining", "pipeline parallelism", "scheduling algorithms", "performance modeling", "interference", "shared memory contention", "multiprocessing systems"] },
    { name = "Code", terms = ["Vulkan", "CUDA", "OpenMP"] },
]

[extra.summary.tested]
title = "Faster in 11 of 12 cases"
note = "Compared with the better of the CPU-only and GPU-only versions. On average, predicted latency also tracks measured latency more closely than with processors profiled alone."
results = ["AlexNet, dense", "AlexNet, sparse", "Octree"]
devices = [
    { name = "Google Pixel 7a", hardware = "Mali-G710 (Vulkan) + Cortex-X1, A78, A55", chip = ["big", "big", "mid", "mid", "little", "little", "little", "little", "gpu"], results = ["Faster", "Faster", "Faster"] },
    { name = "OnePlus 11", hardware = "Adreno 740 (Vulkan) + Cortex-X3, A715, A710, A510", chip = ["big", "mid", "mid", "mid", "mid", "little", "little", "little", "gpu"], results = ["Faster", "Faster", "Faster"] },
    { name = "Jetson Orin Nano", hardware = "Ampere GPU (CUDA) + Cortex-A78AE", chip = ["mid", "mid", "mid", "mid", "mid", "mid", "gpu"], results = ["Faster", "Faster", "Faster"] },
    { name = "Jetson Orin Nano, low power", hardware = "The same chip, with two cores off and lower clocks", chip = ["mid", "mid", "mid", "mid", "gpu"], results = ["Faster", "Faster", "Slower"] },
]
+++

## Abstract

Data processing on the edge offers advantages over cloud-based solutions, including reduced latency and lower energy consumption. However, to fully utilize edge SoCs, applications must be efficiently mapped onto these devices’ constituent heterogeneous processing units. This mapping is challenging, as modern SoCs incorporate diverse compute units, such as big.LITTLE architectures and GPUs with distinct performance characteristics. Furthermore, due to edge SoCs’ integration and resource constraints, execution on one processing unit can interfere with the runtime of others, complicating the construction of modular and composable performance models.

To address these challenges, we present BetterTogether, a flexible scheduling framework that enables fine-grained software pipelining on heterogeneous SoCs. Applications are provided as a sequence of stages, each with a CPU and GPU implementation. These stages can then be pipelined across the various processing units on the SoC. The novel component of BetterTogether is its ability to generate accurate and efficient pipeline schedules using a profile-guided performance model that captures execution time under representative intra-application interference. We demonstrate the portability of BetterTogether by evaluating it on three SoCs with GPUs from different vendors (NVIDIA, Arm, and Qualcomm) and using three computer vision edge workloads with different computational characteristics. Our performance model yields predictions that correlate strongly with measured results. Using these models, we construct efficient pipeline schedules specialized to each workload-platform combination, outperforming homogeneous GPU baselines in nearly all cases, with a geomean speedup of 2.14x and a maximum of 7.59x. Finally, we present a preliminary exploration with Google’s EdgeTPU, highlighting BetterTogether’s extensibility to incorporate an even wider variety of processing units into its backend.

<p class="paper-terms"><b>Index terms:</b> edge computing, heterogeneous computing, graphics processing units, multiprocessing systems, scheduling algorithms, performance modeling</p>

## I. Introduction {#sec-i}

While large-scale data processing is typically performed in the cloud on powerful GPU clusters, modern mobile and edge devices are becoming increasingly capable, incorporating high-performance SoC processors. Meanwhile, new applications and models are being designed for these resource-constrained devices, reducing memory and compute demands while maintaining sufficient fidelity. Edge computing offers several benefits, including lower latency <a class="ref" href="#ref-18">[18]</a>, <a class="ref" href="#ref-30">[30]</a>, reduced energy consumption <a class="ref" href="#ref-13">[13]</a>, and availability even without internet connectivity. As a result, edge processing is already seeing widespread adoption and is expected to grow rapidly in both deployment and demand <a class="ref" href="#ref-21">[21]</a>.

<figure id="fig-1">
<a class="fig-img" href="fig1.svg"><img src="fig1.svg" width="424" height="171" loading="lazy" decoding="async" alt="Grouped bar chart of execution time in milliseconds for three stages. Sort: little cores 3.3, medium 1.5, big 1.4, GPU 21.36. Build Radix Tree: little 9.5, medium 5.4, big 5.2, GPU 1.3. Build Octree: little 5.6, medium 2.0, big 2.1, GPU 1.5. All but 21.36 are read off the bars."></a>
<figcaption><b>Fig. 1.</b> The execution time of three pipeline stages on different processing units (PUs) on a Google Pixel shows significant variation. E.g., sorting is faster on big/medium CPU cores, while building a radix tree is faster on the GPU. This heterogeneity highlights the need to map stages to PUs to utilize compute resources effectively.</figcaption>
</figure>

Realizing the benefits of edge processing requires overcoming challenges, particularly in efficiently utilizing the underlying hardware. These devices typically integrate a range of *Processing Units* (PUs), including heterogeneous CPU cores (e.g., in big.LITTLE architectures), GPUs, and AI accelerators (e.g., TPU). Each PU has different computational characteristics that impact the efficiency with which it executes different tasks. For example, <a href="#fig-1">Fig. 1</a> illustrates the execution time of three tasks on four types of PUs within a Google Pixel 7a. This device features eight CPU cores across three tiers: 2 Cortex-X1 (big), 2 Cortex-A78 (medium), and 4 Cortex-A55 (little), along with an Arm Mali-G710 GPU. The evaluated tasks are a subset of the stages from a 3D octree construction pipeline commonly used in computer vision and robotics (discussed in <a href="#sec-iv-a">Sec. IV-A</a>) <a class="ref" href="#ref-25">[25]</a>. The results reveal significant performance differences: for the sorting task, the GPU performs poorly; for building the radix tree, the GPU is fastest; and for octree construction, the big and medium CPU cores perform comparably to the GPU.

**a) Heterogeneous Parallelism:** To efficiently process the application stages shown in <a href="#fig-1">Fig. 1</a>, one might consider a data-parallel approach, assigning different amounts of data to each PU based on its relative efficiency <a class="ref" href="#ref-8">[8]</a>, <a class="ref" href="#ref-41">[41]</a>. However, this strategy remains suboptimal, as it forces PUs to perform poorly suited tasks; e.g., the GPU would still handle some portion of sorting despite being inefficient. Fortunately, many edge applications have two properties that can be exploited for efficient execution: (1) they can be decomposed into stages, and (2) they process a *streaming* input, i.e., where small, independent inputs, such as frames, arrive continuously over time. Given these properties, edge platforms and applications are well-suited to *pipeline parallelism*, where stages can be mapped to the PU that provides the most efficient computation, e.g., considering <a href="#fig-1">Fig. 1</a>, the GPU can build the radix tree while the CPU performs sorting. The octree construction stage can be assigned to CPU or GPU, providing flexibility in the pipeline generation.

However, a given *pipeline schedule* (i.e., a mapping from stages to PUs) is not portable across devices. The landscape of edge hardware is highly diverse; for instance, in contrast to the Google Pixel described earlier, the NVIDIA Jetson Nano features a larger GPU but lacks heterogeneous CPU cores. Because of this, the optimal pipeline schedule for the Nano will differ from the optimal schedule for the Pixel. Therefore, a pipelining framework must be capable of creating schedules for a wide range of devices.

**b) Performance Models:** Developing effective pipeline schedulers requires accurate performance models for how each application stage performs across different PUs. Prior work often builds performance models using isolated benchmarks, i.e., profiling each PU independently and then composing the results to predict system-wide behavior <a class="ref" href="#ref-5">[5]</a>, <a class="ref" href="#ref-6">[6]</a>. While this modular approach is convenient, it breaks down on edge SoCs, where performance on one PU can be affected by activity on others <a class="ref" href="#ref-27">[27]</a>. As a result, models built in isolation often fail to capture intra-application interference, leading to inaccurate performance predictions <a class="ref" href="#ref-22">[22]</a>.

To illustrate these difficulties, we evaluated an edge image classification task: a pruned (sparsified) version of AlexNet <a class="ref" href="#ref-28">[28]</a>, <a class="ref" href="#ref-35">[35]</a> where each DNN layer is a pipeline stage. Following prior approaches, we build isolated performance models for each type of PU (e.g., big, medium, little CPUs, and GPU) on the Google Pixel. While the model predicted an optimal pipeline with a latency of 4.95 ms, the actual measured latency was 7.77 ms, nearly 57% slower than predicted. Our observations align with prior work, which has reported discrepancies of up to 60% between predicted and actual latency on Android devices <a class="ref" href="#ref-22">[22]</a>. Extending this analysis across multiple schedules, we observed low correlation between predicted and observed latencies (discussed in <a href="#sec-v">Sec. V</a>). These findings highlight the challenge of isolated performance models on edge devices, where system variability can undermine their accuracy when composed.

### A. *BetterTogether* {#sec-i-a}

We present *BetterTogether*, a framework for software pipelining on heterogeneous SoCs. Its key contribution is a performance modeling technique that provides accurate schedule prediction on a variety of edge devices, allowing *BetterTogether* to generate static pipeline schedules that outperform homogeneous implementations (both CPU and GPU).

The *BetterTogether* framework consists of two core components: a performance profiler and a pipeline optimizer, both integrated into an automated C++ implementation that enables end-to-end execution.

**a) *BetterTogether* Performance Profiler (*BT-Profiler*):** To address inaccurate performance models for edge devices, we introduce the *BT-Profiler*: a profiling method that captures intra-application interference. Like traditional models, *BT-Profiler* profiles each stage on each PU and builds a profiling table. However, to better reflect system conditions during application execution, it adds a controlled background load by assigning other application stages to the other PUs.

This background load is critical for performance prediction accuracy, as we observed execution time differences of up to 2.25× for certain stages when profiled with and without background load on the Google Pixel.

**b) *BetterTogether* Pipeline Optimizer (*BT-Optimizer*):** Using the profiling table from the previous step, *BT-Optimizer* formulates the schedule optimization problem as a set of linear constraints and solves it using an off-the-shelf solver. The result is a pipeline schedule that maps application stages to specific PUs on the target device. When generating pipeline schedules, *BT-Optimizer* incorporates an additional constraint: it not only seeks to minimize latency but also filters out schedules that underutilize the device. These schedules yield better performance and preserve the conditions under which the performance models were constructed.

**c) *BetterTogether* Implementer (*BT-Implementer*):** Finally, the *BT-Implementer* executes the pipeline on the target system, managing concurrent execution and synchronization between PUs. Since *BetterTogether* targets shared-memory SoCs, *BT-Implementer* does not perform explicit memory transfers. Instead, PUs communicate through shared main memory using concurrent queues. Beyond producing the final application deployment, *BT-Implementer* is a rigorous empirical tool for exploring and evaluating pipeline schedules across diverse edge platforms.

**d) Evaluation:** We evaluate *BetterTogether* on three computer vision applications with varying computational characteristics: a dense DNN, a sparse DNN, and a 3D octree pipeline. To highlight the portability of *BetterTogether*, our evaluation systems span three widely deployed edge SoCs across three vendors: a Google Pixel 7a (Arm-based), OnePlus 11 (Qualcomm), and NVIDIA Jetson Nano.

We evaluate the accuracy of our performance models, showing that the *BetterTogether* performance modeling is strongly correlated with actual execution time and, thus, can effectively guide the construction of efficient schedules. In contrast, prior performance modeling techniques show lower correlation with actual execution time, especially for the ARM and NVIDIA SoCs for sparse applications. Using these accurate and efficient schedules, we show that *BetterTogether* produces efficient static schedules, with average speedups of 2.14× over GPU-only and 7.59× over CPU-only implementations. Beyond CPUs and GPUs, we further demonstrate the extensibility of *BetterTogether* by incorporating a mobile AI accelerator (Google’s EdgeTPU). Although preliminary, this exploration highlights the flexibility of *BetterTogether* and the potential benefits of leveraging emerging AI accelerators.

*Contributions:* We propose *BetterTogether*:

- A performance modeling approach that accounts for intra-application interference and accurately predicts the runtime of pipeline schedules (<a href="#sec-iii-c">Sec. III-C</a>).
- A static pipeline generator for heterogeneous edge SoCs that can efficiently implement pipeline schedules across a variety of devices (<a href="#sec-iii-e">Sec. III-E</a>).
- An evaluation showing that *BetterTogether* is effective across different edge devices and applications, all with differing characteristics, with a geomean speedup of 2.14× over homogeneous pipelines (<a href="#sec-v">Sec. V</a>).

Our implementation of *BetterTogether* is open source and available at <https://github.com/ucsc-redwood/better-together>.

## II. Background {#sec-ii}

### A. Heterogeneous System-on-Chips (SoCs) {#sec-ii-a}

Heterogeneous SoCs integrate CPUs, GPUs, and accelerators on a single silicon die and are connected to a single pool of DRAM. These SoCs frequently adopt a *Unified Memory Architectures* (UMAs), where all PUs share a common pool of DRAM through a centralized memory controller and a unified physical address space <a class="ref" href="#ref-19">[19]</a>, <a class="ref" href="#ref-39">[39]</a>, <a class="ref" href="#ref-51">[51]</a>. Some, like NVIDIA Jetson <a class="ref" href="#ref-32">[32]</a>, also support shared last-level caches between CPU and GPU cores. This contrasts with larger heterogeneous systems found in the data center systems, which use discrete GPUs (dGPUs) with dedicated VRAM connected via PCIe or NVLink. Mobile SoCs commonly feature heterogeneous CPU designs, such as big. LITTLE architecture, combining high-performance *big* cores with energy-efficient *little* cores. Some devices, such as the Google Pixel (<a href="#sec-i">Sec. I</a>), also include *medium* cores for balanced performance. The OS dynamically schedules tasks across these cores to optimize power and performance.

**a) Big cores (CPU):** are designed for high single-threaded performance, often serving as the primary processor for latency-sensitive tasks. They feature out-of-order execution, superscalar pipelines, large L2 caches (256–1024 KiB for Cortex-X1), and high clock speeds (up to 3.2 GHz for Cortex-X3), along with advanced branch prediction and prefetching. Given these characteristics, they are ideal for tasks with unbalanced parallelism or irregular memory access, such as sparse linear algebra and graph traversal.

**b) Little cores (CPU):** prioritize energy efficiency with simpler in-order pipelines, smaller L2 caches (256–512 KiB), and lower clock speeds (1.7–2.0 GHz). While they have lower IPC, their power efficiency makes them well-suited for lightweight tasks (e.g., max-pooling in CNNs), though less effective for compute- or memory-intensive tasks.

**c) Graphics Processing Units (GPU):** Our work focuses on integrated GPUs (iGPU) on edge platforms, which operate within a UMA and thus, enable efficient, fine-grained collaboration with other PUs. Architecturally, GPUs consist of multiple *Streaming Multiprocessors* (SMs), each with many lightweight SIMT cores that execute threads in lockstep groups (e.g., warps of size 32 in NVIDIA architectures, but varying sizes in other GPUs). This execution model excels on regular workloads with uniform control flow and coalesced memory accesses, such as dense linear algebra. However, their performance suffers from thread divergence or non-coalesced access, making GPUs less effective for sparse or irregular tasks like graph traversals.

<span id="sec-ii-a0d"></span>**d) AI Accelerators:** Modern SoCs also integrate domain-specific processing units optimized for machine learning workloads. Unlike the general SIMT execution model used by GPUs, these accelerators adopt architectures specialized for tensor operations on dense linear algebra kernels, such as *General Matrix–Matrix Multiplication* (GEMM) and convolution. They often natively support reduced-precision arithmetic (e.g., INT8, BF16, FP16) for improved efficiency. E.g., Google’s Tensor Processing Unit (TPU) <a class="ref" href="#ref-29">[29]</a>, Apple’s Neural Engine, and other vendor-specific accelerators. Compared to CPUs and GPUs, AI accelerators are less flexible but deliver significantly higher performance-per-watt on GEMM and convolution machine learning tasks <a class="ref" href="#ref-46">[46]</a>.

### B. Heterogeneous Programming Models {#sec-ii-b}

Heterogeneous SoCs are typically programmed using a host-device model, where the CPU (host) coordinates execution on the GPU/Accelerator (device). A *kernel* is a small, self-contained unit of computation. To exploit many-core systems, developers use *data parallelism*, executing the same kernel across multiple data subsets simultaneously.

**a) Host-side:** Host-side parallelism typically involves spawning multiple threads, each processing a data subset in parallel. Typically, the OS dynamically assigns threads to cores; however, developers can improve performance stability by pinning threads to specific cores. On Linux, this can be done using interfaces such as `sched_setaffinity()` or `pthread_setaffinity_np()`. Android inherits these Linux kernel features and extends them with `cpuset` and `cgroup` mechanisms. However, not all platforms support explicit thread affinity, and some older kernels or embedded systems may restrict certain core pinning. E.g., macOS uses Apple’s heterogeneous M-series chips but lacks APIs to assign threads to specific cores, which limits fine-grained scheduling.

**b) Device-side:** On the GPU device side, parallel computations are executed using *General-Purpose GPU* (GPGPU) frameworks such as <a class="added" href="https://developer.nvidia.com/cuda-zone">CUDA</a> <a class="ref" href="#ref-43">[43]</a> and <a class="added" href="https://www.vulkan.org/">Vulkan</a> Compute <a class="ref" href="#ref-49">[49]</a>. These systems provide APIs for device management and rely on compute languages like CUDA/C++ or SPIR-V to program thread-level parallelism under a hierarchical *Single Instruction, Multiple Threads* (SIMT) model. A GPU kernel (written in a GPU programming language) is launched across a large number of lightweight threads organized into *thread blocks* (in CUDA) or *workgroups* (in Vulkan). These groups can execute cooperatively, sharing local memory and allowing for efficient built-in synchronization. This hierarchy maps naturally onto the GPU hardware, which executes threads in the same group on the same SM. The host launches device kernels asynchronously using *streams* (for CUDA) or *Command Queues* in Vulkan. This enables overlapping execution between CPU and GPU tasks.

On the accelerator device side, each vendor typically provides specific APIs, but it is often a declarative, graph-based programming model. An example for mobile SoCs is the Android <a class="added" href="https://developer.android.com/ndk/guides/neuralnetworks">*Neural Networks API*</a> (NNAPI) <a class="ref" href="#ref-47">[47]</a>, which is a C API designed for executing ML tensor operations. With NNAPI, applications construct a computation graph composed of predefined tensor operators (e.g., matrix multiplications and convolutions) and their operands. The API implementation then ships the computation to its accelerators. The developer is still responsible for binding input/output memory buffers and for invoking and synchronizing execution. The predefined operator set heavily relies on vendor-specific system, including both hardware and software availability.

## III. *BetterTogether* Framework {#sec-iii}

We now present *BetterTogether*, a framework for software pipelining on heterogeneous SoCs. *BetterTogether* provides accurate performance models on edge devices by emulating realistic intra-application background loads and thus, can accurately provide efficient pipeline schedules across a variety of applications and devices.

### A. *BetterTogether* Overview {#sec-iii-a}

*BetterTogether* operates on streaming applications that consist of a sequence of smaller computational tasks, referred to as *compute kernels* (see <a href="#sec-iii-b">Sec. III-B</a>; e.g., sorting, prefix sum, convolution). Thus, *BetterTogether* can create software pipelines where kernels are mapped to different PUs on the device. <a href="#fig-2">Figure 2</a> shows an overview of *BetterTogether*, organized into three stages: *Inputs* (1–2), *Schedule Generation* (3–4), and *Pipeline Execution* (5).

<figure id="fig-2" class="wide">
<a class="fig-img" href="fig2.svg"><img src="fig2.svg" width="639" height="137" loading="lazy" decoding="async" alt="Overview diagram in three panels. Inputs: application stages S1 to S7 and an affinity map listing four little cores, two medium cores, two big cores, and one integrated GPU. Schedule generation: an interference-aware profiling table of stages by PUs feeds a solver. Pipeline execution: stages from several inputs overlap across the four PUs, compared with a GPU-only baseline that runs the stages one after another."></a>
<figcaption><b>Fig. 2.</b> <i>BetterTogether</i> overview. (1) The input application is provided as a sequence of stages. (2) The target system describes multiple types of PUs. (3) An interference-aware profiling table is constructed. (4) A multi-stage solver generates efficient pipeline schedules that meet a utilization threshold. (5) <i>BetterTogether</i> efficiently executes the schedule.</figcaption>
</figure>

1. **Host/Device Code**: The *BetterTogether* input requires kernel implementations on both the host and the device side (e.g., as in <a href="#fig-4">Fig. 4</a>) for the application.
2. **Target System Specification**: The *BetterTogether* input also requires PU (e.g., CPU and GPU) information for the target device, including an *affinity map* of threads to CPU type (e.g., big or little).
3. **Performance Profiler (*BT-Profiler*)**: Using the inputs, the *BT-Profiler* profiles kernels across the device PUs. It constructs a 2D *profiling table* of execution times, where the rows are the kernels and the columns are the PUs. To improve accuracy, each kernel is profiled within a simulated pipeline environment, where other PUs concurrently execute kernels from the same application. This setup mimics realistic intra-application interference, and thus, more accurate performance models can be built from the profiling table.
4. **BetterTogether Optimizer (*BT-Optimizer*)**: Using the profiling table, the *BT-Optimizer* formulates and solves constraints to minimize latency while maximizing system utilization. This produces candidate *schedule*, i.e., a mapping of stages to PUs.
5. **Pipeline Implementer (*BT-Implementer*)**: The *BT-Implementer* takes the schedule and generates a pipelined C++ implementation that spawns threads, manages concurrent queues, and dispatches kernels to the appropriate PUs. To account for small modeling inaccuracies, the *BT-Implementer* can be used to execute and evaluate several of the top schedules to select the best-performing schedule.

The result is an efficient software pipeline tailored to the target system, minimizing latency while maintaining high system utilization. The entire process in components (3–5) is fully automated: *BetterTogether* delivers end-to-end optimization by constructing efficient pipeline schedules from user-provided input code, with minimal human intervention.

### B. *BetterTogether* Terminology {#sec-iii-b}

We now describe the terminology used in this paper. A *Stage* represents a unit of computation and has a well-defined input and output specification. A *Compute Kernel* (kernel) implements a stage. Kernels are implemented across multiple backends (<a class="added" href="https://www.openmp.org/">OpenMP</a>, CUDA, Vulkan) to support cross-platform execution (e.g., in <a href="#fig-3">Fig. 3</a>). Example codes are shown in <a href="#fig-4">Fig. 4</a>, where `morton32` is a function that computes the Morton encoding of a given 3D point cloud data. Because we target UMA systems, kernels operate directly on raw pointers to inputs, outputs, and constants. A *Chunk* refers to one or more contiguous stages and serves as the basic unit of scheduling. An *Application* is a sequence of chunks, where the output of one chunk serves as the input to the next.

<figure id="fig-3">
<a class="fig-img" href="fig3.svg"><img src="fig3.svg" width="324" height="242" loading="lazy" decoding="async" alt="Workflow diagram. The user provides several implementations of each stage: C++ OpenMP, CUDA, Vulkan, NNAPI, and other backends. These are profiled on each target system, such as Google Pixel or NVIDIA Jetson, in about 10 minutes. BT-Optimizer then produces optimized schedules in under 50 ms, with an optional autotuning step of about 200 seconds, before deployment."></a>
<figcaption><b>Fig. 3.</b> End-to-end workflow diagram of <i>BetterTogether</i>.</figcaption>
</figure>

At the system level: The *UsmBuffer* is a unified memory buffer allocated in the shared DRAM of the SoC. The UsmBuffer provides pointers in both host-side code and device-side code. We implemented this using C++ `std::pmr::vector` as the front-end and supplied it with backend-specific allocators, such as `cudaMallocManaged` in CUDA, or `VkBuffer` in Vulkan. This design creates a unified view of data for both the host and device and ensures zero-copy memory access, eliminating data movement overhead.

<figure id="fig-4" class="fig-code">

Listing (1) CPU kernel (OpenMP)

```c
void run_stage_1_cpu(in, out, N) {
  #pragma omp parallel for
  for (int i = 0; i < N; ++i)
    out[i] = morton32(in[i]);
}
```

Listing (2) GPU kernel (CUDA)

```c
__global__ void run_stage_1_gpu(in, out, N) {
  int idx = threadIdx.x + blockDim.x * blockIdx.x;
  int stride = blockDim.x * gridDim.x;
  for (int i = idx; i < N; i += stride)
    out[i] = morton32(in[i]);
}
```

<figcaption>

<b>Fig. 4.</b>
Parallel Morton-key stage implementation in the Octree application. The CPU version uses `OpenMP` for work distribution across all cores. The GPU version maps iterations across threads in `CUDA`. The `Vulkan` version follows a similar logic using `gl_LocalInvocationID`, `gl_WorkGroupSize`, and `gl_NumWorkGroups` (implemented in OpenCL).

</figcaption>
</figure>

### C. The *BetterTogether* Performance Profiler {#sec-iii-c}

A limitation of prior works is that they failed to capture performance accurately when the system is fully occupied, leading to unreliable predictions, especially for edge devices. Our experiments showed that the little core on Android devices can degrade performance by ≈ 1.38× when the system is fully utilized. Surprisingly, GPU can achieve ≈ 2× speedup under heavy load[^1]. These inaccuracies propagate to the optimization stage, resulting in suboptimal schedules. To address this problem, we present the *BT-Profiler*, which incorporates interference-aware profiling by executing each stage under two execution modes: (1) *isolated*, where the stage runs alone on its assigned PU without external interference, and (2) *interference-heavy*, where synthetic stages’ computations are co-scheduled on other PUs to simulate intra-application interference. Specifically, we introduce controlled interference by having all other PUs run the same computation as the measuring PU during profiling. During this period, we record only the throughput processed by the measuring PU. This simulation ensures that the measured performance accounts for contention and synchronization overhead commonly encountered in real pipeline processing.

[^1]: We hypothesize the speedup is due to GPU frequency boosting under heavy CPU load by vendor-specific firmware. See <a href="#sec-v-c">Sec. V-C</a> for details.

Finally, the *BT-Profiler* characterizes the performance of each pipeline stage on different PUs using a black-box profiling methodology. We directly measure the observable execution time and throughput of each stage and do not use any source-level inspection or micro-architectural modeling. Latency is measured using high-resolution hardware timers, utilizing the *ARM Generic Timer Framework* on the host, and CUDA event pairs or Vulkan timestamp queries on the device. Throughput is measured by counting how many times the stage completes execution within a fixed time duration. Each measurement is executed 30 times, and the mean execution time is recorded to reduce measurement noise. The resulting latency values are aggregated into a *profiling table*; this table has a row for every stage <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>s</mi></math> and a column for every PU <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>p</mi></math>. Entry <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>s</mi><mo>,</mo><mi>p</mi></mrow></math> denotes the average latency of stage <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>s</mi></math> when executed on PU type <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>p</mi></math>. In this work, collecting a single profiling table takes on average ≈ 6 minutes per device per application.

### D. The *BetterTogether* Optimizer {#sec-iii-d}

Given a profiling table, the next task is to produce an efficient pipeline schedule. This search must efficiently navigate a combinatorially large space. E.g., given a 9-stage AlexNet pipeline running on a Google Pixel with four little, two medium, two big cores, and one GPU, there are <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msup><mn>4</mn><mn>9</mn></msup><mo>≈</mo><mn>262</mn><mi>K</mi></mrow></math> possible schedule instances. To navigate this space, we propose a three-step optimization approach: first, using linear programming to optimize for a utilization threshold; then, a manual search to minimize latency; and then an optional autotuning step that executes a small number of pipelines on the actual device to account for small modeling inaccuracies. Our optimization routine requires two inputs: an *affinity map*, including PU types, the list of available processors per type, and their core IDs; and the *interference-aware* profiling table generated from *BT-Profiler*.

**a) Step One: Optimizing Utilization:** Similar to prior work <a class="ref" href="#ref-17">[17]</a>, we first use linear programming constraints; however, rather than minimizing pipeline latency, we first filter pipeline schedules that maximize utilization. To do this, we introduce a new objective called *Gapness*, defined as the difference between the execution time of the longest and shortest chunk. The key insight is that optimizing for gapness yields schedules whose predicted runtimes more accurately reflect the conditions under which interference-aware profiling data were collected. We implement our constraints in the SMT solver, which includes support for minimizing and maximizing constraints. The formulation is as follows:

<span id="sec-iii-d0b"></span>**b) Step Two: Optimizing Latency:** The previous optimization produces a single schedule that minimizes gapness and thereby maximizes utilization. However, high utilization does not always translate to low latency, as stages may be assigned to PUs that compute inefficiently for certain tasks (e.g., assigning sorting to the GPU, as illustrated in <a href="#fig-1">Fig. 1</a>). To address this limitation, we perform a second optimization that explicitly targets latency. Instead of generating just one schedule, we produce a set of diverse candidates (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>𝒦</mi><mo>=</mo><mn>20</mn></mrow></math> in this work), each with a different assignment of stages to PUs. To ensure diversity, we iteratively block previously found solutions by adding a constraint that prevents the solver from returning the same schedule:

<div class="equation" id="eq-c5"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><munder><mo>∑</mo><mrow><mi>i</mi><mo>∈</mo><mi>𝒩</mi></mrow></munder><msub><mi>x</mi><mrow><mi>i</mi><mo>,</mo><msubsup><mi>σ</mi><mi>i</mi><mrow><mo stretchy="true" form="prefix">(</mo><mo>ℓ</mo><mo stretchy="true" form="postfix">)</mo></mrow></msubsup></mrow></msub><mo>≤</mo><mrow><mo stretchy="true" form="prefix">|</mo><mi>𝒩</mi><mo stretchy="true" form="postfix">|</mo></mrow><mo>−</mo><mn>1</mn><mi>.</mi></mrow></math><span class="eq-no">(C5<sub>ℓ</sub>)</span></div>

Here, <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><msup><mi>σ</mi><mrow><mo stretchy="true" form="prefix">(</mo><mo>ℓ</mo><mo stretchy="true" form="postfix">)</mo></mrow></msup></math> denotes the <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mo>ℓ</mo></math>-th schedule returned by the solver, where <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msubsup><mi>σ</mi><mi>i</mi><mrow><mo stretchy="true" form="prefix">(</mo><mo>ℓ</mo><mo stretchy="true" form="postfix">)</mo></mrow></msubsup><mo>∈</mo><mi>𝒞</mi></mrow></math> indicates the PU assigned to stage <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>i</mi></math>. We can then straightforwardly sort the candidate schedules by latency (i.e., by <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>T</mi><mo>max</mo></msub></math>) to obtain schedules that have both low latency and high utilization.

Interestingly, we found that the resulting top-ranked schedules often show contiguous groups of similar performance according to the model. This is likely because they preserve the same *critical* assignments, and mapped the most expensive stages to high-performance PUs, while varying only the placement of cheaper stages across less capable PUs. As a result, schedules tend to cluster into *performance tiers*. E.g., the top five schedules may all have similar latencies (e.g., around 11.2 ms, within ±6%). In comparison, the next group of ten schedules drops significantly, forming a second tier with latencies around 17 ms (±5%).

**c) Optional Step Three: Autotuning:** Given the sorted schedules from the previous stage, we now perform the final stage, which consists of running concrete schedules on the actual device. While overall, we find a high correlation between our performance estimates and actual execution time (see <a href="#sec-v-b">Sec. V-B</a>), there may still be small inaccuracies, especially within the same performance tier. Since each evaluation is brief and only a few pipelines are executed, this step completes quickly relative to the cost of the initial optimization. By measuring the actual latency of the top schedules, the best-performing schedule is selected.

**d) Notation and Decision Variables:**

<dl class="notation">
<div><dt><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>N</mi></math></dt><dd>Total number of pipeline stages</dd></div>
<div><dt><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>N</mi><mi>i</mi></msub></math></dt><dd>The pipeline stage <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>i</mi></math>, with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>i</mi><mo>∈</mo><mi>𝒩</mi><mo>=</mo><mo stretchy="false" form="prefix">{</mo><mn>0</mn><mo>,</mo><mi>…</mi><mo>,</mo><mi>N</mi><mo>−</mo><mn>1</mn><mo stretchy="false" form="postfix">}</mo></mrow></math></dd></div>
<div><dt><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>𝒞</mi></math></dt><dd>PU classes: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>𝒞</mi><mo>=</mo><mo stretchy="false" form="prefix">{</mo><msub><mi>c</mi><mn>1</mn></msub><mo>,</mo><mi>…</mi><mo>,</mo><msub><mi>c</mi><mi>M</mi></msub><mo stretchy="false" form="postfix">}</mo></mrow></math></dd></div>
<div><dt><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>t</mi><mrow><mi>i</mi><mo>,</mo><mi>c</mi></mrow></msub></math></dt><dd>Profiled latency of stage <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>i</mi></math> on PU <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>c</mi></math></dd></div>
<div><dt><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><msub><mi>x</mi><mrow><mi>i</mi><mo>,</mo><mi>c</mi></mrow></msub></math></dt><dd>Decision variable: <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>x</mi><mrow><mi>i</mi><mo>,</mo><mi>c</mi></mrow></msub><mo>∈</mo><mo stretchy="false" form="prefix">{</mo><mn>0</mn><mo>,</mo><mn>1</mn><mo stretchy="false" form="postfix">}</mo></mrow></math>; <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>x</mi><mrow><mi>i</mi><mo>,</mo><mi>c</mi></mrow></msub><mo>=</mo><mn>1</mn><mo>⇔</mo></mrow></math> stage <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>i</mi></math> runs on PU <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>c</mi></math></dd></div>
<div><dt><math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>T</mi><mo>min</mo></msub><mo>,</mo><msub><mi>T</mi><mo>max</mo></msub></mrow></math></dt><dd>Lower and upper bounds of chunk runtimes</dd></div>
</dl>

**e) Constraints 1:** Exactly one PU per stage:

<div class="equation" id="eq-c1"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>∀</mo><mi>i</mi><mo>∈</mo><mi>𝒩</mi><mo>:</mo><mspace width="1.0em"></mspace><munder><mo>∑</mo><mrow><mi>c</mi><mo>∈</mo><mi>𝒞</mi></mrow></munder><msub><mi>x</mi><mrow><mi>i</mi><mo>,</mo><mi>c</mi></mrow></msub><mo>=</mo><mn>1</mn></mrow></math><span class="eq-no">(C1)</span></div>

**f) Constraints 2:** Contiguity; let <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>i</mi><mo>&lt;</mo><mi>j</mi><mo>&lt;</mo><mi>k</mi></mrow></math>. Stages mapped to the same PU must form a single chunk:

<div class="equation" id="eq-c2"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mrow><mo stretchy="true" form="prefix">(</mo><msub><mi>x</mi><mrow><mi>i</mi><mo>,</mo><mi>c</mi></mrow></msub><mo>∧</mo><msub><mi>x</mi><mrow><mi>k</mi><mo>,</mo><mi>c</mi></mrow></msub><mo stretchy="true" form="postfix">)</mo></mrow><mo>⇒</mo><msub><mi>x</mi><mrow><mi>j</mi><mo>,</mo><mi>c</mi></mrow></msub></mrow></math><span class="eq-no">(C2)</span></div>

**g) Constraints 3a, 3b:** Per-Chunk Runtime Bounds: Let <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>y</mi><mrow><mi>c</mi><mo>,</mo><mi>i</mi><mo>,</mo><mi>j</mi></mrow></msub><mo>=</mo><msubsup><mo>⋀</mo><mrow><mi>k</mi><mo>=</mo><mi>i</mi></mrow><mi>j</mi></msubsup><msub><mi>x</mi><mrow><mi>k</mi><mo>,</mo><mi>c</mi></mrow></msub></mrow></math>, which evaluates to 1 if and only if all stages from index <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>i</mi></math> to <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>j</mi></math> are assigned to PU <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>c</mi></math>. That is, if <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo stretchy="true" form="prefix">[</mo><mi>i</mi><mo>,</mo><mi>j</mi><mo stretchy="true" form="postfix">]</mo></mrow></math> forms a maximal chunk on PU <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mi>c</mi></math>. For every such chunk, we impose upper and lower bounds on its total runtime:

<div class="equation" id="eq-c3a"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>y</mi><mrow><mi>c</mi><mo>,</mo><mi>i</mi><mo>,</mo><mi>j</mi></mrow></msub><mo>⇒</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mi>i</mi></mrow><mi>j</mi></munderover><msub><mi>t</mi><mrow><mi>k</mi><mo>,</mo><mi>c</mi></mrow></msub><mo>≤</mo><msub><mi>T</mi><mo>max</mo></msub></mrow></math><span class="eq-no">(C3a)</span></div>

<div class="equation" id="eq-c3b"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><msub><mi>y</mi><mrow><mi>c</mi><mo>,</mo><mi>i</mi><mo>,</mo><mi>j</mi></mrow></msub><mo>⇒</mo><munderover><mo>∑</mo><mrow><mi>k</mi><mo>=</mo><mi>i</mi></mrow><mi>j</mi></munderover><msub><mi>t</mi><mrow><mi>k</mi><mo>,</mo><mi>c</mi></mrow></msub><mo>≥</mo><msub><mi>T</mi><mo>min</mo></msub></mrow></math><span class="eq-no">(C3b)</span></div>

**h) Objective:** We can now optimize for device utilization by minimizing *Gapness*, i.e., the difference between the longest executing chunk and the shortest executing chunk.

<div class="equation" id="eq-o1"><math display="block" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mo>min</mo><mrow><mo stretchy="true" form="prefix">(</mo><msub><mi>T</mi><mo>max</mo></msub><mo>−</mo><msub><mi>T</mi><mo>min</mo></msub><mo stretchy="true" form="postfix">)</mo></mrow></mrow></math><span class="eq-no">(O1)</span></div>

**i) Solver Implementation:** We encode constraints [(C1)](#eq-c1)–[(C5<sub>ℓ</sub>)](#eq-c5) and objective [(O1)](#eq-o1) to <a class="added" href="https://github.com/Z3Prover/z3">*z3*</a> via its Python API <a class="ref" href="#ref-15">[15]</a>. For our Pixel 7a case study (with <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>N</mi><mo>=</mo><mn>9</mn></mrow></math> stages and <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>M</mi><mo>=</mo><mn>4</mn></mrow></math> PUs), each solver invocation completes in <50 ms on a commodity laptop. During the autotuning phase, we evaluate a set of <math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>𝒦</mi><mo>=</mo><mn>20</mn></mrow></math> candidate schedules produced by the solver. Each candidate is executed for a fixed interval of 10 seconds to measure its throughput, and the best one is then selected.

### E. *BetterTogether* Pipeline Implementer {#sec-iii-e}

We now describe how the static pipeline schedules generated by *BT-Optimizer* are implemented and executed on the target system. We describe how the application data is encapsulated (in a *TaskObject*) and how the PU kernels are launched and managed (*dispatcher threads*), describing both the CPU and GPU cases.

**a) TaskObject:** A *TaskObject* is a container that holds all memory buffers and metadata required to execute an application from the first to the final stage. It primarily consists of *UsmBuffers* (defined in <a href="#sec-iii-b">Sec. III-B</a>), which include both persistent data and intermediate scratchpad memory used by individual stages. A *TaskObject* may also contain constants or scalar parameters, e.g., input dimensions. In addition to unified buffers, a *TaskObject* can also include host- and device-only memory, depending on stage requirements. For example, a GPU radix sort kernel may contain device-local memory for temporary histograms that are not needed by the host kernels. To avoid memory allocation overhead during execution, we pre-allocate scratchpad regions.

**b) Dispatcher Threads:** The *BT-Implementer* uses a multi-buffering approach by allocating multiple *TaskObjects* to enable overlapping execution of pipeline stages. It executes pipeline schedules using a fixed number of long-lived *dispatcher threads*, one for each pipeline chunk. These dispatcher threads communicate through lightweight, lock-free *single-producer, single-consumer (SPSC) queues*, which pass pointers to *TaskObjects* between pipeline chunks.

Recall that each chunk consists of one or more stages. Each dispatcher thread repeatedly performs the following:

1. Pop a *TaskObject* pointer from the previous queue.
2. Synchronize all memory buffers required by this chunk to be up-to-date and visible to the designated PU.
3. Dispatches the *compute kernel* for each stage within that chunk in sequence.
4. Yield until all dispatched compute kernels in the chunk have completed execution.
5. Push the pointer of the *TaskObject* to the next queue.

The dispatcher thread itself does not participate in the computation. This setup allows multiple chunks to be executed concurrently, enabling efficient overlapping of the CPUs/GPU computations. Once all chunks have processed a *TaskObject*, it is reset and pushed back to the first queue, effectively recycling it for subsequent use.

**c) CPU Executions:** For a CPU chunk (e.g., big or little cores), the dispatcher thread sequentially invokes the OpenMP compute kernels for each stage in that chunk. To ensure each chunk runs on the desired CPU core type, the dispatcher passes affinity information to the worker thread, which then calls `sched_setaffinity()` to bind itself to the specified core. Because OpenMP includes implicit synchronization, the dispatcher thread yields after invoking the compute kernels, allowing the OpenMP worker threads to execute the stage. This behavior prevents the dispatcher from occupying CPU resources during compute kernel execution. Moreover, OpenMP internally uses a thread pool, which helps avoid the overhead of frequent thread creation and teardown.

**d) GPU Executions:** On CUDA-enabled platforms, the dispatcher thread first issues prefetching hints for all the UsmBuffers associated with this chunk by calling `cudaStreamAttachMemAsync()`, indicating that the GPU will access the data. The driver can use these prefetching hints to optimize the coherence operations. Next, the dispatcher sequentially submits each compute kernel to the CUDA stream associated with the chunk using `cuLaunchKernel()`. These kernel launches are non-blocking; execution proceeds asynchronously on the GPU stream. Finally, we use `cudaStreamSynchronize()` to ensure all memory and compute operations in the stream complete before proceeding.

Similarly, on Vulkan platforms, `VkFence` objects are used to track kernel completion and enforce execution order. Through `vkCmdPipelineBarrier` <a class="ref" href="#ref-48">[48]</a>, Vulkan enables the user to precisely define when a memory operation (e.g., CPU write or GPU read) becomes visible. These memory regions are then recorded into a `VkCommandBuffer`. Each compute kernel (implemented as shaders for Vulkan) is recorded sequentially into the command buffer. After recording, the dispatcher submits the command buffer to a dedicated `VkQueue` associated with the chunk, along with a `VkFence` object to track completion.

## IV. Experimental Setup {#sec-iv}

We evaluated both performance model accuracy and pipeline execution performance across four heterogeneous edge platforms: two distinct mobile SoCs and an embedded SoC evaluated in both normal and low-power modes, treated as separate devices. All host-side code, including OpenMP and Vulkan dispatch logic, is compiled using `clang`. Device-side kernel code is compiled separately per backend: CUDA kernels are compiled with `nvcc`. Vulkan compute shaders are written in GLSL and compiled offline to SPIR-V (v1.3) using `glslc`, targeting Vulkan 1.3.251.

We use a custom profiling framework built on top of <a class="added" href="https://github.com/google/benchmark">*Google Benchmark*</a> <a class="ref" href="#ref-20">[20]</a>, extended to support multi-stage pipelines and configurable hardware affinity. Each run consists of 30 tasks, and we report the total end-to-end latency across all stages. For accurate intra-stage measurements, each pipeline stage is instrumented with a cycle-accurate logger that reads the `cntvct_el0` register on ARM64. On Jetson platforms, we use <a class="added" href="https://developer.nvidia.com/nsight-systems">NVIDIA Nsight Systems</a> to verify core utilization and confirm that execution respects affinity and PU mappings. All reported results are measured after warmup, excluding GPU initialization overhead.

### A. Evaluated Applications {#sec-iv-a}

We evaluated three representative workloads with distinct computational patterns: (1) *AlexNet-dense*, (2) *AlexNet-sparse*, and (3) *Octree*; each representing regular, irregular, and mixed computational patterns, respectively. These workloads are commonly used in computer vision tasks, particularly in resource-constrained environments, due to their modest computational and memory demands. <a href="#tab-i">Table I</a> summarizes the key characteristics of the evaluated applications, highlighting the diversity in input types and computational patterns across dense and sparse models.

<figure id="tab-i" class="fig-table">
<figcaption><b>Table I.</b> Characteristics of evaluated applications. PC stands for Point Cloud in the Octree application</figcaption>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Application</th><th scope="col">Input</th><th scope="col" class="num">Stages</th><th scope="col">Characteristics</th></tr></thead>
<tbody>
<tr><th scope="row">AlexNet-Dense</th><td>Image</td><td class="num">9</td><td>Dense Linear Algebra</td></tr>
<tr><th scope="row">AlexNet-Sparse</th><td>Image</td><td class="num">9</td><td>Sparse Linear Algebra</td></tr>
<tr><th scope="row">Octree</th><td>PC</td><td class="num">7</td><td>Mixed Sparse & Dense</td></tr>
</tbody>
</table>
</div>
</figure>

**a) AlexNet-dense:** AlexNet-dense performed image classification using a standard dense *Convolutional Neural Network* (CNN) architecture. It represented regular, structured computation dominated by dense linear algebra operations, primarily convolutions. The network consisted of nine sequential stages: four convolutional layers, each followed by a max-pooling operation, and a final fully connected (linear) layer. The convolutional stages dominated the computation, while the final linear layer was relatively lightweight. We used the standard <a class="added" href="https://www.cs.toronto.edu/~kriz/cifar.html">CIFAR-10</a> dataset <a class="ref" href="#ref-34">[34]</a>, with AlexNet-dense processing one image per task.

**b) AlexNet-sparse:** AlexNet-sparse shared the same network structure as the dense variant but applied structured pruning to reduce model size and computation. We used <a class="added" href="https://github.com/NVlabs/condensa">Condensa</a> <a class="ref" href="#ref-28">[28]</a> to prune the convolutional layers, resulting in weight tensors stored in *Compressed Sparse Row* (CSR) format. This introduced irregular memory access patterns and sparse computation, making AlexNet-sparse representative of workloads with irregular sparsity. We also used the standard CIFAR-10 dataset; however, since the sparse variant has a significantly lower per-image compute cost, we process batches of 128 images per task, as shown in Tab. tab:alexnet-layout.

<figure id="tab-ii" class="fig-table">
<figcaption><b>Table II.</b> CIFAR-10 AlexNet variant. All conv layers use 3 × 3 kernels with stride 1 and padding 1. Pooling uses 2 × 2 with stride 2.</figcaption>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Layer</th><th scope="col">Shape</th><th scope="col">Kernel</th><th scope="col">Act.</th></tr></thead>
<tbody>
<tr><th scope="row">Input</th><td>(128, 3, 32, 32)</td><td>–</td><td>–</td></tr>
<tr><th scope="row">Conv1</th><td>(128, 16, 32, 32)</td><td>3×3, 3→16</td><td>ReLU</td></tr>
<tr><th scope="row">Pool1</th><td>(128, 16, 16, 16)</td><td>2×2 pool</td><td>–</td></tr>
<tr><th scope="row">Conv2</th><td>(128, 32, 16, 16)</td><td>3×3, 16→32</td><td>ReLU</td></tr>
<tr><th scope="row">Pool2</th><td>(128, 32, 8, 8)</td><td>2×2 pool</td><td>–</td></tr>
<tr><th scope="row">Conv3</th><td>(128, 64, 8, 8)</td><td>3×3, 32→64</td><td>ReLU</td></tr>
<tr><th scope="row">Conv4</th><td>(128, 64, 8, 8)</td><td>3×3, 64→64</td><td>ReLU</td></tr>
<tr><th scope="row">Conv5</th><td>(128, 64, 8, 8)</td><td>3×3, 64→64</td><td>ReLU</td></tr>
<tr><th scope="row">Pool3</th><td>(128, 64, 4, 4)</td><td>2×2 pool</td><td>–</td></tr>
<tr><th scope="row">FC</th><td>(128, 10)</td><td>1024 → 10</td><td>Softmax</td></tr>
</tbody>
</table>
</div>
</figure>

**c) Octree:** Octree (e.g., <a class="added" href="https://github.com/OctoMap/octomap">Octomap</a> <a class="ref" href="#ref-25">[25]</a>) is a 3D vision workload that constructs spatial hierarchies from point cloud inputs, commonly used in applications such as 3D reconstruction and scene representation. We followed the implementation by Karras et al. <a class="ref" href="#ref-31">[31]</a>, which consists of seven stages of various computing patterns: The pipeline begins with (1) *Morton Encoding*, which converts 3D coordinates into 32-bit Morton codes, followed by (2) *Sort*, which performs a radix sort on the encoded keys. (3) *Duplicate Removal* eliminates redundant Morton codes to ensure unique spatial entries. Next, (4) *Build Radix Tree* constructs a hierarchical binary tree structure over the sorted keys. (5) *Edge Counting* traverses the tree to count outgoing edges per node. (6) *Prefix Sum* computes child offsets from edge counts, and (7) *Build Octree* allocates and writes the final octree to memory. Some stages, such as *Morton Encoding*, are highly regular and parallelizable using simple `DOALL` loops. Others, like *Sort* and *Prefix Sum*, are parallelizable but nontrivial to implement efficiently on GPUs. Later stages like *Build Radix Tree* and *Edge Counting* involve irregular control flow and are especially difficult to map to GPUs, which lack support for dynamic memory allocation and pointer chasing.

### B. Evaluated Platforms {#sec-iv-b}

<a href="#tab-iii">Table III</a> summarizes key architectural specifications of the evaluated platforms, highlighting the diversity in CPU and GPU across mobile and embedded domains.

<figure id="tab-iii" class="fig-table">
<figcaption><b>Table III.</b> Hardware specifications of tested edge platforms. In our preliminary exploration of mobile AI accelerators, we also evaluate the integrated TPU in the Google Tensor G2 SoC</figcaption>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Device</th><th scope="col">CPU (Cores @ Frequency)</th><th scope="col">GPU</th></tr></thead>
<tbody>
<tr><th scope="row">Google Pixel 7A</th><td>2× Cortex-X1 @ 2.85 GHz<br>2× Cortex-A78 @ 2.35 GHz<br>4× Cortex-A55 @ 1.80 GHz</td><td>Mali-G710 MP7</td></tr>
<tr><th scope="row">OnePlus 11</th><td>1× Cortex-X3 @ 3.2 GHz<br>2× Cortex-A715 @ 2.8 GHz<br>2× Cortex-A710 @ 2.8 GHz<br>3× Cortex-A510 @ 2.0 GHz</td><td>Adreno 740</td></tr>
<tr><th scope="row">Jetson Orin Nano</th><td>6× Cortex-A78AE @ 1.7 GHz</td><td>Ampere GPU</td></tr>
<tr><th scope="row">Jetson Orin Nano (low-power mode)</th><td>4× Cortex-A78AE @ ~0.85 GHz</td><td>Ampere GPU</td></tr>
</tbody>
</table>
</div>
</figure>

**a) Android Platforms:** We evaluate two Android devices, covering a range of CPU/GPU configurations. The code is compiled with the <a class="added" href="https://developer.android.com/ndk">*Android NDK r29.0.13113456*</a>, targeting 64-bit ARM architectures. The Google Pixel runs *Linux 6.1.99*, and the OnePlus device runs *Linux 5.15.149*. For Google’s TPU, we used *NNAPI* from the *Android NDK* by linking with the *-lneuralnetworks* flag.

**b) Jetson Platform:** The Jetson Orin Nano 8GB board runs *Ubuntu 22.04.5 LTS (aarch64)* with a custom NVIDIA kernel *5.15.148-tegra*, CUDA *12.6.68*, and NVIDIA driver version *540.4.0*. The Jetson has a low-power model, where two of the cores are shut off, and the core frequency is reduced to 729 MHz; in this model, power consumption is reduced from 25W to 7W. This platform is representative of robotics and autonomous vehicle workloads.

## V. Results {#sec-v}

We now evaluate *BetterTogether* across the three applications and the four heterogeneous hardware platforms described in <a href="#sec-iv">Sec. IV</a>. We begin by showing the speedup of our heterogeneous scheduling approach over the best-performing homogeneous baselines (<a href="#sec-v-a">Sec. V-A</a>). We then assess the accuracy of our performance model by comparing its predicted latencies against real-world execution, and evaluate how our auto-tuner selects schedules under such contention (<a href="#sec-v-b">Sec. V-B</a>). Finally, we examine how intra-application interference impacts both performance and prediction accuracy (<a href="#sec-v-c">Sec. V-C</a>).

### A. Overall Heterogeneous Performance {#sec-v-a}

<a href="#fig-5">Figure 5</a> shows an overall geometric mean speedup of 2.14× across all workloads and platforms, with the highest observed speedup 7.59× on the Octree application running on the Google Pixel. This substantial gain is partly due to Octree’s unique mix of regular and irregular compute patterns, which makes it well-suited for approachname’s fine-grained heterogeneous pipeline scheduling.

<figure id="fig-5" class="wide">
<a class="fig-img" href="fig5.webp"><img src="fig5.webp" width="1700" height="831" loading="lazy" decoding="async" alt="Grouped bar chart of speedup over the best homogeneous baseline, in the order CIFAR-dense, CIFAR-sparse, Octree. Google Pixel: 1.94, 7.23, 7.59. OnePlus: 1.80, 4.18, 6.26. Jetson: 1.04, 1.14, 1.08. Jetson low power: 1.08, 1.78, 0.74."></a>
<figcaption><b>Fig. 5.</b> Speedup of <i>BetterTogether</i> over the best CPU or GPU baseline for each task and device (see <a href="#tab-iv">Tab. IV</a>).</figcaption>
</figure>

**a) Baselines:** The baselines used are the same implementations as in *BetterTogether*, except that tasks only run on a single type of PU. We performed benchmarks on all stages, using `DOALL` parallelism. For the GPU baseline, we offload the entire workload to the GPU; this is an accelerator-oriented approach. For the CPU baselines, we use only the big cores, as they consistently deliver the best performance across our datasets. Mixing big and little cores led to degraded performance due to load imbalance. We compared our best schedules generated by the best-performing baselines, shown in <a href="#tab-iv">Tab. IV</a>, and presented visually in <a href="#fig-5">Fig. 5</a> for each application on each device. As shown, AlexNet-dense performs poorly on CPUs in mobile devices like those from Google/OnePlus, primarily due to limited CPU parallelism.

<figure id="tab-iv" class="fig-table">
<figcaption><b>Table IV.</b> Raw baseline performance (in milliseconds) for each device on CPU and GPU. Entries are formatted as CPU — GPU, with the faster result in bold. Lower is better.</figcaption>
<div class="table-scroll">
<table>
<thead><tr><th scope="col">Device</th><th scope="col" class="num">AlexNet (Dense)</th><th scope="col" class="num">AlexNet (Sparse)</th><th scope="col" class="num">Octree</th></tr></thead>
<tbody>
<tr><th scope="row">Google</th><td class="num">940.0 — <b>11.4</b></td><td class="num">45.8 — <b>44.9</b></td><td class="num"><b>14.2</b> — 58.7</td></tr>
<tr><th scope="row">OnePlus</th><td class="num">730.0 — <b>12.1</b></td><td class="num">53.2 — <b>27.9</b></td><td class="num"><b>12.7</b> — 47.2</td></tr>
<tr><th scope="row">Jetson</th><td class="num">23.5 — <b>5.5</b></td><td class="num">486.0 — <b>27.2</b></td><td class="num">16.2 — <b>5.4</b></td></tr>
<tr><th scope="row">Jetson (LP)</th><td class="num">58.5 — <b>23.6</b></td><td class="num">1042.0 — <b>101.0</b></td><td class="num">39.7 — <b>7.3</b></td></tr>
</tbody>
</table>
</div>
</figure>

**b) Mobile Platforms:** Among all platforms, *BetterTogether* achieved its highest geometric mean speedup on the Google Pixel: 4.75×, with a peak of 7.59×. The OnePlus showed slightly lower gains, with a geometric mean speedup of 3.61× and a maximum of 6.26×. We attribute this to two factors: First, the baseline performances on the Pixel are relatively low due to its lower CPU frequency compared to OnePlus (shown in <a href="#tab-iii">Tab. III</a>); Second, the Pixel offers full CPU affinity control, allowing all eight cores to be pinned, whereas OnePlus only allows 5 out of 8 cores to be pinned. This enables *BetterTogether* to exploit both compute specialization and parallelism across stages.

**c) Jetson Orin Platforms:** The Jetson platform (regular configuration) showed the most modest improvements, with a geometric mean of 1.09× and a maximum of 1.14×. On the other hand, the Jetson (low-power configuration) exhibited a slightly higher geometric mean of 1.15× and a maximum of 1.78×. However, one instance of the Octree application produced a slight slowdown (1 out of 12 configurations) despite selecting the best schedule produced by *BT-Optimizer*. In low-power mode, the Jetson platform operates with only four CPUs running at approximately half the frequency of the regular configuration, resulting in even less heterogeneity. This contrasts with the other two mobile phones, which provide three to four distinct CPU types at varying performance levels. This was the only instance of negative speedup in our evaluation.

### B. Model vs. Real-World Measurement {#sec-v-b}

To evaluate the accuracy of our scheduling model, we first compared the predicted latencies with the real-world execution measurement of the top 20 filtered schedules, for each application on each device. We then compute the Pearson correlation between predicted and measured latency across all candidate schedules. A correlation near 1.0 indicates strong agreement, while values closer to 0 indicate weak or no correlation. Overall, our three-level optimization with the interference-aware profiling table achieves a high arithmetic mean correlation of 0.92 across all devices and applications, with a maximum of 0.99, in <a href="#fig-7a">Fig. 7a</a>. We present the overall correlation heatmap of the standard approach, which uses the isolated profiling table and optimizes only for predicted latency, in <a href="#fig-7b">Fig. 7b</a>.

<figure id="fig-6">
<div class="subfig" id="fig-6a">
<a class="fig-img" href="fig6a.svg"><img src="fig6a.svg" width="862" height="323" loading="lazy" decoding="async" alt="Line chart of predicted and measured time for schedules 1 to 20. The two lines stay close together throughout."></a>
<p>(a) <b><i>BetterTogether</i></b>: Our three-level optimization method, which incorporates a novel interference-aware profiling table.</p>
</div>
<div class="subfig" id="fig-6b">
<a class="fig-img" href="fig6b.svg"><img src="fig6b.svg" width="862" height="323" loading="lazy" decoding="async" alt="Line chart of predicted and measured time for schedules 1 to 20. Measured time runs above the prediction for schedules 8 to 12 and for the last ones."></a>
<p>(b) <b>Latency-only optimized</b>: A comparison model that selects configurations to minimize predicted latency using the interference-aware profiling table.</p>
</div>
<div class="subfig" id="fig-6c">
<a class="fig-img" href="fig6c.svg"><img src="fig6c.svg" width="862" height="323" loading="lazy" decoding="async" alt="Line chart of predicted and measured time for schedules 1 to 20. Measured time runs well above the prediction for schedules 8 to 12 and for the last ones."></a>
<p>(c) <b>Isolated Table and Latency-only optimized</b>: A comparison model that uses an isolated profiling table, and minimizes latency. This strategy is commonly used in prior work.</p>
</div>
<figcaption><b>Fig. 6.</b> Comparison of predicted and measured execution times for the top 20 schedules across different schedules on AlexNet (sparse) on Google Pixel. (a) demonstrates that <i>BetterTogether</i> produces predictions that closely match measured execution time. Prior approaches (b) and (c) show discrepancies between predictions and actual performance.</figcaption>
</figure>

Among the workloads, AlexNet-dense yields the highest correlation (geomean of 0.97), likely due to its regular, predictable execution pattern. In contrast, Octree exhibits the lowest correlation (0.87), reflecting its irregular behavior. While lower, this still reflects a strong positive correlation. Across platforms, the OnePlus device achieves the highest average correlation (0.97), while Jetson (in its normal-power configuration) shows the lowest (0.88).

<figure id="fig-7">
<div class="subfig" id="fig-7a">
<a class="fig-img" href="fig7a.svg"><img src="fig7a.svg" width="769" height="178" loading="lazy" decoding="async" alt="Heatmap of correlation, in the order OnePlus, Google, Jetson, Jetson low power, average. CIFAR-dense: 0.9968, 0.9990, 0.9491, 0.9548, 0.9749. CIFAR-sparse: 0.9684, 0.9441, 0.8668, 0.8926, 0.9180. Tree: 0.9418, 0.8450, 0.8283, 0.8886, 0.8759. Average: 0.9690, 0.9294, 0.8814, 0.9120, 0.9229."></a>
<p>(a) <i>BetterTogether</i></p>
</div>
<div class="subfig" id="fig-7b">
<a class="fig-img" href="fig7b.svg"><img src="fig7b.svg" width="769" height="178" loading="lazy" decoding="async" alt="Heatmap of correlation, in the order OnePlus, Google, Jetson, Jetson low power, average. CIFAR-dense: 0.9740, 0.9497, 0.9481, 0.9472, 0.9547. CIFAR-sparse: 0.9678, 0.8887, 0.7005, 0.7325, 0.8224. Tree: 0.9816, 0.8220, 0.6532, 0.6839, 0.7852. Average: 0.9745, 0.8868, 0.7673, 0.7879, 0.8541."></a>
<p>(b) Using isolated performance profiles and optimizing only for latency.</p>
</div>
<figcaption><b>Fig. 7.</b> Correlation (0.0–1.0) between predicted and actual times across all applications and platforms. Higher is better.</figcaption>
</figure>

**a) Autotuning Solutions:** In <a href="#sec-iii-d0b">Sec. III-D0b</a>, we detailed how optimal schedules are selected from candidates generated by *BT-Optimizer*. E.g., <a href="#tab-v">Tab. V</a> presents the measured and predicted execution times for the top 10 of these candidates on the AlexNet-Sparse workload running on a Google Pixel device. Index 1 (grey column) corresponds to the schedule with the lowest predicted latency, selected as the default output by *BT-Optimizer*. Its measured execution time is 5.34 ms. However, index 4 (blue column) achieves the best-observed latency of 3.96 ms, which yields a 1.35× speedup over the default predicted-best. This result suggests that users of *BetterTogether* could obtain an additional 35% speedup on top of the existing 1.56× improvement over the best homogeneous baseline by applying the third optimization level described in <a href="#sec-iii-d">Sec. III-D</a>, which evaluates a small set of top candidates via runtime benchmarking. In our experiments, with 20 candidate schedules (<math display="inline" xmlns="http://www.w3.org/1998/Math/MathML"><mrow><mi>𝒦</mi><mo>=</mo><mn>20</mn></mrow></math>), the entire autotuning phase takes approximately ≈ 200 seconds to complete per device per application.

<figure id="tab-v" class="fig-table">
<figcaption><b>Table V.</b> Measured and predicted latency (ms) for the top 10 schedules on Google Pixel, running AlexNet (sparse). Speedup is measured against schedule number 1.</figcaption>
<div class="table-scroll">
<table>
<thead><tr><td></td><th scope="col" class="num mark-default">1</th><th scope="col" class="num">2</th><th scope="col" class="num">3</th><th scope="col" class="num mark-best">4</th><th scope="col" class="num">5</th><th scope="col" class="num">6</th><th scope="col" class="num">7</th><th scope="col" class="num">8</th><th scope="col" class="num">9</th><th scope="col" class="num">10</th></tr></thead>
<tbody>
<tr><th scope="row">Measured</th><td class="num mark-default">5.34</td><td class="num">5.38</td><td class="num">4.23</td><td class="num mark-best">3.96</td><td class="num">7.67</td><td class="num">5.35</td><td class="num">6.99</td><td class="num">5.48</td><td class="num">5.86</td><td class="num">7.37</td></tr>
<tr><th scope="row">Predicted</th><td class="num mark-default">5.65</td><td class="num">5.86</td><td class="num">5.86</td><td class="num mark-best">5.86</td><td class="num">7.95</td><td class="num">7.95</td><td class="num">7.95</td><td class="num">7.95</td><td class="num">7.95</td><td class="num">7.95</td></tr>
<tr><th scope="row">Speedup</th><td class="num mark-default">1.00</td><td class="num">0.99</td><td class="num">1.26</td><td class="num mark-best">1.35</td><td class="num">0.70</td><td class="num">1.00</td><td class="num">0.76</td><td class="num">0.97</td><td class="num">0.91</td><td class="num">0.72</td></tr>
</tbody>
</table>
</div>
</figure>

### C. Impact of Interference {#sec-v-c}

To explore why previous approaches fail to produce accurate performance models (as demonstrated in <a href="#fig-6b">Fig. 6b</a> and <a href="#fig-6c">Fig. 6c</a>), we now explore the impact of interference on each PU across our devices. To do this, we ran our profiling in both an isolated environment and an interference-heavy environment, following the steps in <a href="#sec-iii-c">Sec. III-C</a>. <a href="#fig-8">Figure 8</a> shows the average ratio of interference vs isolated profiling across all three applications for each device.

<figure id="fig-8" class="wide">
<a class="fig-img" href="fig8.svg"><img src="fig8.svg" width="901" height="329" loading="lazy" decoding="async" alt="Heatmaps of the interference-heavy to isolated time ratio. Google Pixel: X1 1.387, A78 1.202, A55 1.397, GPU 0.863. OnePlus: X3 1.384, A715 1.006, A510 0.582, GPU 0.639. Jetson: A78AE 1.428, GPU 1.119. Jetson low-power: A78AE 1.299, GPU 1.174."></a>
<figcaption><b>Fig. 8.</b> Average ratio of interference-heavy to isolated execution times for all applications on each device. Red indicates slowdown under contention; green indicates speedup; yellow indicates negligible impact.</figcaption>
</figure>

**a) On CPUs:** CPUs show diverse behavior under interference, with slowdown ratios varying across core types and devices, generally above 1.0. On the Pixel, all CPU clusters are affected: little cores experience a 1.39× slowdown, medium cores 1.20×, and big cores 1.40×. Jetson follows a similar trend, with its little cores slowing down by 1.43× and 1.29× in low-power mode. However, the OnePlus device shows unusual behavior. While its big cores show the expected slowdown (1.38×) and medium cores remain unaffected (1.00×), the little cores surprisingly experience a significant speedup (0.63×). We found no official documentation explaining this effect. However, runtime monitoring showed that the system increases the frequency of the A510 cores during interference. This suggests OnePlus may enter a high-performance mode in response to system load, improving the performance of the little cores.

**b) On GPUs:** On Pixel and OnePlus (implemented in Vulkan), GPUs often speed up significantly under load, e.g., 0.86× and 0.639×, respectively. In contrast, the Jetson device (implemented in CUDA) shows moderate slowdowns of 1.19× and 1.74× but remains relatively stable compared to the mobile platforms. This behavior is likely caused by dynamic system management at the OS level: clock boosting, thermal limits, etc. We found no official documentation explaining this effect. Notably, mobile phones run unrooted Android systems, where low-level GPU behavior is influenced by vendor-specific firmware and closed-source drivers. We consulted with engineers from a major mobile vendor, whose insights were consistent with our observations.

**c) Summary:** The same benchmark exhibits diverse performance patterns across platforms, operating systems, and GPU backends. This underscores the need for *BT-Profiler* to accurately model and predict system behavior under representative intra-application interference.

### D. AI Accelerators {#sec-v-d}

<figure id="list-3" class="fig-code">

```c
model = Model.create();
input, ..., output = model.addOperands();

model.setOperandValue(filter, filterData);
model.setOperandValue(bias, biasData);
model.setOperandValue(pad, PADDING_SAME,
              stride, 1, act, FUSED_NONE);

model.addOperation(CONV_2D, [input, filter,
 bias, pad, stride, stride, act], [output]);
model.identifyIO([input], [output]);
model.finish();

comp = Compilation.create(model).finish();
Execution.create(comp)
          .setInput(inputData)
          .setOutput(outputData).compute();
```

<figcaption>

<b>Listing 3.</b>
NNAPI Conv2D kernel (Pseudocode)

</figcaption>
</figure>

Although this work primarily targets CPUs and integrated GPUs, the modular design of *BetterTogether* makes it straightforward to extend the framework to additional PUs. To illustrate this extensibility, we conducted a preliminary exploration with Google’s EdgeTPU (see <a href="#sec-ii-a0d">Sec. II-A0d</a>). The goal of this experiment is not to provide a fully optimized TPU implementation, but rather to demonstrate the feasibility of incorporating more PUs (e.g., accelerators). By doing so, we highlight how *BetterTogether* can accommodate the growing diversity of heterogeneous SoCs, where AI accelerators are now increasingly deployed alongside CPUs and GPUs.

We implemented the AlexNet-dense kernels using the *Android Neural Networks API* (NNAPI) <a class="ref" href="#ref-47">[47]</a>. The model is constructed by declaring quantized tensor operands for inputs, filters, biases, and outputs, adding CONV_2D, MAXPOOL operations with parameters (e.g., padding, stride, and activation), and then binding input/output buffers at runtime, as shown in <a href="#list-3">List. 3</a>. After compilation, the execution runs directly on the device’s supported accelerator, i.e., on <span class="smallcaps">Device 0: google-edgetpu</span>. Although the OnePlus device integrates an AI accelerator (Qualcomm Hexagon Tensor Accelerator), it was not exposed through NNAPI and thus could not be utilized in our implementation.

When profiled in isolation, the TPU kernels ran in 9.85 ms, but under full GPU contention (*BT-Profiler*) the latency improved to 8.64 ms, corresponding to a 12.3% speedup. We ran the experiments across multiple runs and system states, and this trend remains the same. This indicates that even dedicated AI accelerators are subject to interference effects. Using these measurements, we re-ran the scheduler with CPUs, the GPU, and the additional TPU included. The resulting optimal schedule achieved an end-to-end latency of 6.90 ms, representing a 1.25× improvement over the configuration without the TPU. In this schedule, the TPU was assigned to execute Stage 1 (6.86 ms), while the GPU processed all subsequent stages.

Note that these results are preliminary, as TPU support is not yet fully integrated into *BetterTogether*. These results demonstrate the flexibility of *BetterTogether*, and they highlight the potential benefits of integrating additional PUs. We leave a more robust implementation and comprehensive evaluation across a variety of AI accelerators for future work.

## VI. Related Work {#sec-vi}

**a) Utilizing Heterogeneous PUs:** <a class="added" href="/publications/redwood/">Redwood</a> <a class="ref" href="#ref-50">[50]</a> introduces heterogeneous decomposition strategies for tree traversal workloads across CPU, GPU, and FPGA on UMA systems. However, it targets a narrow workload class compared to *BetterTogether*, which supports a wider range of applications. <a class="added" href="https://github.com/starpu-runtime/starpu">StarPU</a> <a class="ref" href="#ref-6">[6]</a> provides dynamic scheduling for task graphs on heterogeneous architectures using cost models. MOSCOA <a class="ref" href="#ref-4">[4]</a> employs a metaheuristic-based static scheduling approach. However, these frameworks do not specifically address edge devices with big.LITTLE architectures.

**b) Pipeline Parallel Execution:** Benoit et al. <a class="ref" href="#ref-12">[12]</a> offer a comprehensive survey of pipeline scheduling methods. Agrawal et al. <a class="ref" href="#ref-3">[3]</a> investigate scheduling for linear pipelined workflows on parallel machines, showing that latency minimization is easy. However, most techniques assume a known optimal mapping of pipeline stages to PUs in advance. Cordes et al. <a class="ref" href="#ref-14">[14]</a> map tasks across homogeneous CPU cores without considering accelerators like GPUs. Emeretlis et al. <a class="ref" href="#ref-17">[17]</a> address heterogeneous CPU clusters using *Integer Linear Programming* (ILP). Hu et al. <a class="ref" href="#ref-26">[26]</a> statically schedule DNN inference across GPUs and CPUs. While these approaches differ in their platforms and scheduling formulations, they all rely on static cost models that fail to capture interference effects. As a result, predicted performance often diverges from actual execution, limiting its applicability in dynamic, resource-constrained environments like mobile SoCs.

**c) Interference-aware Benchmarking:** Interference effects are common in data center environments <a class="ref" href="#ref-36">[36]</a>: Makroo et al. <a class="ref" href="#ref-38">[38]</a> uses active resource monitoring to address noisy neighbors in cloud infrastructure; Hochenbaum et al. <a class="ref" href="#ref-24">[24]</a> uses a statistical learning method to detect anomalies in clouds.

For edge systems: Bechtel et al. <a class="ref" href="#ref-10">[10]</a> demonstrate that resource contention on Jetson Orin increases latency and reduces accuracy. Afonso et al. <a class="ref" href="#ref-1">[1]</a> identify a range of systematic error sources on hardware factors on mobile platforms, including DVFS, thermal throttling, and power management on mobile platforms, proposing mitigation strategies primarily for external and OS-level noise. Aviv et al. <a class="ref" href="#ref-7">[7]</a> highlight performance variability factors such as GPU driver overhead and context switching, proposing kernel fusion and workload shaping to improve isolated benchmark reliability. Barve et al. <a class="ref" href="#ref-9">[9]</a> recognized that in heterogeneous computing environments, application performance can degrade due to interference from shared, non-partitionable resources and unpredictable co-located workloads. Iorga et al. <a class="ref" href="#ref-27">[27]</a> specifically investigated interference on mobile and embedded ARM platforms, identified shared resources such as last-level caches and memory buses as primary sources of contention. However, existing work does not address intra-application interference directly on mobile SoCs, a key focus of our work.

## VII. Discussion and Future Works {#sec-vii}

### A. Static vs. Dynamic Pipeline Scheduling {#sec-vii-a}

Prior work on heterogeneous scheduling algorithms generally falls into two categories: *static* and *dynamic*. Static scheduling determines the optimal stage-PU mapping at compile time or prior to execution (via *BT-Profiler* and *BT-Optimizer*). In contrast, dynamic scheduling can adapt task assignments at runtime <a class="ref" href="#ref-33">[33]</a>, <a class="ref" href="#ref-45">[45]</a>, e.g., via work-stealing <a class="ref" href="#ref-2">[2]</a>, <a class="ref" href="#ref-23">[23]</a> or live profiling. Static pipelines are less flexible than dynamic pipelines in that they cannot adapt to unexpected runtime changes after deployment, due to situations like power throttling or environmental changes <a class="ref" href="#ref-14">[14]</a>, <a class="ref" href="#ref-17">[17]</a>. However, dynamic pipelines also have drawbacks: e.g., <a class="ref" href="#ref-44">[44]</a> shows that the added complexity in dynamic scheduling approaches can introduce up to 13% runtime overhead. Also, dynamic approaches may suffer from local minima, as the work-stealing approach can assign tasks to available PUs regardless of suitability <a class="ref" href="#ref-42">[42]</a>.

Future works can explore more efficient dynamic scheduling: For example, utilizing information from our profiling tables to avoid poor work distribution choices and falling back to efficient static schedules if a stable environment is detected.

### B. Generalization to Broader Applications {#sec-vii-b}

In *BetterTogether*, the input workload relies on (1) streaming input that can be pipelined, and (2) can be decomposed into distinct stages. This is a natural fit for computer vision tasks, which motivated our evaluation. We showed three representative classes for edge computing in this paper (sparse, dense, and hybrid). However, any application that has this characteristic could potentially benefit from *BetterTogether*. Given the modular design of *BetterTogether*, it is straightforward to add new kernels as long as C/C++ bindings are available. We assume users provide optimized device-specific kernels or leverage existing libraries and ML frameworks (e.g., TFLite, cuBLAS, CUB) for common operations.

Future work could apply *BetterTogether* beyond vision to other edge workloads, such as ML-based audio processing <a class="ref" href="#ref-40">[40]</a>, autonomous systems <a class="ref" href="#ref-11">[11]</a>, drone navigation <a class="ref" href="#ref-16">[16]</a>, <a class="ref" href="#ref-37">[37]</a>, and related domains.

### C. Integrated vs. Discrete Accelerators {#sec-vii-c}

This work primarily focuses on mobile SoCs with UMA architectures, where the CPU and integrated accelerators share the same physical memories. Thus, communication between PUs is more efficient than communication in traditional discrete accelerator systems, i.e., communication does not require expensive data transfers across PCIe (as shown in <a class="ref" href="#ref-19">[19]</a>, <a class="ref" href="#ref-39">[39]</a>, <a class="ref" href="#ref-51">[51]</a>). However, the scheduling algorithm in *BetterTogether* can translate to discrete accelerators or even multiple GPUs. Future works can explore extending *BetterTogether* to discrete accelerators like GPU or multi-GPU architecture, by profiling and modeling the memory transfer cost *BT-Profiler* and integrating that additional data transfer cost in the solver, to extend *BetterTogether* to a wider range of HW architectures beyond mobile SoCs.

## VIII. Conclusion {#sec-viii}

In this work, we proposed *BetterTogether*, a framework for generating highly efficient static pipeline schedules on heterogeneous edge SoCs. We proposed a novel performance modeling approach that takes into account intra-application interference and can accurately predict the execution time of pipeline schedules. Our evaluation demonstrates that *BetterTogether* is effective across diverse edge devices and application workloads, achieving up to 7.59× speedup over homogeneous baselines, with a geometric mean improvement of 2.14×, and a high prediction accuracy with an average correlation of 92.3%.

<p class="paper-terms">This material is based upon work supported by the National Science Foundation under Award No. 2239400. Any opinions, findings, and conclusions or recommendations expressed in this material are those of the author(s) and do not necessarily reflect the views of the funding agencies.</p>

## References

<ol class="references">
<li id="ref-1">S. Afonso and F. Almeida, “Rancid: Reliable benchmarking on Android platforms,” IEEE Access, 2020. <a class="added" href="https://doi.org/10.1109/access.2020.3014533">DOI</a></li>
<li id="ref-2">M. Agostini, F. O’Brien, and T. Abdelrahman, “Balancing graph processing workloads using work stealing on heterogeneous CPU-FPGA systems,” in Proceedings of the 49th International Conference on Parallel Processing, 2020. <a class="added" href="https://doi.org/10.1145/3404397.3404433">DOI</a></li>
<li id="ref-3">K. Agrawal, A. Benoit, L. Magnan, and Y. Robert, “Scheduling algorithms for linear workflow optimization,” in IEEE International Symposium on Parallel &amp; Distributed Processing (IPDPS), 2010. <a class="added" href="https://doi.org/10.1109/ipdps.2010.5470346">DOI</a></li>
<li id="ref-4">M. Akbari and H. Rashidi, “A multi-objectives scheduling algorithm based on cuckoo optimization for task allocation problem at compile time in heterogeneous systems,” Expert Systems with Applications, 2016. <a class="added" href="https://doi.org/10.1016/j.eswa.2016.05.014">DOI</a></li>
<li id="ref-5">J. A. Ambrose, Y. Yachide, K. Batra, J. Peddersen, and S. Parameswaran, “Sequential c-code to distributed pipelined heterogeneous MPSoC synthesis for streaming applications,” in IEEE International Conference on Computer Design (ICCD), 2015. <a class="added" href="https://doi.org/10.1109/iccd.2015.7357106">DOI</a></li>
<li id="ref-6">C. Augonnet, S. Thibault, R. Namyst, and P.-A. Wacrenier, “StarPU: a unified platform for task scheduling on heterogeneous multicore architectures,” in Euro-Par Parallel Processing, 2009. <a class="added" href="https://doi.org/10.1007/978-3-642-03869-3_80">DOI</a></li>
<li id="ref-7">R. Aviv and G. Wang, “OpenCL-based mobile GPGPU benchmarking: Methods and challenges,” in Proceedings of the 4th International Workshop on OpenCL, 2016. <a class="added" href="https://doi.org/10.1145/2909437.2909441">DOI</a></li>
<li id="ref-8">E. Ayguade, R. M. Badia, D. Cabrera, A. Duran, M. Gonzalez, F. Igual, D. Jimenez, J. Labarta, X. Martorell, R. Mayo et al., “A proposal to extend the OpenMP tasking model for heterogeneous architectures,” in International Workshop on OpenMP, 2009. <a class="added" href="https://doi.org/10.1007/978-3-642-02303-3_13">DOI</a></li>
<li id="ref-9">Y. D. Barve, S. Shekhar, A. Chhokra, S. Khare, A. Bhattacharjee, Z. Kang, H. Sun, and A. Gokhale, “FECBench: A holistic interference-aware approach for application performance modeling,” in IEEE International Conference on Cloud Engineering (IC2E), 2019. <a class="added" href="https://doi.org/10.1109/ic2e.2019.00035">DOI</a></li>
<li id="ref-10">M. Bechtel and H. Yun, “Analysis and mitigation of shared resource contention on heterogeneous multicore: An industrial case study,” IEEE Transactions on Computers, 2024. <a class="added" href="https://doi.org/10.1109/tc.2024.3386059">DOI</a></li>
<li id="ref-11">A. J. Ben Ali, M. Kouroshli, S. Semenova, Z. S. Hashemifar, S. Y. Ko, and K. Dantu, “Edge-SLAM: Edge-assisted visual simultaneous localization and mapping,” ACM Transactions on Embedded Computing Systems, 2022. <a class="added" href="https://doi.org/10.1145/3561972">DOI</a></li>
<li id="ref-12">A. Benoit, Ü. V. Çatalyürek, Y. Robert, and E. Saule, “A survey of pipelined workflow scheduling: Models and algorithms,” ACM Computing Surveys (CSUR), 2013. <a class="added" href="https://doi.org/10.1145/2501654.2501664">DOI</a></li>
<li id="ref-13">K. Cao, Y. Liu, G. Meng, and Q. Sun, “An overview on edge computing research,” IEEE Access, 2020. <a class="added" href="https://doi.org/10.1109/access.2020.2991734">DOI</a></li>
<li id="ref-14">D. Cordes, M. Engel, O. Neugebauer, and P. Marwedel, “Automatic extraction of pipeline parallelism for embedded heterogeneous multicore platforms,” in International Conference on Compilers, Architecture and Synthesis for Embedded Systems (CASES), 2013. <a class="added" href="https://doi.org/10.1109/cases.2013.6662508">DOI</a></li>
<li id="ref-15">L. De Moura and N. Bjørner, “Z3: An efficient SMT solver,” in International conference on Tools and Algorithms for the Construction and Analysis of Systems, 2008. <a class="added" href="https://doi.org/10.1007/978-3-540-78800-3_24">DOI</a></li>
<li id="ref-16">C. Deng, X. Fang, and X. Wang, “UAV-enabled mobile-edge computing for AI applications: Joint model decision, resource allocation, and trajectory optimization,” IEEE Internet of Things Journal, 2022. <a class="added" href="https://doi.org/10.1109/jiot.2022.3151619">DOI</a></li>
<li id="ref-17">A. Emeretlis, G. Theodoridis, P. Alefragis, and N. Voros, “Static mapping of applications on heterogeneous multi-core platforms combining logic-based benders decomposition with integer linear programming,” ACM Transactions on Design Automation of Electronic Systems (TODAES), 2017. <a class="added" href="https://doi.org/10.1145/3133219">DOI</a></li>
<li id="ref-18">A. E. Eshratifar and M. Pedram, “Energy and performance efficient computation offloading for deep neural networks in a mobile cloud computing environment,” in Proceedings of the 2018 Great Lakes Symposium on VLSI, 2018. <a class="added" href="https://doi.org/10.1145/3194554.3194565">DOI</a></li>
<li id="ref-19">D. Giri, P. Mantovani, and L. P. Carloni, “Accelerators and coherence: An SoC perspective,” IEEE Micro, 2018. <a class="added" href="https://doi.org/10.1109/mm.2018.2877288">DOI</a></li>
<li id="ref-20">Google, “Google Benchmark,” 2025, online; accessed 2025-06-16. <a class="added" href="https://github.com/google/benchmark">GitHub</a></li>
<li id="ref-21">Grand View Research, “Edge Computing Market Size, Share &amp; Trends Analysis Report, 2024,” 2024, online; accessed 2025-04-24. <a class="added" href="https://www.grandviewresearch.com/industry-analysis/edge-computing-market">Web</a></li>
<li id="ref-22">Y. Guo, Y. Xu, and X. Chen, “Freeze it if you can: Challenges and future directions in benchmarking smartphone performance,” in Proceedings of the 18th International Workshop on Mobile Computing Systems and Applications, 2017. <a class="added" href="https://doi.org/10.1145/3032970.3032979">DOI</a></li>
<li id="ref-23">S. Heldens, A. L. Varbanescu, and A. Iosup, “Dynamic load balancing for high-performance graph processing on hybrid cpu-gpu platforms,” in 6th Workshop on Irregular Applications: Architecture and Algorithms (IA3), 2016. <a class="added" href="https://doi.org/10.1109/ia3.2016.016">DOI</a></li>
<li id="ref-24">J. Hochenbaum, O. S. Vallis, and A. Kejariwal, “Automatic anomaly detection in the cloud via statistical learning,” arXiv preprint arXiv:1704.07706, 2017. <a class="added" href="https://arxiv.org/abs/1704.07706">arXiv</a></li>
<li id="ref-25">A. Hornung, K. M. Wurm, M. Bennewitz, C. Stachniss, and W. Burgard, “OctoMap: An efficient probabilistic 3d mapping framework based on octrees,” Autonomous Robots, 2013. <a class="added" href="https://doi.org/10.1007/s10514-012-9321-0">DOI</a></li>
<li id="ref-26">Y. Hu, C. Imes, X. Zhao, S. Kundu, P. A. Beerel, S. P. Crago, and J. P. N. Walters, “Pipeline parallelism for inference on heterogeneous edge computing,” arXiv preprint arXiv:2110.14895, 2021. <a class="added" href="https://arxiv.org/abs/2110.14895">arXiv</a></li>
<li id="ref-27">D. Iorga, T. Sorensen, J. Wickerson, and A. F. Donaldson, “Slow and steady: Measuring and tuning multicore interference,” in IEEE Real-Time and Embedded Technology and Applications Symposium (RTAS), 2020. <a class="added" href="https://doi.org/10.1109/rtas48715.2020.000-6">DOI</a></li>
<li id="ref-28">V. Joseph, G. L. Gopalakrishnan, S. Muralidharan, M. Garland, and A. Garg, “A programmable approach to neural network compression,” IEEE Micro, 2020. <a class="added" href="https://doi.org/10.1109/mm.2020.3012391">DOI</a></li>
<li id="ref-29">N. P. Jouppi, C. Young, N. Patil, D. Patterson, G. Agrawal, R. Bajwa, S. Bates, S. Bhatia, N. Boden, A. Borchers et al., “In-datacenter performance analysis of a tensor processing unit,” in Proceedings of the 44th annual international symposium on computer architecture, 2017. <a class="added" href="https://doi.org/10.1145/3079856.3080246">DOI</a></li>
<li id="ref-30">Y. Kang, J. Hauswald, C. Gao, A. Rovinski, T. Mudge, J. Mars, and L. Tang, “Neurosurgeon: Collaborative intelligence between the cloud and mobile edge,” ACM SIGARCH Computer Architecture News, 2017. <a class="added" href="https://doi.org/10.1145/3093337.3037698">DOI</a></li>
<li id="ref-31">T. Karras, “Maximizing parallelism in the construction of BVHs, octrees, and k-d trees,” in Proceedings of the Fourth ACM SIGGRAPH/Eurographics Conference on High-Performance Graphics, 2012. <a class="added" href="https://doi.org/10.2312/EGGH/HPG12/033-037">DOI</a></li>
<li id="ref-32">L. S. N. Karumbunathan, “Nvidia Jetson AGX Orin Series,” 2022, technical Brief. <a class="added" href="https://nvidia.com/content/dam/en-zz/Solutions/gtcf21/jetson-orin/nvidia-jetson-agx-orin-technical-brief.pdf">PDF</a></li>
<li id="ref-33">J. Y. Kim and C. Batten, “Accelerating irregular algorithms on GPGPUs using fine-grain hardware worklists,” in 47th Annual IEEE/ACM International Symposium on Microarchitecture, 2014. <a class="added" href="https://doi.org/10.1109/micro.2014.24">DOI</a></li>
<li id="ref-34">A. Krizhevsky, G. Hinton et al., “Learning multiple layers of features from tiny images,” 2009. <a class="added" href="https://www.cs.toronto.edu/~kriz/learning-features-2009-TR.pdf">PDF</a></li>
<li id="ref-35">A. Krizhevsky, I. Sutskever, and G. E. Hinton, “ImageNet classification with deep convolutional neural networks,” Advances in Neural Information Processing Systems, 2012. <a class="added" href="https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html">NeurIPS</a></li>
<li id="ref-36">T. Lorido-Botran, S. Huerta, L. Tomás, J. Tordsson, and B. Sanz, “An unsupervised approach to online noisy-neighbor detection in cloud data centers,” Expert Systems with Applications, 2017. <a class="added" href="https://doi.org/10.1016/j.eswa.2017.07.038">DOI</a></li>
<li id="ref-37">Y. Lu, Z. Xue, G.-S. Xia, and L. Zhang, “A survey on vision-based UAV navigation,” Geo-spatial information science, 2018. <a class="added" href="https://doi.org/10.1080/10095020.2017.1420509">DOI</a></li>
<li id="ref-38">A. Makroo and D. Dahiya, “A systematic approach to deal with noisy neighbour in cloud infrastructure,” Indian journal of science and technology, 2016. <a class="added" href="https://doi.org/10.17485/ijst/2016/v9i19/89211">DOI</a></li>
<li id="ref-39">P. Mantovani, E. G. Cota, C. Pilato, G. Di Guglielmo, and L. P. Carloni, “Handling large data sets for high-performance embedded applications in heterogeneous systems-on-chip,” in Proceedings of the International Conference on Compilers, Architectures and Synthesis for Embedded Systems, 2016. <a class="added" href="https://doi.org/10.1145/2968455.2968509">DOI</a></li>
<li id="ref-40">A. Mehrish, N. Majumder, R. Bharadwaj, R. Mihalcea, and S. Poria, “A review of deep learning techniques for speech processing,” Information Fusion, 2023. <a class="added" href="https://doi.org/10.1016/j.inffus.2023.101869">DOI</a></li>
<li id="ref-41">S. Mittal and J. S. Vetter, “CPU-GPU heterogeneous computing techniques: A survey,” ACM Computing Surveys (CSUR), 2015. <a class="added" href="https://doi.org/10.1145/2788396">DOI</a></li>
<li id="ref-42">A. Navarro, R. Asenjo, S. Tabik, and C. Caşcaval, “Load balancing using work-stealing for pipeline parallelism in emerging applications,” in Proceedings of the 23rd international conference on Supercomputing, 2009. <a class="added" href="https://doi.org/10.1145/1542275.1542358">DOI</a></li>
<li id="ref-43">NVIDIA Corporation, CUDA C++ Programming Guide, release 12.6 ed., <a href="https://docs.nvidia.com/cuda/cuda-c-programming-guide/">https://docs.nvidia.com/cuda/cuda-c-programming-guide/</a>, 2025, accessed: 2025-09-03.</li>
<li id="ref-44">D. Sanchez, D. Lo, R. M. Yoo, J. Sugerman, and C. Kozyrakis, “Dynamic fine-grain scheduling of pipeline parallelism,” in 2011 IEEE International Conference on Parallel Architectures and Compilation Techniques, 2011. <a class="added" href="https://doi.org/10.1109/pact.2011.9">DOI</a></li>
<li id="ref-45">F. Song, A. YarKhan, and J. Dongarra, “Dynamic task scheduling for linear algebra algorithms on distributed-memory multicore systems,” in Proceedings of the conference on high performance computing networking, storage and analysis, 2009. <a class="added" href="https://doi.org/10.1145/1654059.1654079">DOI</a></li>
<li id="ref-46">V. Sze, Y.-H. Chen, T.-J. Yang, and J. S. Emer, “Efficient processing of deep neural networks: A tutorial and survey,” Proceedings of the IEEE, 2017. <a class="added" href="https://doi.org/10.1109/jproc.2017.2761740">DOI</a></li>
<li id="ref-47">The Android Developers, “Android neural networks API (NNAPI),” <a href="https://developer.android.com/ndk/guides/neuralnetworks">https://developer.android.com/ndk/guides/neuralnetworks</a>.</li>
<li id="ref-48">The Khronos Group, “Vulkan specification - pipelines,” <a href="https://docs.vulkan.org/spec/latest/chapters/pipelines.html">https://docs.vulkan.org/spec/latest/chapters/pipelines.html</a>, 2024, accessed: 2025-04-24.</li>
<li id="ref-49">——, “Vulkan API specification,” <a href="https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html">https://registry.khronos.org/vulkan/specs/1.3-extensions/html/vkspec.html</a>, 2025, accessed: 2025-09-03.</li>
<li id="ref-50">Y. Xu, A. Li, and T. Sorensen, “Redwood: Flexible and portable heterogeneous tree traversal workloads,” in IEEE International Symposium on Performance Analysis of Systems and Software (ISPASS), 2023. <a class="added" href="https://doi.org/10.1109/ispass57527.2023.00028">DOI</a></li>
<li id="ref-51">J. Zuckerman, D. Giri, J. Kwon, P. Mantovani, and L. P. Carloni, “Cohmeleon: Learning-based orchestration of accelerator coherence in heterogeneous SoCs,” in MICRO-54: 54th Annual IEEE/ACM International Symposium on Microarchitecture, 2021. <a class="added" href="https://doi.org/10.1145/3466752.3480065">DOI</a></li>
</ol>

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
