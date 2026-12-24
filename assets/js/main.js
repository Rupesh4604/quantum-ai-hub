/* ============================================================
   Quantum AI Hub — Main JS
   Search, filtering, interactions
   ============================================================ */

// ---- Paper data (used for search) ----
const PAPERS = [
  { year: 2009, title: "Quantum Algorithm for Linear Systems of Equations (HHL)", authors: "Harrow, Hassidim, Lloyd", tags: ["algo"], url: "https://arxiv.org/abs/0811.3171", key: "hhl2009", page: "../papers/hhl-qsvt.html" },
  { year: 2010, title: "Mathematical Foundations for a Compositional Distributional Model of Meaning (DisCoCat)", authors: "Coecke, Sadrzadeh, Clark", tags: ["nlp","theory"], url: "https://arxiv.org/abs/1003.4394", key: "discocat2010", page: "../papers/discocat-lambeq.html" },
  { year: 2019, title: "Quantum Singular Value Transformation and Beyond (QSVT)", authors: "Gilyén, Su, Low, Wiebe", tags: ["algo"], url: "https://arxiv.org/abs/1806.01838", key: "qsvt2019", page: "../papers/hhl-qsvt.html" },
  // 2019
  // Tang 2019: arXiv:1807.04271 = "A quantum-inspired classical algorithm for recommendation systems"
  { year: 2019, title: "A Quantum-Inspired Classical Algorithm for Recommendation Systems (Dequantization)", authors: "Tang", tags: ["theory","algo"], url: "https://arxiv.org/abs/1807.04271", key: "tang2019" },
  // 2021
  { year: 2021, title: "lambeq: An Efficient High-Level Python Library for Quantum NLP", authors: "Kartsaklis et al.", tags: ["nlp"], url: "https://arxiv.org/abs/2110.04236", key: "lambeq2021", page: "../papers/discocat-lambeq.html" },
  // ADAPT-VQE: arXiv:1812.11173 — no dedicated sub-page yet, links to arXiv
  { year: 2019, title: "ADAPT-VQE: Adaptive Derivative-Assembled Pseudo-Trotter VQE", authors: "Grimsley et al.", tags: ["algo"], url: "https://arxiv.org/abs/1812.11173", key: "adaptvqe2021" },
  // 2022
  { year: 2019, title: "Quantum Convolutional Neural Networks", authors: "Cong, Choi, Lukin", tags: ["vision","theory"], url: "https://arxiv.org/abs/1810.03787", key: "qcnn2022" },
  { year: 2022, title: "TETRIS-ADAPT-VQE: Problem-Tailored Variational Algorithm", authors: "Anastasiou et al.", tags: ["algo"], url: "https://arxiv.org/abs/2209.10562", key: "tetris2022" },
  // 2023
  // ✅ VERIFIED arXiv:2203.12497 — Nature 619, 282–287 (2023)
  { year: 2023, title: "Quantum-Enhanced Markov Chain Monte Carlo", authors: "Layden, Mazzola, Mishmash, Motta et al.", tags: ["algo","hybrid"], url: "https://arxiv.org/abs/2203.12497", key: "layden2023", page: "../papers/hhl-qsvt.html" },
  { year: 2023, title: "Exponential Concentration in Quantum Kernel Methods", authors: "Thanasilp et al.", tags: ["theory"], url: "https://arxiv.org/abs/2208.11060", key: "thanasilp2023" },
  // 2024
  { year: 2024, title: "Quantum Vision Transformers (QViT)", authors: "Cherrat, Kerenidis, Mathur et al.", tags: ["vision","hybrid"], url: "https://arxiv.org/abs/2209.08167", key: "cherrat2024", page: "../papers/qvit-cherrat-2024.html" },
  { year: 2024, title: "A Lie Algebraic Theory of Barren Plateaus for Deep Parameterized Quantum Circuits", authors: "Ragone, Bakalov, Sauvage, Larocca, Cerezo et al.", tags: ["theory"], url: "https://arxiv.org/abs/2309.09342", key: "ragone2024", page: "../papers/barren-plateaus-dla.html" },
  // ✅ VERIFIED arXiv:2406.04305 — Khatri, Matos, Coopmans et al.
  { year: 2024, title: "Quixer: A Quantum Transformer Model", authors: "Khatri, Matos, Coopmans et al.", tags: ["nlp","hybrid"], url: "https://arxiv.org/abs/2406.04305", key: "quixer2024", page: "../papers/hybrid-transformers.html" },
  { year: 2025, title: "Quantum-Enhanced LLM Efficient Fine-Tuning (QTHA: Quantum Tensor Hybrid Adaptation)", authors: "Kong, Li, Chen et al.", tags: ["nlp","hybrid"], url: "https://arxiv.org/abs/2503.12790", key: "qtha2025", page: "../papers/hybrid-transformers.html" },
  // ✅ VERIFIED arXiv:2310.05866 — "Generative QML via Denoising Diffusion Probabilistic Models"
  { year: 2024, title: "Generative Quantum Machine Learning via Denoising Diffusion Probabilistic Models (QuDDPM)", authors: "Zhang, Xu, Chen, Zhuang", tags: ["gen","hybrid"], url: "https://arxiv.org/abs/2310.05866", key: "quddpm2024", page: "../papers/quddpm.html" },
  // ✅ VERIFIED arXiv:2411.17608 — Mixed-State QuDDPM (MSQuDDPM), Nov 2024
  { year: 2024, title: "Mixed-State Quantum Denoising Diffusion Probabilistic Model (MSQuDDPM)", authors: "Kwun, Zhang, Zhuang", tags: ["gen","hybrid"], url: "https://arxiv.org/abs/2411.17608", key: "msquddpm2024", page: "../papers/quddpm.html" },
  { year: 2024, title: "Google Willow: Below-Threshold Quantum Error Correction", authors: "Google Quantum AI", tags: ["hw","news"], url: "https://arxiv.org/abs/2408.13687", key: "willow2024" },
  // 2025
  // ✅ VERIFIED arXiv:2405.00781 — Larocca, Thanasilp, Wang, Cerezo et al. (2024, updated 2025)
  { year: 2025, title: "Barren Plateaus in Variational Quantum Computing (Review)", authors: "Larocca, Thanasilp, Wang, Cerezo et al.", tags: ["theory"], url: "https://arxiv.org/abs/2405.00781", key: "cerezo2025", page: "../papers/barren-plateaus-dla.html" },
  // ✅ VERIFIED arXiv:2511.10653 — HyQuT "Hybrid Quantum Transformer for Language Generation", Kong et al., Nov 2025
  { year: 2025, title: "HyQuT: Hybrid Quantum Transformer for Language Generation", authors: "Kong et al.", tags: ["nlp","hybrid"], url: "https://arxiv.org/abs/2511.10653", key: "hyqut2025", page: "../papers/hybrid-transformers.html" },
  { year: 2025, title: "Quantum-PEFT: Ultra Parameter-Efficient Fine-Tuning", authors: "Koike-Akino, Tonin, Wu et al.", tags: ["nlp","hybrid"], url: "https://arxiv.org/abs/2503.05431", key: "qpeft2025" },
  { year: 2025, title: "Quantum Masked Autoencoders for Vision Learning (QMAE)", authors: "Andrews, Mishra", tags: ["vision","hybrid"], url: "https://arxiv.org/abs/2511.17372", key: "qmae2025" },
  { year: 2025, title: "Foundation Neural-Network Quantum States as a Unified Ansatz for Multiple Hamiltonians (FNQS)", authors: "Rende, Viteritti, Becca et al.", tags: ["theory"], url: "https://arxiv.org/abs/2502.09488", key: "fnqs2025" },
  { year: 2025, title: "Quantinuum Helios: A 98-Qubit Trapped-Ion Quantum Computer", authors: "Ransford et al. (Quantinuum)", tags: ["hw","news"], url: "https://arxiv.org/abs/2511.05465", key: "helios2025" },
  // 2026
  { year: 2026, title: "Mitigating Dimensional Bottlenecks in Hybrid Quantum Vision Transformers for Medical Image Classification", authors: "Ribes-García, Vives-Gilabert, Martín-Guerrero", tags: ["vision","hybrid"], url: "https://arxiv.org/abs/2612.38891", key: "a261238891", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "A Critical Review of Quantum Machine Learning for Remote Sensing: Where Quantum Components Fit and What the Evidence Shows", authors: "Hossain, Dwivedi, Kurmi, Singh, Banerjee", tags: ["eo","theory"], url: "https://arxiv.org/abs/2612.32658", key: "a261232658", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "Hamiltonian-Native Joint-Embedding Predictive Architectures (HN-JEPA)", authors: "Guo, Huo, Pan", tags: ["gen","hybrid"], url: "https://arxiv.org/abs/2612.27936", key: "a261227936", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "Quantum HiPPO State-Space Memory via Schrödingerization, LCHS, and QSVT", authors: "Ebrahimi (draft)", tags: ["theory","algo"], url: "https://arxiv.org/abs/2612.26402", key: "a261226402", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "Quantum-JEPA: Quantum Born Priors for Latent-Action JEPA World Models", authors: "Liu, Liu, Wu", tags: ["gen","hybrid"], url: "https://arxiv.org/abs/2610.27921", key: "a261027921", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "Empirical Scaling Laws of Quantum Vision Transformers", authors: "Li, Gao, Jin et al.", tags: ["vision","theory"], url: "https://arxiv.org/abs/2610.13970", key: "a261013970" },
  { year: 2026, title: "Quantum Enhanced Multi-Scale CNN with Bi-directional Mamba for Crop Field Analysis", authors: "Khan, Atoofian, Ahmed", tags: ["vision","eo","hybrid"], url: "https://arxiv.org/abs/2606.17222", key: "a260617222", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "HQ-JEPA: Hybrid Quantum Joint-Embedding Predictive Architecture for Cross-Modal Remote Sensing", authors: "Hossain, Patel, Singh, Banerjee", tags: ["vision","eo","hybrid"], url: "https://arxiv.org/abs/2605.31068", key: "a260531068", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "Hybrid Quantum-MambaVision: A Quantum-enhanced State Space Model for Mixed-type Wafer Defect Detection", authors: "Sahoo, Sahoo, Wang, Mondal", tags: ["vision","hybrid"], url: "https://arxiv.org/abs/2605.16404", key: "a260516404", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "QLAM: A Quantum Long-Attention Memory Approach to Long-Sequence Token Modeling", authors: "Nguyen, Pandey, Luu", tags: ["vision","hybrid"], url: "https://arxiv.org/abs/2605.13833", key: "a260513833", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "HQ-UNet: A Hybrid Quantum-Classical U-Net with a Quantum Bottleneck for Remote Sensing Image Segmentation", authors: "Hossain, Patel, Vanani, Banerjee", tags: ["vision","eo","hybrid"], url: "https://arxiv.org/abs/2604.27206", key: "a260427206", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "HQF-Net: A Hybrid Quantum-Classical Multi-Scale Fusion Network for Remote Sensing Image Segmentation", authors: "Hossain, Patel, Gole, Singh, Banerjee (CVPR Workshops)", tags: ["vision","eo","hybrid"], url: "https://arxiv.org/abs/2604.06715", key: "a260406715", page: "../papers/jepa-dino-mamba.html" },
  { year: 2026, title: "QMC-Net: Data-Aware Quantum Representations for Remote Sensing Image Classification", authors: "Md Aminur Hossain, Ayush V. Patel, Biplab Banerjee", tags: ["vision","eo","hybrid"], url: "https://arxiv.org/abs/2604.11817", key: "qmcnet2026", page: "../papers/jepa-dino-mamba.html" },
  // Foundations
  { year: 2025, title: "A Survey of Quantum Transformers: Architectures, Challenges and Outlooks", authors: "Zhang, Zhao, Zhou et al.", tags: ["nlp","theory"], url: "https://arxiv.org/abs/2504.03192", key: "a250403192", page: "../papers/foundations.html" },
  { year: 2024, title: "Better than classical? The subtle art of benchmarking quantum machine learning models", authors: "Bowles, Ahmed, Schuld", tags: ["core","theory"], url: "https://arxiv.org/abs/2403.07059", key: "a240307059", page: "../papers/foundations.html" },
  { year: 2023, title: "Does provable absence of barren plateaus imply classical simulability?", authors: "Cerezo, Larocca, García-Martín et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/2312.09121", key: "a231209121", page: "../papers/foundations.html" },
  { year: 2021, title: "Generalization in quantum machine learning from few training data", authors: "Caro, Huang, Cerezo et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/2111.05292", key: "a211105292", page: "../papers/foundations.html" },
  { year: 2021, title: "Quantum Self-Supervised Learning", authors: "Jaderberg, Anderson, Xie et al.", tags: ["core","vision","hybrid"], url: "https://arxiv.org/abs/2103.14653", key: "a210314653", page: "../papers/foundations.html" },
  { year: 2020, title: "Variational Quantum Algorithms", authors: "Cerezo, Arrasmith, Babbush et al.", tags: ["core","algo"], url: "https://arxiv.org/abs/2012.09265", key: "a201209265", page: "../papers/foundations.html" },
  { year: 2020, title: "Power of data in quantum machine learning", authors: "Huang, Broughton, Mohseni et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/2011.01938", key: "a201101938", page: "../papers/foundations.html" },
  { year: 2020, title: "The power of quantum neural networks", authors: "Abbas, Sutter, Zoufal et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/2011.00027", key: "a201100027", page: "../papers/foundations.html" },
  { year: 2020, title: "Experimental Quantum Generative Adversarial Networks for Image Generation", authors: "Huang, Du, Gong et al.", tags: ["gen","vision","hybrid"], url: "https://arxiv.org/abs/2010.06201", key: "a201006201", page: "../papers/foundations.html" },
  { year: 2020, title: "Quantum Long Short-Term Memory", authors: "Chen, Yoo, Fang", tags: ["core","hybrid"], url: "https://arxiv.org/abs/2009.01783", key: "a200901783", page: "../papers/foundations.html" },
  { year: 2020, title: "The effect of data encoding on the expressive power of variational quantum machine learning models", authors: "Schuld, Sweke, Meyer", tags: ["core","theory"], url: "https://arxiv.org/abs/2008.08605", key: "a200808605", page: "../papers/foundations.html" },
  { year: 2020, title: "Recurrent Quantum Neural Networks", authors: "Bausch", tags: ["core","hybrid"], url: "https://arxiv.org/abs/2006.14619", key: "a200614619", page: "../papers/foundations.html" },
  { year: 2019, title: "Transfer learning in hybrid classical-quantum neural networks", authors: "Mari, Bromley, Izaac et al.", tags: ["core","vision","hybrid"], url: "https://arxiv.org/abs/1912.08278", key: "a191208278", page: "../papers/foundations.html" },
  { year: 2019, title: "Quantum Graph Neural Networks", authors: "Verdon, McCourt, Luzhnica et al.", tags: ["core"], url: "https://arxiv.org/abs/1909.12264", key: "a190912264", page: "../papers/foundations.html" },
  { year: 2019, title: "Data re-uploading for a universal quantum classifier", authors: "Pérez-Salinas, Cervera-Lierta, Gil-Fuster, Latorre", tags: ["core","theory"], url: "https://arxiv.org/abs/1907.02085", key: "a190702085", page: "../papers/foundations.html" },
  { year: 2019, title: "Variational Quantum Circuits for Deep Reinforcement Learning", authors: "Chen, Yang, Qi et al.", tags: ["core","hybrid"], url: "https://arxiv.org/abs/1907.00397", key: "a190700397", page: "../papers/foundations.html" },
  { year: 2019, title: "Quanvolutional Neural Networks: Powering Image Recognition with Quantum Circuits", authors: "Henderson, Shakya, Pradhan, Cook", tags: ["core","vision","hybrid"], url: "https://arxiv.org/abs/1904.04767", key: "a190404767", page: "../papers/foundations.html" },
  { year: 2018, title: "Evaluating analytic gradients on quantum hardware", authors: "Schuld, Bergholm, Gogolin et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/1811.11184", key: "a181111184", page: "../papers/foundations.html" },
  { year: 2018, title: "PennyLane: Automatic differentiation of hybrid quantum-classical computations", authors: "Bergholm, Izaac, Schuld et al.", tags: ["core","hybrid"], url: "https://arxiv.org/abs/1811.04968", key: "a181104968", page: "../papers/foundations.html" },
  { year: 2018, title: "Continuous-variable quantum neural networks", authors: "Killoran, Bromley, Arrazola et al.", tags: ["core"], url: "https://arxiv.org/abs/1806.06871", key: "a180606871", page: "../papers/foundations.html" },
  { year: 2018, title: "Supervised learning with quantum enhanced feature spaces", authors: "Havlíček, Córcoles, Temme et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/1804.11326", key: "a180411326", page: "../papers/foundations.html" },
  { year: 2018, title: "Quantum generative adversarial learning", authors: "Lloyd, Weedbrook", tags: ["core","gen"], url: "https://arxiv.org/abs/1804.09139", key: "a180409139", page: "../papers/foundations.html" },
  { year: 2018, title: "Quantum generative adversarial networks", authors: "Dallaire-Demers, Killoran", tags: ["core","gen"], url: "https://arxiv.org/abs/1804.08641", key: "a180408641", page: "../papers/foundations.html" },
  { year: 2018, title: "Circuit-centric quantum classifiers", authors: "Schuld, Bocharov, Svore, Wiebe", tags: ["core"], url: "https://arxiv.org/abs/1804.00633", key: "a180400633", page: "../papers/foundations.html" },
  { year: 2018, title: "Barren plateaus in quantum neural network training landscapes", authors: "McClean, Boixo, Smelyanskiy et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/1803.11173", key: "a180311173", page: "../papers/foundations.html" },
  { year: 2018, title: "Quantum machine learning in feature Hilbert spaces", authors: "Schuld, Killoran", tags: ["core","theory"], url: "https://arxiv.org/abs/1803.07128", key: "a180307128", page: "../papers/foundations.html" },
  { year: 2018, title: "Quantum Circuit Learning", authors: "Mitarai, Negoro, Kitagawa, Fujii", tags: ["core","hybrid"], url: "https://arxiv.org/abs/1803.00745", key: "a180300745", page: "../papers/foundations.html" },
  { year: 2018, title: "Classification with Quantum Neural Networks on Near Term Processors", authors: "Farhi, Neven", tags: ["core"], url: "https://arxiv.org/abs/1802.06002", key: "a180206002", page: "../papers/foundations.html" },
  { year: 2016, title: "Quantum autoencoders for efficient compression of quantum data", authors: "Romero, Olson, Aspuru-Guzik", tags: ["core"], url: "https://arxiv.org/abs/1612.02806", key: "a161202806", page: "../papers/foundations.html" },
  { year: 2016, title: "Quantum Machine Learning", authors: "Biamonte, Wittek, Pancotti et al.", tags: ["core","theory"], url: "https://arxiv.org/abs/1611.09347", key: "a161109347", page: "../papers/foundations.html" },
  { year: 2016, title: "Quantum Boltzmann Machine", authors: "Amin, Andriyash, Rolfe et al.", tags: ["core","gen"], url: "https://arxiv.org/abs/1601.02036", key: "a160102036", page: "../papers/foundations.html" },
];

// ---- Tag labels ----
const TAG_LABELS = {
  core: "Foundations",
  nlp: "NLP/LLM", vision: "Vision", gen: "Generative",
  theory: "Theory", hw: "Hardware", hybrid: "Hybrid Q-C",
  algo: "Algorithms", eo: "Earth Observation", news: "News"
};

// ---- Search ----
const overlay   = document.getElementById('search-overlay');
const searchIn  = document.getElementById('search-input');
const searchRes = document.getElementById('search-results');
const navSearch = document.querySelector('.nav-search input');

function openSearch() {
  overlay?.classList.add('active');
  searchIn?.focus();
}
function closeSearch() {
  overlay?.classList.remove('active');
  if (searchIn) searchIn.value = '';
  if (searchRes) searchRes.innerHTML = '';
}

document.addEventListener('keydown', e => {
  if ((e.key === '/' || (e.ctrlKey && e.key === 'k')) && !e.target.matches('input,textarea')) {
    e.preventDefault(); openSearch();
  }
  if (e.key === 'Escape') closeSearch();
});

overlay?.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });

function renderResults(query) {
  if (!query || query.length < 2) { searchRes.innerHTML = ''; return; }
  const q = query.toLowerCase();
  const hits = PAPERS.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.authors.toLowerCase().includes(q) ||
    p.year.toString().includes(q) ||
    p.tags.some(t => TAG_LABELS[t]?.toLowerCase().includes(q))
  ).slice(0, 8);

  if (!hits.length) {
    searchRes.innerHTML = '<div style="padding:1rem 1.2rem;color:var(--muted);font-size:.88rem;">No results found.</div>';
    return;
  }
  searchRes.innerHTML = hits.map(p => {
    const tagHtml = p.tags.map(t => `<span class="tag tag-${t}">${TAG_LABELS[t]}</span>`).join(' ');
    const href = p.page || p.url;
    return `<a class="search-result-item" href="${href}">
      <div class="search-result-title">${p.title}</div>
      <div class="search-result-meta">${p.year} · ${p.authors} &nbsp; ${tagHtml}</div>
    </a>`;
  }).join('');
}

searchIn?.addEventListener('input', e => renderResults(e.target.value));
navSearch?.addEventListener('focus', openSearch);
navSearch?.addEventListener('input', e => { openSearch(); if(searchIn) { searchIn.value = e.target.value; renderResults(e.target.value); } });

// ---- Conference deadlines: mark the ones that have passed ----
document.querySelectorAll('[data-deadline]').forEach(td => {
  // Deadlines are "anywhere on Earth" (UTC-12)
  const closed = Date.now() > Date.parse(td.dataset.deadline + 'T23:59:59-12:00');
  td.classList.toggle('is-closed', closed);
  td.insertAdjacentHTML('beforeend', `<span class="deadline-state">${closed ? 'Closed' : 'Open'}</span>`);
});

// ---- Tag filter (index page) ----
function initTagFilter() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const groups = document.querySelectorAll('.timeline-year-group');
  if (!filterBtns.length) return;

  // On phones, long years start with a few papers and a "Show all" button
  const PHONE_LIMIT = 3;
  const phone = window.matchMedia('(max-width: 768px)');
  const opened = new Set();
  let filter = 'all';

  function render() {
    groups.forEach(group => {
      const cards = [...group.querySelectorAll('[data-tags]')];
      const matches = cards.filter(c => filter === 'all' || c.dataset.tags.split(',').includes(filter));
      const short = phone.matches && filter === 'all' && !opened.has(group) && matches.length > PHONE_LIMIT + 1;
      const shown = short ? matches.slice(0, PHONE_LIMIT) : matches;
      cards.forEach(c => { c.style.display = shown.includes(c) ? '' : 'none'; });
      // Hide a year heading when none of its papers match
      group.style.display = matches.length ? '' : 'none';

      let more = group.querySelector('.year-more');
      if (!more) {
        more = document.createElement('button');
        more.type = 'button';
        more.className = 'btn btn-ghost year-more';
        more.addEventListener('click', () => { opened.add(group); render(); });
        group.appendChild(more);
      }
      more.hidden = !short;
      const year = group.querySelector('.timeline-year-label').textContent;
      more.textContent = `Show all ${matches.length} papers from ${year}`;
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filter = btn.dataset.filter;
      render();
    });
  });
  phone.addEventListener('change', render);
  render();
}

// ---- Paper links strip: bring the current page into view ----
(function () {
  const strip = document.querySelector('.nav-papers');
  const current = strip?.querySelector('a.active');
  if (!current) return;
  const centre = () => { strip.scrollLeft = current.offsetLeft - strip.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2; };
  centre();
  // Again once the fonts and theme button have settled the width
  window.addEventListener('load', centre);
  document.fonts?.ready.then(centre);
})();

// ---- Smooth reveal ----
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('fade-up'); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.card, .hw-card').forEach(el => io.observe(el));
}

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  initTagFilter();
  initReveal();
});
