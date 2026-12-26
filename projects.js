// One entry per project. To add a project, add an object here.
// The card links to github.com/RodeanAzari/<repo>, or to `link` if given.
// image: path to a thumbnail in images/ (omit for a text placeholder).
// live: true shows the LIVE badge without a separate `website` link.
// fit: "contain" for wide charts/terminals that shouldn't be cropped.
const PROJECTS = [
  {
    name: "RISCV-SOC with Fault Tolerance and ML Accelerator",
    repo: "riscv-rv32i-tmr-core",
    image: "images/riscv-doom-gameplay.webp",
    description: "RISC-V SoC built from scratch in SystemVerilog that plays Doom and runs a tiny LLM on the Arty A7: a formally verified, UVM-checked RV32IM core with a TMR fault-tolerant variant, an INT8 systolic-array accelerator, DMA/AXI, DDR3 with a data cache, and a Sky130 GDSII layout.",
  },
  {
    name: "Meteor-M LRPT Receiver",
    repo: "ccsds-meteor-lrpt-receiver",
    image: "images/ccsds-meteor-lrpt-receiver.webp",
    description: "Weather-satellite image receiver: a Meteor-M N2-4 LRPT (72k OQPSK) demodulator in SystemVerilog on the Arty A7-100T, with a Python golden model and C++ ground station.",
  },
  {
    name: "FPGA ITCH Order Book",
    repo: "fpga-itch-orderbook",
    image: "images/fpga-itch-orderbook.webp",
    description: "Low-latency Ethernet-to-order-book pipeline that parses NASDAQ ITCH 5.0 market data in SystemVerilog on the Arty A7.",
  },
  {
    name: "Northstake",
    link: "https://northstake.ca",
    image: "images/northstake-home.webp",
    live: true,
    description: "For Ontario contractors: uses AI to read the tender and flag the risks before you bid, keeps your company record ready for every prequalification form, and tracks every Construction Act date.",
  },
  {
    name: "AlgoVerify",
    repo: "AlgoVerify",
    image: "images/algoverify-trial.webp",
    inProgress: true,
    description: "Validation engine for algorithmic trading strategies on equity index, crypto and FX futures. Ten ordered gates cover data and look-ahead audits, hand-worked fidelity checks, a baseline of 10,000 random-entry strategies, cost stress, parameter robustness, walk-forward and overfitting tests, trial-adjusted significance, market regimes, Monte Carlo risk and a locked holdout. Around them: an append-only trial ledger, a parameter optimiser, a results viewer and paper trading.",
  },
  {
    name: "Second Derivative",
    repo: "second-derivative",
    image: "images/second-derivative-dashboard.webp",
    inProgress: true,
    description: "Point-in-time market risk research platform built on 166 datasets and about 170 indicators. It covers correction, bear market, recession, bottoming and rebound scores, risk in 15 sectors, market regimes, historical analogs of past declines, portfolio drawdown simulation with margin loans and forced liquidation, and S&P 500 volatility forecasting, all tested against history.",
  },
  {
    name: "DMA Engine",
    repo: "DMA-Engine",
    image: "images/DMA-Engine.webp",
    description: "Linux kernel driver and QEMU PCIe device model for a descriptor-ring DMA engine, with a userspace test and latency benchmark suite.",
  },
  {
    name: "MARS Ground Station",
    repo: "MARS-Ground-Station",
    image: "images/mars-ground-station-descent.webp",
    inProgress: true,
    description: "Terminal ground station in Rust for a student rocket's GPS tracker: telemetry over 915 MHz LoRa, go/no-go checks, flight recording and landing prediction, with no internet needed at the launch site.",
  },
  {
    name: "Floki",
    repo: "floki",
    image: "images/floki-today.webp",
    website: "https://floki.ca",
    description: "Transit app for Western University students in London, Ontario: add your classes once, and it plans each trip, follows your bus and tells you when to leave.",
  },
  {
    name: "SerDes Lab",
    repo: "serdes-lab",
    image: "images/serdes-lab.webp",
    fit: "contain",
    inProgress: true,
    description: "Bit-true FPGA emulator for 200 Gb/s PAM4 (802.3dj) links: equalization, KP4 FEC, and post-FEC error statistics on an Arty A7.",
  },
  {
    name: "Location Transform",
    repo: "locationtransform",
    image: "images/locationtransform.webp",
    website: "https://locationtransform.rodeanazari.dev",
    description: "Any place's border drawn with Fourier epicycles, built with Rust/WebAssembly and TypeScript.",
  },
  {
    name: "Linux Latency Suite",
    repo: "linux-latency-suite",
    image: "images/linux-latency-suite-knobs.webp",
    fit: "contain",
    description: "Where Linux latency comes from on a laptop: a C harness, 9 kernel configs × 3 reboots, PREEMPT_RT, and the SMI floor.",
  },
  {
    name: "Polytopia Engine",
    repo: "polytopia-engine",
    image: "images/polytopia-engine.webp",
    inProgress: true,
    description: "AI for a Polytopia-like 4X game: a fast C++ simulator verified against Tribes and action-level MCTS, with a self-play network planned.",
  },
  {
    name: "FPGA Reed-Solomon Core",
    repo: "fpga-rs-core",
    description: "Parameterized Reed-Solomon decoder in SystemVerilog for CCSDS RS(255,223) and KP4 RS(544,514), decoding one symbol per clock.",
  },
  {
    name: "FPGA Ethernet Core",
    repo: "fpga-eth-core",
    description: "Verified 10/100 Ethernet MAC and UDP stack in SystemVerilog for 7-series FPGAs, shared by my other FPGA projects.",
  },
  {
    name: "tb-common",
    repo: "tb-common",
    description: "Shared cocotb verification helpers for AXI-Stream FPGA designs: driver, monitor, scoreboard, and seeded randomness.",
  },
];

function renderProjects(container) {
  for (const p of PROJECTS) {
    const card = document.createElement("div");
    card.className = "card";

    const thumb = document.createElement("div");
    thumb.className = "thumb";
    if (p.image) {
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.loading = "lazy";
      if (p.fit) img.style.objectFit = p.fit;
      thumb.append(img);
    } else {
      thumb.classList.add("placeholder");
      thumb.textContent = p.repo;
    }

    const body = document.createElement("div");
    body.className = "body";
    // The title link stretches over the whole card (see .card .main::after),
    // so the card links to GitHub while still allowing a separate site link.
    const h3 = document.createElement("h3");
    const main = document.createElement("a");
    main.className = "main";
    main.href = p.link || `https://github.com/RodeanAzari/${p.repo}`;
    main.textContent = p.name;
    h3.append(main);
    if (p.inProgress) {
      const status = document.createElement("span");
      status.className = "status";
      status.textContent = "(in progress)";
      h3.append(" ", status);
    }
    const desc = document.createElement("p");
    desc.textContent = p.description;
    body.append(h3, desc);
    if (p.website) {
      const site = document.createElement("a");
      site.className = "site";
      site.href = p.website;
      site.textContent = "Live site →";
      body.append(site);
    }

    card.append(thumb, body);
    container.append(card);
  }
}
