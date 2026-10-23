import { profile } from "../src/data/profile.ts";

export const academicProfile = {
  ...profile,
  cv: {
    ...profile.cv,
    industryTitle: "AI Researcher | Interpretable Machine Learning & Representation Learning",
    summary:
      "PhD candidate investigating how learned representations can be connected to structured knowledge and made interpretable. Research spans language-model adaptation, heterogeneous graph neural networks, and ontology-based interpretation, with evaluation in human genetics and biomedical text. Six peer-reviewed publications, four as first author. Background in Mathematics and Computer Science, with experience in open-source research software and international collaboration.",
  },
  education: profile.education.map((entry) => entry.degree.startsWith("Ph.D.")
    ? { ...entry, focus: "Artificial Intelligence; thesis defence planned for December 2026" }
    : entry),
  experience: [
    {
      ...profile.experience[1],
      highlights: [
        "Develop methods for **interpretable representation learning** across language models, heterogeneous graphs, and biomedical ontologies.",
        "Conduct research from problem formulation and model development to comparative evaluation, explanation, and open-source implementation.",
      ],
    },
    {
      ...profile.experience[0],
      highlights: [
        "Completed a three-month research stay jointly with Osnabrück University, extending doctoral work on language, graphs, and structured knowledge through collaborative experimentation.",
      ],
    },
  ],
};

export const academicContributions = [
  {
    title: "Interpreting representations through structured knowledge",
    description:
      "Developed DEIBO to associate language-model embedding dimensions with ontology concepts, and introduced AUIC to quantify interpretability. Evaluated four models using the Human Phenotype Ontology (HPO) and Gene Ontology (GO).",
  },
  {
    title: "Aligning language models with domain relationships",
    description:
      "Designed contrastive adaptation combining PubMed phenotype descriptions and HPO-derived clinical relationships. Increased top-1 disease-ranking accuracy from 4.2% to 17.5% on 6,556 literature-derived Phenopacket cases.",
  },
  {
    title: "Explaining predictions on heterogeneous graphs",
    description:
      "Developed PhenoLinker for phenotype-gene association, integrating gene attributes and BioBERT features with GraphSAGE and Integrated Gradients. Evaluated prediction quality in retrospective and temporal settings.",
  },
];

// Full bibliographic metadata is shared with the website. These notes describe
// the candidate's contribution, including the narrower roles on coauthored work.
export const academicPublicationNotes: Record<string, string> = {
  "structure-aware-biomedical-embeddings": "First author. Ontology-guided contrastive adaptation of biomedical language models; evaluation on phenotype retrieval and disease ranking.",
  go3: "First author. Rust/Python library for GO and gene semantic similarity; parallel computation and comparative performance evaluation.",
  coexp: "Co-author. Contributed formal analysis and manuscript review to a single-cell gene co-expression study in Parkinson's disease.",
  deibo: "First author. Ontology-based interpretation of embedding dimensions and the Area Under the Interpretability Curve (AUIC) metric.",
  phenolinker: "First author. Heterogeneous graph learning for explainable phenotype-gene link prediction, with retrospective and temporal validation.",
  "long-covid": "Co-author. Contributed web development for the risk calculator and manuscript review and editing.",
};
