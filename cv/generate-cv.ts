import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile as generalProfile } from "../src/data/profile.ts";
import { bioinformaticsProfile, biomedicalProjects } from "./bioinformatics.ts";
import { academicProfile, academicContributions, academicPublicationNotes } from "./academic.ts";
import { papers, type Paper } from "../src/data/papers.ts";
import { projects } from "../src/data/projects.ts";
import { reviewingActivities, conferenceParticipations } from "../src/data/activities.ts";
import { courses } from "../src/data/teaching.ts";

const currentDirectory = dirname(fileURLToPath(import.meta.url));
const bioinformatics = process.argv.includes("--bioinformatics");
const academic = process.argv.includes("--academic");
if (bioinformatics && academic) throw new Error("Choose one CV variant per invocation.");
const variant = academic ? "Academic" : bioinformatics ? "Bioinformatics" : "Industry";
const profile = academic ? academicProfile : bioinformatics ? bioinformaticsProfile : generalProfile;
const outputDirectory = join(currentDirectory, academic ? "sections-academic" : bioinformatics ? "sections-bioinformatics" : "sections");
mkdirSync(outputDirectory, { recursive: true });

function escapeLatex(value: string): string {
  return value
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/[&%$#_{}]/g, (character) => `\\${character}`)
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/—/g, "---")
    .replace(/–/g, "--")
    .replace(/·/g, "\\textbullet{}")
    .replace(/×/g, "\\ensuremath{\\times}");
}

function richText(value: string): string {
  return value
    .split(/(\*\*.*?\*\*)/g)
    .filter(Boolean)
    .map((fragment) =>
      fragment.startsWith("**") && fragment.endsWith("**")
        ? `\\textbf{${escapeLatex(fragment.slice(2, -2))}}`
        : escapeLatex(fragment)
    )
    .join("");
}

function link(url: string, label: string): string {
  return `\\href{${escapeLatex(url)}}{${escapeLatex(label)}}`;
}

function itemize(items: string[]): string {
  return [
    "\\begin{itemize}",
    ...items.map((item) => `  \\item ${richText(item)}`),
    "\\end{itemize}",
  ].join("\n");
}

function paperLinks(paper: Paper): string {
  const links: string[] = [];
  if (paper.links.arxiv && paper.links.arxiv !== "#") {
    links.push(link(paper.links.arxiv, "Paper"));
  } else if (paper.links.pdf) {
    links.push(link(paper.links.pdf, "Paper"));
  }
  if (paper.links.code && paper.links.code !== "#") {
    links.push(link(paper.links.code, paper.id === "long-covid" ? "Tool" : "Code"));
  }
  return links.map((entry) => `[${entry}]`).join(" ");
}

function requiredPaper(id: string): Paper {
  const paper = papers.find((candidate) => candidate.id === id);
  if (!paper) throw new Error(`Missing paper data for ${id}`);
  return paper;
}

function generateMetadata(): string {
  return [
    `\\newcommand{\\cvname}{${escapeLatex(profile.name)}}`,
    "\\hypersetup{",
    `  pdftitle={${variant} CV - ${escapeLatex(profile.name)}},`,
    `  pdfauthor={${escapeLatex(profile.name)}},`,
    `  pdfsubject={${academic ? "Academic research in interpretable machine learning and representation learning" : bioinformatics ? "Bioinformatics and biomedical machine learning" : "Machine learning research engineering"} curriculum vitae},`,
    `  pdfkeywords={${escapeLatex(profile.skills.flatMap((group) => group.skills).join(", "))}},`,
    "  pdfcreator={LaTeX with Tectonic},",
    "  pdfdisplaydoctitle=true",
    "}",
  ].join("\n");
}

function generateHeader(): string {
  if (bioinformatics || academic) {
    return [
      `{\\fontsize{24}{27}\\selectfont\\bfseries ${escapeLatex(profile.name)}}\\par`,
      `{\\large\\color{accent} ${escapeLatex(profile.cv.industryTitle)}}\\par`,
      `{\\small Murcia, Spain | ${link(`mailto:${profile.social.email}`, profile.social.email)}}\\par`,
      `{\\small ${link(profile.social.linkedin, "linkedin.com/in/jose-luis-mellina")} | ${link(profile.social.github, "github.com/Mellandd")} | ${link(profile.social.website, "Portfolio")} | ${link(profile.social.scholar, "Google Scholar")}}\\par`,
    ].join("\n");
  }
  const contacts = [
    "Murcia, Spain",
    link(`mailto:${profile.social.email}`, profile.social.email),
    link(profile.social.website, "Portfolio"),
    link(profile.social.github, "GitHub"),
    link(profile.social.linkedin, "LinkedIn"),
  ];

  return [
    "\\noindent{\\color{accent}\\rule{4pt}{2.05cm}}\\hspace{0.7em}%",
    "\\begin{minipage}[b]{\\dimexpr\\linewidth-4pt-0.7em\\relax}",
    `{\\fontsize{27}{29}\\selectfont\\bfseries\\color{ink} ${escapeLatex(profile.name)}}\\\\[3pt]`,
    `{\\large\\bfseries\\color{accent} ${escapeLatex(profile.cv.industryTitle)}}\\\\[8pt]`,
    `\\contactbar{${contacts.join("\\quad\\textcolor{rule}{|}\\quad ")}}`,
    "\\end{minipage}",
    "\\vspace{0.35em}",
  ].join("\n");
}

function generateSummary(): string {
  return `\\profilebox{${escapeLatex(profile.cv.summary)}}`;
}

function generateSkills(): string {
  return [
    "\\section{Core Skills}",
    ...profile.skills.map(
      (group) =>
        `\\cvskill{${escapeLatex(group.area)}}{${group.skills.map(escapeLatex).join(" \\textbullet{} ")}}`
    ),
  ].join("\n");
}

function generateExperience(): string {
  const lines = [`\\section{${academic ? "Research Experience" : "Experience"}}`];
  for (const experience of profile.experience) {
    const organization = experience.url
      ? link(experience.url, experience.organization)
      : escapeLatex(experience.organization);
    lines.push(
      `\\experienceentry{${escapeLatex(experience.role)}}{${escapeLatex(experience.years)}}{${organization}}{${escapeLatex(experience.location)}}{%
${itemize(experience.highlights)}
}`
    );
  }
  return lines.join("\n");
}

function generateImpact(): string {
  if (academic) {
    return [
      "\\section{Selected Scientific Contributions}",
      ...academicContributions.map((entry) =>
        `\\contributionentry{${escapeLatex(entry.title)}}{${escapeLatex(entry.description)}}`
      ),
    ].join("\n");
  }
  if (bioinformatics) {
    const lines = ["\\section{Selected Research Projects}"];
    biomedicalProjects.forEach((project, index) => {
      if (index === 2) lines.push("\\newpage", "\\section{Selected Research Projects (continued)}");
      lines.push(`\\impactentry{${escapeLatex(project.title)}}{${escapeLatex(project.topics)}}{${paperLinks(requiredPaper(project.paperId))}}{%\n${itemize(project.highlights)}\n}`);
    });
    return lines.join("\n");
  }
  const go3 = projects.find((project) => project.id === "go3-project");
  if (!go3?.cvHighlights) throw new Error("Missing GO3 CV highlights");

  const go3Paper = requiredPaper("go3");
  const selectedPapers = [
    requiredPaper("structure-aware-biomedical-embeddings"),
    requiredPaper("phenolinker"),
  ];

  const lines = ["\\section{Selected Technical Impact}"];
  lines.push(
    `\\impactentry{${escapeLatex(go3.title)}}{${go3.technologies.map(escapeLatex).join(" \\textbullet{} ")}}{${paperLinks(go3Paper)}}{%
${itemize(go3.cvHighlights)}
}`
  );
  lines.push("\\newpage", "\\section{Selected Technical Impact}");

  for (const paper of selectedPapers) {
    if (!paper.cvHighlights) throw new Error(`Missing CV highlights for ${paper.id}`);
    lines.push(
      `\\impactentry{${escapeLatex(paper.title)}}{${paper.tags.map(escapeLatex).join(" \\textbullet{} ")}}{${paperLinks(paper)}}{%
${itemize(paper.cvHighlights)}
}`
    );
  }
  return lines.join("\n");
}

function generateEducation(): string {
  const lines = ["\\section{Education}"];
  for (const education of profile.education) {
    const details = [education.institution, education.focus].filter(Boolean).join(", ");
    lines.push(
      `\\educationentry{${escapeLatex(education.degree)}}{${escapeLatex(education.years)}}{${escapeLatex(details)}}`
    );
  }
  lines.push(
    "\\noindent{\\small\\color{muted}M.Sc. thesis: 10/10; Computer Science and Mathematics capstones: 9.8/10 and 9.7/10, all awarded Highest Honours.}"
  );
  return lines.join("\n");
}

function generatePublications(): string {
  if (academic) {
    const ownNames = new Set(profile.publicationNames.map(normalizeAuthor));
    return [
      "\\section{Publications}",
      "Six peer-reviewed publications; four as first author. Author order follows each publication.\\par",
      ...Object.entries(academicPublicationNotes).map(([id, note]) => {
        const paper = requiredPaper(id);
        const authors = paper.authors.map((author) => ownNames.has(normalizeAuthor(author))
          ? `\\textbf{${escapeLatex(author)}}` : escapeLatex(author)).join(", ");
        return `\\academicpublication{${escapeLatex(paper.title)}}{${authors}}{${escapeLatex(paper.venue.trim())}, ${paper.year}}{${paperLinks(paper)}}{${escapeLatex(note)}}`;
      }),
      `\\noindent{\\small Full publication record: ${link(profile.social.scholar, "Google Scholar")}.}`,
    ].join("\n");
  }
  const selected = (bioinformatics ? [
    "structure-aware-biomedical-embeddings", "go3", "coexp", "phenolinker", "deibo", "long-covid",
  ] : [
    "structure-aware-biomedical-embeddings",
    "go3",
    "phenolinker",
    "deibo",
  ]).map(requiredPaper);

  return [
    `\\section{${bioinformatics ? "Publications" : "Selected Publications"}}`,
    ...selected.map(
      (paper) =>
        `\\publicationentry{${escapeLatex(paper.title)}}{${escapeLatex(paper.venue.trim())}, ${paper.year}${bioinformatics ? (generalProfile.publicationNames.includes(paper.authors[0]) ? " | First author" : " | Co-author") : ""}}{${paperLinks(paper)}}`
    ),
    `\\noindent{\\footnotesize\\color{muted}${bioinformatics ? "Six peer-reviewed publications; four as first author." : "Four first-author works selected from six peer-reviewed publications."} Full list on ${link(profile.social.scholar, "Google Scholar")}.}`,
  ].join("\n");
}

function normalizeAuthor(author: string): string {
  return author.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");
}

function generateResearchProjects(): string {
  const calm = projects.find((project) => project.id === "calm");
  const industry = projects.find((project) => project.id === "iarecgnn");
  const go3 = projects.find((project) => project.id === "go3-project");
  if (!calm || !industry || !go3?.links.github) throw new Error("Missing academic research project data");
  return [
    "\\section{Research Projects and Software}",
    `\\contributionentry{CALM | Researcher | ${escapeLatex(calm.duration ?? "")}}{Research on multimodal methods to detect and adapt to concept drift, evaluated in public-health scenarios. ${escapeLatex((calm.partners ?? []).join(" and "))}. Project funding: ${escapeLatex(calm.funding ?? "")}.}`,
    `\\contributionentry{IArecGNN | Researcher}{Inductive graph neural networks for recommendations involving previously unseen entities. University-industry research contract with ${escapeLatex((industry.funding ?? "").replace(/\.$/, ""))}.}`,
    `\\contributionentry{GO3 | Open-source research software}{Rust core and Python API for semantic similarity of GO terms and genes, using PyO3 and Rayon. Published benchmarks report 3.6--12.5\\ensuremath{\\times} faster loading and up to 25\\ensuremath{\\times} faster gene-level similarity against comparison tools. ${link(go3.links.github, "Code")}.}`,
  ].join("\n");
}

function generateAcademicService(): string {
  return [
    "\\section{Academic Service}",
    ...reviewingActivities.map((entry) =>
      `\\noindent\\textbf{${escapeLatex(entry.role)}} | ${escapeLatex(entry.venue)} | ${entry.years.join(", ")}\\par`
    ),
    "\\section{Conference Presentations and Participation}",
    ...conferenceParticipations.map((entry) =>
      `\\contributionentry{${escapeLatex(entry.shortName ?? entry.name)} | ${entry.year}}{${escapeLatex(entry.role)}${entry.location ? `; ${escapeLatex(entry.location)}` : ""}.}`
    ),
  ].join("\n");
}

function generateTeaching(): string {
  const teaching = generalProfile.experience.find((entry) => entry.role.startsWith("Teaching Assistant"));
  if (!teaching) throw new Error("Missing teaching appointment");
  return [
    "\\section{Teaching Experience}",
    `\\noindent\\textbf{Teaching Assistant} | ${escapeLatex(teaching.organization)} | ${escapeLatex(teaching.years)}\\par`,
    "Practical teaching in machine learning, deep learning, and knowledge representation.\\par",
    ...[2025, 2024].map((year) =>
      `\\noindent\\textbf{${year}:} ${courses.filter((course) => course.year === year).map((course) => escapeLatex(course.title)).join("; ")}.\\par`
    ),
  ].join("\n");
}

function generateAdditional(): string {
  const languages = profile.languages
    .map((entry) => `\\textbf{${escapeLatex(entry.language)}}: ${escapeLatex(entry.level)}`)
    .join("\\qquad");
  return ["\\section{Languages}", `\\noindent ${languages}`].join("\n");
}

const sections: Record<string, () => string> = {
  metadata: generateMetadata,
  header: generateHeader,
  profile: generateSummary,
  skills: generateSkills,
  experience: generateExperience,
  impact: generateImpact,
  education: generateEducation,
  papers: generatePublications,
  additional: generateAdditional,
  ...(academic ? {
    projects: generateResearchProjects,
    service: generateAcademicService,
    teaching: generateTeaching,
  } : {}),
};

for (const [name, generate] of Object.entries(sections)) {
  const path = join(outputDirectory, `${name}.tex`);
  writeFileSync(path, `${generate()}\n`);
  console.log(`wrote ${path}`);
}

console.log(`${variant} CV sections generated.`);
