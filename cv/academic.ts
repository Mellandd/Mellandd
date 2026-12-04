// Content that only the academic CV carries. Publications, projects, teaching,
// conferences and reviewing come from src/data, shared with the website, so the
// CV and the site never disagree.

export interface AcademicEducation {
  years: string;
  degree: string;
  institution: string;
  notes: string[];
  /** Fill these in and they appear under the Ph.D. entry. */
  thesisTitle?: string;
  supervisors?: string;
}

export interface AcademicEntry {
  years: string;
  title: string;
  where: string;
  url?: string;
  notes: string[];
}

export const academicCv = {
  position: "Ph.D. Candidate in Computer Science",
  affiliation: ["Department of Computer Science", "University of Murcia, Spain"],

  research:
    "My research asks how learned representations can be connected to structured knowledge and made interpretable. I work on contrastive adaptation of language models to ontologies, explainable learning on heterogeneous graphs, and ontology-based interpretation of embedding dimensions, evaluated in human genetics and biomedical text.",
  interests: [
    "Representation learning",
    "Graph neural networks",
    "Language models",
    "Knowledge graphs and ontologies",
    "Explainable AI",
  ],

  education: [
    {
      years: "2023–present",
      degree: "Ph.D. in Computer Science",
      institution: "University of Murcia",
      thesisTitle: "Neurosymbolic representation learning for biomedical knowledge graphs",
      supervisors: "Juan Antonio Botía Blaya and Alejandro Cisterna García",
      notes: ["Thesis defence planned for January 2027."],
    },
    {
      years: "2022–2023",
      degree: "M.Sc. in Big Data Analysis Technologies",
      institution: "University of Murcia",
      notes: ["Master's thesis graded 10/10 with Highest Honours."],
    },
    {
      years: "2017–2022",
      degree: "B.Sc. in Computer Science",
      institution: "University of Murcia",
      notes: ["Final degree project graded 9.8/10 with Highest Honours."],
    },
    {
      years: "2017–2022",
      degree: "B.Sc. in Mathematics",
      institution: "University of Murcia",
      notes: ["Final degree project graded 9.7/10 with Highest Honours."],
    },
  ] as AcademicEducation[],

  positions: [
    {
      years: "2023–present",
      title: "Predoctoral Researcher",
      where: "Department of Computer Science, University of Murcia",
      url: "https://www.um.es/",
      notes: [
        "Doctoral research on interpretable representation learning across language models, heterogeneous graphs and biomedical ontologies.",
      ],
    },
  ] as AcademicEntry[],

  stays: [
    {
      years: "2026",
      title: "Visiting Researcher, three months",
      where: "German Research Center for Artificial Intelligence (DFKI), Osnabrück, Germany, jointly with Osnabrück University",
      url: "https://www.dfki.de/en/web",
      notes: [
        "Collaborative research extending doctoral work on language, graphs and structured knowledge.",
      ],
    },
  ] as AcademicEntry[],

  /** The candidate's part in each publication, by paper id (order follows src/data/papers). */
  contribution: {
    "structure-aware-biomedical-embeddings":
      "Ontology-guided contrastive adaptation of biomedical language models; evaluation on phenotype retrieval and disease ranking.",
    go3: "Rust and Python library for GO term and gene semantic similarity; parallel computation and comparative benchmarks.",
    coexp: "Formal analysis and manuscript review for a single-cell gene co-expression study in Parkinson's disease.",
    deibo: "Ontology-based interpretation of embedding dimensions and the Area Under the Interpretability Curve (AUIC) metric.",
    phenolinker: "Heterogeneous graph learning for explainable phenotype–gene link prediction, with retrospective and temporal validation.",
    "long-covid": "Web development of the risk calculator; manuscript review and editing.",
  } as Record<string, string>,

  /** A conference contribution that presented one of the papers above. */
  presented: {
    "ijcai-ecai-paper": "structure-aware-biomedical-embeddings",
  } as Record<string, string>,

  software: [
    {
      name: "GO3",
      paperId: "go3",
      url: "https://github.com/Mellandd/GO3",
      description:
        "Rust core with a Python API (PyO3, Rayon) for semantic similarity of GO terms and genes. Published benchmarks report 3.6–12.5× faster loading and up to 25× faster gene-level similarity than comparison tools.",
    },
    {
      name: "PhenoLinker",
      paperId: "phenolinker",
      url: "https://github.com/Mellandd/PhenoLinker",
      description: "Explainable phenotype–gene link prediction on a heterogeneous graph.",
    },
    {
      name: "DEIBO",
      paperId: "deibo",
      url: "https://github.com/Mellandd/DEIBO",
      description: "Interpretation of language-model embedding dimensions against a reference ontology.",
    },
  ],

  skills: [
    { area: "Programming", items: ["Python", "Rust", "R"] },
    { area: "Machine learning", items: ["PyTorch", "PyTorch Geometric", "Hugging Face", "scikit-learn"] },
  ],
};
