# Revisión del CV para bioinformática y farmacéuticas

Revisión: 22 de septiembre de 2026. Versión de candidatura en inglés:
`cv/bioinformatics.pdf`. Generación: `npm run cv:build:bio`.

## Posicionamiento

El conjunto de los seis artículos del repositorio tiene aplicación biomédica.
La denominación más precisa para abarcarlo es **bioinformática e IA biomédica**:
el artículo de long COVID corresponde a informática clínica, mientras que los
demás tratan genética humana, ontologías biomédicas, genómica funcional o
transcriptómica. DEIBO propone un método de IA general y lo evalúa en HPO y GO.

La versión adaptada presenta el perfil como **Machine Learning Researcher |
Bioinformatics & Biomedical AI**. Es una base para puestos de ML/AI Scientist,
Research Engineer y bioinformática con énfasis en modelos y software. La elección
final de título y orden de proyectos debe seguir la oferta concreta.

## Comprobación de publicaciones

| Trabajo | Relación con el sector y contribución que respalda | Fuente |
| --- | --- | --- |
| PhenoLinker (2025), primer autor | Asociaciones fenotipo-gen, grafos heterogéneos y explicaciones; evaluación retrospectiva y temporal y apoyo a diagnósticos genéticos. | [Artículo](https://www.sciencedirect.com/science/article/pii/S0933365725001125), [código](https://github.com/Mellandd/PhenoLinker) |
| GO3 (2026), primer autor | Similitud semántica de términos GO y genes para genómica funcional; biblioteca Rust/Python y cálculo paralelo. La versión publicada indica cargas 3,6–12,5 veces más rápidas y hasta 25 veces más velocidad a nivel de genes frente a herramientas comparadas. | [SoftwareX](https://www.sciencedirect.com/science/article/pii/S2352711026002475) |
| Structure-Aware Contrastive Learning (2026), primer autor | HPO, literatura PubMed y ranking de enfermedades. Tabla 3: top-1 de PubMedBERT pasa de 4,2 % a 17,5 %; top-5 llega a 34,1 %, en 6.556 casos de Phenopacket derivados de literatura. Son resultados de evaluación, no un despliegue diagnóstico. | [Actas](https://www.ijcai.org/proceedings/2026/760), [PDF](https://www.ijcai.org/proceedings/2026/0760.pdf) |
| DEIBO (2025), primer autor | Interpretación de dimensiones de embeddings mediante HPO y GO; evaluación de cuatro modelos y métrica AUIC. | [Knowledge-Based Systems](https://www.sciencedirect.com/science/article/pii/S0950705125015461) |
| scCoExpNets (2026), coautor | Redes de coexpresión single-cell/single-nucleus y aplicación a Parkinson. La declaración de contribuciones atribuye a José Luis análisis formal y revisión del manuscrito. Los coautores incluyen investigadores de Verge Genomics y The Bioinformatics CRO. | [Artículo y contribuciones](https://link.springer.com/article/10.1007/s12539-025-00806-3#author-information) |
| Long COVID (2025), coautor | Informática clínica y calculadora web de riesgo. La declaración de contribuciones atribuye a José Luis desarrollo web y revisión del manuscrito; no atribuye el entrenamiento del predictor ni el análisis epidemiológico. | [Artículo y contribuciones](https://www.nature.com/articles/s41598-025-94765-w#author-information) |

Se contrastaron las páginas editoriales, resúmenes, declaraciones de contribución
accesibles y las actas/PDF de IJCAI. No equivale a una auditoría de todos los
experimentos o del código de cada artículo. Las fechas de empleo, estancia,
docencia, titulaciones y notas se mantienen según los datos personales del
repositorio; no se han verificado de forma independiente.

## Decisiones de contenido

- Abrir con las aplicaciones biomédicas y las contribuciones técnicas, con HPO,
  GO, genética humana, biomedical NLP y GNNs en texto visible.
- Incluir las seis publicaciones y señalar primer autor o coautor. IJCAI ya
  dispone de actas publicadas: se actualizaron el estado y el enlace compartidos.
- Recuperar single-cell y long COVID en la experiencia, con atribuciones
  ajustadas a las declaraciones de los artículos.
- Presentar la coautoría con investigadores de empresas como colaboración de
  investigación, sin convertirla en empleo en esas empresas.
- Mantener las métricas de GO3 de la versión publicada. El abstract guardado en
  `src/data/papers.ts` contiene otras cifras (5×, 25× de memoria, 10³×) y parece
  corresponder a una versión anterior; el CV adaptado no utiliza esas cifras.
- La base disponible no acredita experiencia directa en drug discovery,
  validación de dianas, ADMET, ensayos clínicos, GxP, wet lab o pipelines de
  secuenciación. No se añaden como competencias. Tampoco se infiere dominio de
  Seurat/Scanpy únicamente por aparecer como coautor en single-cell.
- Conservar la versión general y el enlace actual de descarga de la web. La
  variante biomédica se genera aparte para candidaturas.

## Formato y ATS

Una columna, secciones convencionales en inglés, contacto en el cuerpo del
documento, fechas junto a cada puesto, fuentes incrustadas y texto seleccionable.
Sin tablas, iconos, gráficos, barras de nivel ni cajas de texto. Ligaduras comunes
desactivadas para conservar palabras como `first` o `fine-tuning` en la extracción.

Comprobaciones realizadas: PDF de dos páginas A4, extracción de texto con
`pdftotext` (normal y con conservación del diseño), secciones en el orden esperado,
seis publicaciones con cuatro etiquetas de primer autor, ausencia de caracteres
de ligadura o sustitución y texto dentro de los límites de página. Se revisaron
visualmente ambas páginas y se comprobó con `pdffonts` que las fuentes están
incrustadas y disponen de mapeo Unicode. La compilación terminó sin avisos de
desbordamiento de texto. El CV general también se recompiló correctamente.

Pasaron TypeScript y ESLint para los archivos de código modificados. Estas
comprobaciones no garantizan el comportamiento de todos los ATS ni sustituyen
la adaptación a los requisitos de cada oferta.

## Ajustes para ofertas concretas

- **ML/AI Scientist:** priorizar PhenoLinker y biomedical embeddings; conservar
  métricas, métodos y validación.
- **Bioinformatics / Computational Biology:** priorizar GO3, redes biológicas y
  la contribución de análisis formal en scCoExpNets.
- **Research Software Engineer:** priorizar la API Python/Rust, paralelismo,
  benchmarks y entrega de herramientas abiertas.

Si una oferta pide procesamiento de RNA-seq, análisis diferencial, cloud,
contenedores o workflows específicos, confirmar experiencia práctica antes de
incorporarlos al CV.
