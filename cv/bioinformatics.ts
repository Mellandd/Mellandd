import { profile } from "../src/data/profile.ts";

// CV-specific wording: keep the general portfolio profile available.
export const bioinformaticsProfile = {
  ...profile,
  cv: {
    ...profile.cv,
    industryTitle: "Machine Learning Researcher | Bioinformatics & Biomedical AI",
    summary:
      "Machine learning researcher and PhD candidate applying graph neural networks, biomedical language models, and biological ontologies to phenotype-gene association and rare disease research. Develops open-source tools for functional genomics and interpretable biomedical AI, combining Python, Rust, and R with a background in Mathematics and Computer Science. Six peer-reviewed publications, four as first author, spanning biomedical NLP, human genetics, single-cell gene co-expression, and clinical informatics.",
  },
  skills: [
    {
      area: "Bioinformatics",
      skills: ["Human Phenotype Ontology (HPO)", "Gene Ontology (GO)", "Phenotype-gene associations", "Semantic similarity", "Biological knowledge graphs"],
    },
    {
      area: "Machine learning",
      skills: ["Graph neural networks (GNNs)", "Biomedical NLP", "LLM fine-tuning", "Contrastive learning", "Explainable AI", "Temporal validation"],
    },
    {
      area: "Programming & frameworks",
      skills: ["Python", "Rust", "R", "PyTorch", "PyTorch Geometric", "Hugging Face", "scikit-learn"],
    },
    {
      area: "Research software",
      skills: ["Git", "Linux", "PyO3", "Rayon", "Parallel computing", "Testing", "Benchmarking"],
    },
  ],
  experience: [
    {
      ...profile.experience[1],
      highlights: [
        "Develop **biomedical ML methods and research software** for phenotype-gene link prediction, ontology-guided language-model adaptation, and GO-based gene similarity.",
        "Contributed **formal analysis** to a single-cell gene co-expression study in Parkinson's disease (scCoExpNets); co-authored with researchers from academia, Verge Genomics, and The Bioinformatics CRO.",
        "Developed the **web implementation of a long COVID risk calculator** in a clinical research collaboration; contributed to manuscript review and editing.",
        "Deliver university-industry R&D on inductive graph learning; contribute to CALM research on concept drift in public-health prediction.",
      ],
    },
    {
      ...profile.experience[0],
      highlights: [
        "Completed a three-month research stay with DFKI and Osnabrück University, extending doctoral research on language models, graphs, and structured knowledge.",
      ],
    },
    {
      ...profile.experience[2],
      highlights: [
        "Delivered practical teaching across five courses in machine learning, deep learning, and knowledge representation.",
      ],
    },
  ],
};

export const biomedicalProjects = [
  {
    paperId: "phenolinker",
    title: "PhenoLinker: Explainable phenotype-gene prediction",
    topics: "Human genetics | Heterogeneous GNNs | PyTorch Geometric",
    highlights: [
      "Built a heterogeneous GraphSAGE model integrating gene attributes and BioBERT phenotype features, with **Integrated Gradients** explanations for predicted associations.",
      "Outperformed comparison models in retrospective and temporal validation; predictions supported genetic diagnoses.",
    ],
  },
  {
    paperId: "go3",
    title: "GO3: Scalable Gene Ontology and gene similarity",
    topics: "Functional genomics | Python / Rust | Parallel computing",
    highlights: [
      "Developed a Rust library with a Python API for GO term and gene semantic similarity, enabling large-scale functional comparisons through parallel computation.",
      "Benchmarked **3.6–12.5× faster loading and up to 25× faster gene-level similarity** against established tools, with numerical agreement checks.",
    ],
  },
  {
    paperId: "structure-aware-biomedical-embeddings",
    title: "Biomedical embeddings for rare disease ranking",
    topics: "HPO | PubMed | Contrastive learning | Phenopackets",
    highlights: [
      "Fine-tuned biomedical language models using PubMed phenotype descriptions and HPO-derived clinical relationships to align embeddings with disease relevance.",
      "Improved **top-1 disease-ranking accuracy from 4.2% to 17.5%** on 6,556 literature-derived Phenopacket cases; top-5 accuracy reached 34.1% (IJCAI-ECAI 2026).",
    ],
  },
  {
    paperId: "deibo",
    title: "DEIBO: Interpretable biomedical language-model embeddings",
    topics: "Explainable AI | HPO / GO | Biomedical NLP",
    highlights: [
      "Mapped embedding dimensions to biological and phenotypic ontology concepts; introduced **Area Under the Interpretability Curve (AUIC)** to evaluate alignment across four language models.",
    ],
  },
];
