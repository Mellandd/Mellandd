# Jose Luis Mellina Andreu

### AI Researcher · Deep Learning, LLMs & GNNs

I am an AI researcher and PhD candidate at the University of Murcia developing
deep learning methods for language, graphs, and structured knowledge. My work
spans large language models, graph neural networks, representation learning,
knowledge graphs, explainable AI, and reliable machine learning.

I study how learned representations can be aligned with structured knowledge,
made easier to interpret, and deployed reliably under real-world constraints.
My research combines new methods, careful evaluation, and efficient software,
with scientific and healthcare data serving as challenging application domains.

## Research interests

- Large language models and representation learning
- Graph neural networks and knowledge graphs
- Explainable and interpretable AI
- Reliable machine learning and concept drift
- Research software and high-performance computing

## Selected research

- **Structure-Aware Contrastive Learning for Biomedical Embeddings** — A
  neuro-symbolic alignment framework combining language-model adaptation,
  contrastive learning, and knowledge-graph structure. Published at IJCAI-ECAI
  2026.

- **GO3: A fast and lightweight library for semantic similarity of GO terms and
  genes** — A high-performance Rust and Python library with parallel batch
  operations and substantial speed and memory improvements. Published in
  *SoftwareX*.
  [Code](https://github.com/Mellandd/GO3)

- **PhenoLinker: Phenotype-gene link prediction and explanation using
  heterogeneous graph neural networks** — An explainable heterogeneous graph
  learning system combining link prediction and Integrated Gradients.
  Published in *Artificial Intelligence in Medicine*.
  [Code](https://github.com/Mellandd/PhenoLinker)

- **Data-driven interpretation of dimensions in an embedding language model
  based on a reference knowledge graph** — A method for connecting
  language-model embedding dimensions to meaningful ontology concepts.
  Published in *Knowledge-Based Systems*.
  [Code](https://github.com/Mellandd/DEIBO)

## Background

- **PhD in Computer Science**, University of Murcia — 2023–present
- **MSc in Big Data Analysis Technologies**, University of Murcia — 2022–2023
- **BSc in Computer Science**, University of Murcia — 2017–2022
- **BSc in Mathematics**, University of Murcia — 2017–2022

## Connect

- [Academic website](https://mellandd.github.io/Mellandd/)
- [Google Scholar](https://scholar.google.es/citations?user=7asCEJwAAAAJ)
- [LinkedIn](https://linkedin.com/in/jose-luis-mellina)
- [Email](mailto:joseluis.mellinaa@um.es)

## CV variants

- Academic AI research CV: `npm run cv:build` (outputs `cv/academic.pdf` and
  copies it to `public/cv.pdf`). This is the only CV published on the website,
  both locally and in the deploy workflow.
- General ML / industry CV: `npm run cv:build:industry` (outputs
  `cv/template.pdf`, for targeted applications only).
- Bioinformatics / biomedical AI CV: `npm run cv:build:bio` (outputs
  `cv/bioinformatics.pdf`, for targeted applications only).

All builds require Tectonic on `PATH`. The biomedical version uses a single-column
layout with selectable text and includes all six publications. Its wording is
maintained in `cv/bioinformatics.ts`; publication metadata comes from
`src/data/papers.ts`. See `cv/bioinformatics-review.md` for source checks and
positioning notes.

The academic version includes full author lists, scientific contributions,
research projects, academic service, presentations, and teaching. Its wording is
maintained in `cv/academic.ts`, including the thesis defence planned for December
2026. Teaching and service are sourced from `src/data/teaching.ts` and
`src/data/activities.ts`.
