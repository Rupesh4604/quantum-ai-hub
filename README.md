<p align="center">
  <img src="./assets/readme/hero.svg" width="100%"
       alt="Quantum AI Hub — a curated, searchable index of quantum machine learning research: papers, architectures, hardware, and theory from 2009 to 2026.">
</p>

<p align="center">
  <a href="https://quantum.rupeshmediboyina.dev/"><b>Open the live site →</b></a>
  &nbsp;·&nbsp; press <code>/</code> to search every paper
  &nbsp;·&nbsp;
  <a href="https://quantum.rupeshmediboyina.dev/"><img src="https://img.shields.io/badge/GitHub%20Pages-live-4ade80" alt="GitHub Pages live"></a>
</p>

Quantum AI Hub is a living index of research at the intersection of **quantum computing** and **machine learning** — quantum NLP and LLMs, quantum vision, generative models, foundational algorithms, trainability theory, and the hardware that runs them. Every entry links to arXiv or an official source; the most important papers get full analysis pages with derivations rendered by MathJax.

<img src="./assets/readme/section-covered.svg" width="100%" alt="Section 01 — What's covered">

| Domain | Examples |
| --- | --- |
| **Quantum NLP / LLMs** | Quixer, HyQuT, QTHA, DisCoCat, lambeq, Quantum-PEFT |
| **Quantum Vision** | QViT (Cherrat 2024), QCNN, QMAE, Quanvolutional Networks |
| **Quantum Generative Models** | QuDDPM, MSQuDDPM, Quantum Boltzmann Machines |
| **Quantum Algorithms** | HHL, QSVT, ADAPT-VQE, TETRIS-ADAPT, Quantum MCMC |
| **Theory** | Barren Plateaus (DLA), Dequantization, Concentration |
| **Hardware** | Google Willow, Quantinuum Helios, IBM Heron, D-Wave Advantage2 |

The main page also tracks **hardware milestones** (superconducting, trapped-ion, annealing, photonic) and a **conference & venue table** — QIP, NeurIPS, ICML, APS March, IEEE QCE, PRX Quantum — with typical submission windows.

<img src="./assets/readme/section-analyses.svg" width="100%" alt="Section 02 — Deep-dive analyses">

Six papers get dedicated pages with full mathematical derivations, ASCII architecture diagrams, complexity analysis, and honest limitations:

- [**Quantum Vision Transformers**](https://quantum.rupeshmediboyina.dev/papers/qvit-cherrat-2024.html) — RBS-gate orthogonal layers replacing classical linear layers (Cherrat et al. 2024)
- [**Barren Plateaus via Dynamical Lie Algebras**](https://quantum.rupeshmediboyina.dev/papers/barren-plateaus-dla.html) — why generic circuits become untrainable (Ragone/Larocca 2024; Cerezo 2025)
- [**Hybrid Quantum Transformers**](https://quantum.rupeshmediboyina.dev/papers/hybrid-transformers.html) — Quixer, HyQuT, QTHA: three ways to use circuits in language models
- [**Quantum Diffusion Models**](https://quantum.rupeshmediboyina.dev/papers/quddpm.html) — QuDDPM and MSQuDDPM: diffusion models that generate quantum states
- [**HHL & QSVT**](https://quantum.rupeshmediboyina.dev/papers/hhl-qsvt.html) — quantum linear algebra from 2009 to the unifying framework
- [**DisCoCat & lambeq**](https://quantum.rupeshmediboyina.dev/papers/discocat-lambeq.html) — compositional quantum NLP: grammar → string diagram → circuit

<img src="./assets/readme/section-run.svg" width="100%" alt="Section 03 — Run and contribute">

Plain HTML + CSS + JS — no build step, no framework. Clone and serve:

```bash
git clone https://github.com/Rupesh4604/quantum-ai-hub.git
cd quantum-ai-hub
python3 -m http.server 8000   # open http://localhost:8000
```

```
quantum-ai-hub/
├── index.html          ← timeline, hardware, conferences, search
├── papers/             ← six deep-dive analysis pages
├── assets/
│   ├── css/style.css   ← shared dark-theme stylesheet
│   └── js/main.js      ← search, filtering, animations
└── .github/workflows/  ← auto-deploy to GitHub Pages
```

Equations render in-browser via **MathJax 3**; search is client-side (`/` or `Ctrl+K`); tags filter the timeline by domain.

**Suggest a paper:** open an issue with the arXiv link and one line on why it matters, or send a PR adding it to the timeline in `index.html`.

---

**Maintained by [Rupesh Kumar Yadav M](https://rupeshmediboyina.dev/)** · IIT Bombay · [24m0319@iitb.ac.in](mailto:24m0319@iitb.ac.in) · [rupesh32003@gmail.com](mailto:rupesh32003@gmail.com)

*Papers linked to arXiv / official sources. For research tracking only. Last updated December 2026.*
