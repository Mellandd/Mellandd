export type PaperType = "journal" | "conference" | "preprint" | "poster" | "talk";

export interface Paper {
  id: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  abstract: string;
  tags: string[];
  type: PaperType;
  links: {
    pdf?: string;
    arxiv?: string;
    code?: string;
    project?: string;
  };
  featured?: boolean;
  cvHighlights?: string[];
}

export const papers: Paper[] = [
  {
    id: "structure-aware-biomedical-embeddings",
    title: "Structure-Aware Contrastive Learning for Biomedical Embeddings: Bridging the Gap Between HPO and Clinical Literature",
    authors: ["Jose Luis Mellina Andreu", "Alejandro Cisterna García", "Juan Botía"],
    venue: "Proceedings of IJCAI-ECAI, Special Track on AI and Health, pp. 6832–6840",
    year: 2026,
    abstract: "Large Language Models (LLMs) are extensively used at biomedical text processing but often fail to capture the complex, functional relationships encoded in expert knowledge graphs like the Human Phenotype Ontology (HPO). This “semantic gap” limits their utility in precision medicine tasks such as rare disease diagnosis, where distinguishing overlapping clinical presentations requires understanding underlying pathophysiological connections rather than just surface-level textual similarity. In this work, we propose a Neuro-Symbolic Alignment Framework that bridges this separation by integrating literature-mined specialized phenotypical descriptions with the ontological structure used as reference. Specifically, we augment phenotype representations with automatically selected text fragments from massive corpus of descriptions mined from scientific literature (PubMed), overcoming the typical data scarcity of standard ontology definitions. We define a new embedding adaptation procedure whose fine-tuning approach is guided by a novel “Disease-Overlap” similarity measure, which prioritizes clinical co-occurrence of phenotypes over taxonomic distance, and optimizes the embedding space using AnglE Loss to mitigate gradient saturation. Extensive evaluations show that our approach significantly outperforms state-of-the-art baselines, including SapBERT, on both intrinsic semantic correlation and practical downstream tasks, including synthetic patient disease ranking and solving real cases stored in Phenopacket, where our model achieves x4 top-1 accuracy than the previous best model.",
    tags: ["Large Language Models", "Contrastive Learning", "Knowledge Graphs", "Representation Learning"],
    type: "conference",
    links: {
      arxiv: "https://doi.org/10.24963/ijcai.2026/760",
      pdf: "https://www.ijcai.org/proceedings/2026/0760.pdf",
    },
    featured: true,
    cvHighlights: [
      "Designed a neuro-symbolic alignment pipeline that fine-tunes biomedical language-model embeddings using literature-mined text, ontology structure, and contrastive learning.",
      "Achieved **4× top-1 disease-ranking accuracy** versus the previous best model on real Phenopacket cases.",
    ],
  },
  {
    id: "phenolinker",
    title: "PhenoLinker: Phenotype-gene link prediction and explanation using heterogeneous graph neural networks",
    authors: ["Jose L. Mellina-Andreu",  "Luis Bernal", "Antonio F Skarmeta", "Mina Ryten", "Sara Álvarez", "Alejandro Cisterna García", "Juan A Botía"],
    venue: "Artificial Intelligence in Medicine",
    year: 2025,
    abstract: "The association of a given human phenotype with a genetic variant remains a critical challenge in biomedical research. We present PhenoLinker, a novel graph-based system capable of associating a score to a phenotype-gene relationship by using heterogeneous information networks and a convolutional neural network-based model for graphs, which can provide an explanation for the predictions. Unlike previous approaches, PhenoLinker integrates gene and phenotype attributes, while maintaining explainability through Integrated Gradients. PhenoLinker consistently outperforms existing models in both retrospective and temporal validation tasks. This system can aid in the discovery of new associations and in understanding the consequences of human genetic variation.",
    tags: ["Graph Neural Networks", "Heterogeneous Graphs", "Explainable AI", "Link Prediction"],
    type: "journal",
    links: {
      arxiv: "https://www.sciencedirect.com/science/article/pii/S0933365725001125",
      code: "https://github.com/Mellandd/PhenoLinker",
    },
    featured: true,
    cvHighlights: [
      "Built an explainable heterogeneous GraphSAGE link-prediction system in PyTorch Geometric, combining BioBERT node features with Integrated Gradients.",
      "**Outperformed existing models** in retrospective and temporal validation; predictions contributed to real-world genetic diagnoses.",
    ],
  },
  {
    id: "deibo",
    title: "Data-driven interpretation of dimensions in an embedding language model based on a reference knowledge graph",
    authors: ["Jose L. Mellina-Andreu", "Alejandro Cisterna-García", "Juan A Botía"],
    venue: "Knowledge-Based Systems",
    year: 2025,
    abstract: "The growing use of language models in various applications has highlighted a significant challenge: the nature of numerical embeddings often leads to a lack of interpretability, making it difficult to retrieve the original significance of the text and the human interpretation from the resulting vectors. Current methods for representing text as embeddings fail to establish clear connections between these numerical representations and meaningful concepts within specific domains. This research addresses this gap by introducing a novel method for linking ontology classes with particular dimensions in an embedding space generated by a language model. By utilizing an encoder to transform text into embeddings and incorporating a knowledge graph, our approach reconnects vector dimensions with meaningful terms, thus enhancing interpretability. We evaluate the interpretability of different language models across various ontologies using a newly developed metric called the Area Under the Interpretability Curve (AUIC), demonstrating that our method achieves high interpretability scores. Our findings reveal that embeddings generated by domain-specific models correlate with specific ontology classes. Furthermore, we present a straightforward method for interpreting individual dimensions and illustrate its practical applications through specific case studies. This work contributes to advancing the interpretability of language model embeddings, offering a practical and intuitive bridge between abstract representations and structured domain knowledge, which can significantly enhance their applicability in fields such as biomedical research.",
    tags: ["Large Language Models", "Knowledge Graphs", "Explainability"],
    type: "journal",
    links: {
      arxiv: "https://www.sciencedirect.com/science/article/pii/S0950705125015461",
      code: "https://github.com/Mellandd/DEIBO",
    },
    featured: true,
  },
  {
    id: "long-covid",
    title: "Identifying risk factors and predicting long COVID in a Spanish cohort",
    authors: ["Antonio Guillén-Teruel", "Jose L. Mellina-Andreu", "Gabriel Reina", "Enrique González-Billalabeitia", "Ramón Rodriguez-Iborra", "José Palma", "Juan A Botía", "Alejandro Cisterna-García"],
    venue: "Scientific Reports",
    year: 2025,
    abstract: "Many studies have investigated symptoms, comorbidities, demographic factors, and vaccine effects in relation to long COVID (LC-19) across global populations. However, a number of these studies have shortcomings, such as inadequate LC-19 categorisation, lack of sex disaggregation, or a narrow focus on certain risk factors like symptoms or comorbidities alone. We address these gaps by investigating the demographic factors, comorbidities, and symptoms present during the acute phase of primary COVID-19 infection among patients with LC-19 and comparing them to typical non-Long COVID-19 patients. Additionally, we assess the impact of COVID-19 vaccination on these patients. Drawing on data from the Regional Health System of the Region of Murcia in southeastern Spain, our analysis includes comprehensive information from clinical and hospitalisation records, symptoms, and vaccination details of over 675126 patients across 10 hospitals. We calculated age and sex-adjusted odds ratios (AOR) to identify protective and risk factors for LC-19. Our findings reveal distinct symptomatology, comorbidity patterns, and demographic characteristics among patients with LC-19 versus those with typical non-Long COVID-19. Factors such as age, female sex (AOR = 1.39, adjusted p < 0.001), and symptoms like chest pain (AOR > 1.55, adjusted p < 0.001) or hyposmia (AOR > 1.5, adjusted p < 0.001) significantly increase the risk of developing LC-19. However, vaccination demonstrates a strong protective effect, with vaccinated individuals having a markedly lower risk (AOR = 0.10, adjusted p < 0.001), highlighting the importance of vaccination in reducing LC-19 susceptibility. Interestingly, symptoms and comorbidities show no significant differences when disaggregated by type of LC-19 patient. Vaccination before infection is the most important factor and notably decreases the likelihood of long COVID. Particularly, mRNA vaccines offer more protection against developing LC-19 than viral vector-based vaccines (AOR = 0.48). Additionally, we have developed a model to predict LC-19 that incorporates all studied risk factors, achieving a balanced accuracy of 73% and ROC-AUC of 0.80.",
    tags: ["Machine Learning", "Predictive Modeling", "Model Evaluation"],
    type: "journal",
    links: {
      arxiv: "https://www.nature.com/articles/s41598-025-94765-w",
      code: "https://provia.inf.um.es/longcovid",
      pdf: "https://www.nature.com/articles/s41598-025-94765-w.pdf"
    },
    featured: true,
  },
  {
    id: "go3",
    title: "GO3: A fast and lightweight library for semantic similarity of GO terms and genes",
    authors: ["Jose L. Mellina-Andreu", "Alejandro Cisterna-García", "Juan A Botía"],
    venue: "SoftwareX, 35, 102755",
    year: 2026,
    abstract: "Motivation: Calculation of semantic similarity of Gene Ontology (GO) term subsets is a fundamental task in functional genomics, comparative studies, and biomedical data integration. Existing tools, primarily in Python or R, often face severe limitations in performance when scaling to large annotation datasets. Results: We present go3, the first high-performance, Python-compatible library written in Rust that supports multiple semantic similarity metrics for GO terms and genes. go3 supports both pairwise and batch computations, optimized using Rust’s parallelism and memory safety. Compared to GOATOOLS, the state of the art, it achieves up to 5x speedup and 25x lower memory footprint when loading the GO ontology and gene annotations, and up to x 10 3 speedup when calculating semantic similarities between genes, while preserving output compatibility. Availability and implementation: go3 is implemented in Rust and available through Python 3. It is accessible in GitHub: (https://github.com/Mellandd/GO3).",
    tags: ["Python", "Rust", "High-Performance Computing", "Research Software"],
    type: "journal",
    links: {
      arxiv: "https://www.sciencedirect.com/science/article/pii/S2352711026002475",
      code: "https://github.com/Mellandd/GO3",
    },
  },
  {
    id: "coexp",
    title: "Multi-Network Co-expression Analysis Enhances Biological Insights from Single-Cell Gene Expression",
    authors: ["Alicia Gómez-Pascual", "Araks Martirosyan", "Katja Hebestreit", "Andrew Kottick", "Michelle Mighdoll", "Victor Hanson-Smith", "Jose L. Mellina-Andreu", "Alejandro Cisterna", "Matthew G. Holt", "Grant Belgard", "Sebastian Guelfi", "Juan A. Botía"],
    venue: "Interdisciplinary Sciences: Computational Life Sciences ",
    year: 2026,
    abstract: "With the advent of single-cell and single-nucleus RNA sequencing (sc/snRNA-seq), we can build cell-type-specific gene co-expression networks (GCNs). However, the high sparsity of scRNA-seq data limits GCN construction. We present scCoExpNets, a framework to create and annotate single-cell GCNs. For each cell-type cluster, scCoExpNets generates an initial GCN (T0) from its expression matrix. To reduce sparsity, pseudo-cells are created and used to build an alternative GCN (T1). This process is repeated through several iterations, thus creating multiple matrices and multiple GCNs for the same cell type. scCoExpNets was applied to an snRNA-seq dataset from the substantia nigra pars compacta (SNpc) from post-mortem samples of 13 controls and 14 Parkinson’s disease (PD) cases. Thanks to the creation of multiple GCNs for each cell type cluster, scCoExpNets detected that 95.84% of the T0 modules change their gene composition after sparsity reduction. In consequence, new biological annotations emerge, including 183 Ti GO subgraphs not detected at previous iterations, 159 GO subgraphs that expanded, and 157 GO subgraphs that specialized T0 GO subgraphs. Finally, we showcase the capabilities of scCoExpNets to detect a well-maintained dopaminergic module enriched with ferroptosis suppressors (Padj<0.004), which was replicated in two independent SNpc datasets (3.39 and 12.17 Z-summary score). The scCoExpNets R package and the GCNs created for all cell types are available on GitHub.",
    tags: ["Network Analysis", "Graph-Based Methods", "Research Software"],
    type: "journal",
    links: {
      arxiv: "https://link.springer.com/article/10.1007/s12539-025-00806-3",
      code: "https://github.com/aliciagp/scCoExpNets",
      pdf: "https://link.springer.com/content/pdf/10.1007/s12539-025-00806-3.pdf",
    },
  },
];

export const allTags = Array.from(new Set(papers.flatMap((p) => p.tags))).sort();

export const allTypes: PaperType[] = ["journal", "conference", "preprint", "poster", "talk"];
