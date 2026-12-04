// Generates the LaTeX sections of the academic CV (cv/academic.tex) from the
// website's data in src/data and the CV-only content in cv/academic.ts.
//   npm run cv:build   (generates, compiles, copies the PDF to public/cv.pdf)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { profile } from "../src/data/profile.ts";
import { papers, type Paper } from "../src/data/papers.ts";
import { projects } from "../src/data/projects.ts";
import { reviewingActivities, conferenceParticipations } from "../src/data/activities.ts";
import { courses } from "../src/data/teaching.ts";
import { academicCv, type AcademicEntry } from "./academic.ts";

const outputDirectory = join(dirname(fileURLToPath(import.meta.url)), "sections-academic");
mkdirSync(outputDirectory, { recursive: true });

// ── LaTeX helpers ──────────────────────────────────────────────────────────

function tex(value: string): string {
  return value
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/[&%$#_{}]/g, (character) => `\\${character}`)
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/—/g, "---")
    .replace(/–/g, "--")
    .replace(/×/g, "\\ensuremath{\\times}");
}

function href(url: string, label: string): string {
  return `\\href{${url.replace(/[%#&_]/g, (c) => `\\${c}`)}}{${label}}`;
}

function entry(when: string, body: string): string {
  return `\\cventry{${when}}{${body}}`;
}

function entryBody(item: AcademicEntry): string {
  // Link only the institution's name, the first part of "where".
  const [head, ...tail] = item.where.split(", ");
  const where = [item.url ? href(item.url, tex(head)) : tex(head), ...tail.map(tex)].join(", ");
  return [`\\what{${tex(item.title)}}, ${where}`, ...item.notes.map((note) => `\\note{${tex(note)}}`)].join("\\\\\n");
}

// ── Publications ───────────────────────────────────────────────────────────

const normalize = (name: string) =>
  name.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
const ownNames = new Set(profile.publicationNames.map(normalize));
const isOwn = (author: string) => ownNames.has(normalize(author));

const journals = papers.filter((p) => p.type === "journal").sort((a, b) => b.year - a.year);
const conferences = papers.filter((p) => p.type === "conference").sort((a, b) => b.year - a.year);
const label = new Map<string, string>([
  ...journals.map((p, i) => [p.id, `J${i + 1}`] as [string, string]),
  ...conferences.map((p, i) => [p.id, `C${i + 1}`] as [string, string]),
]);

function articleLink(paper: Paper): string | undefined {
  const url = paper.links.arxiv && paper.links.arxiv !== "#" ? paper.links.arxiv : undefined;
  if (!url) return undefined;
  return url.includes("doi.org/") ? href(url, `doi:${tex(url.split("doi.org/")[1])}`) : href(url, "article");
}

function publication(paper: Paper): string {
  const authors = paper.authors.map((a) => (isOwn(a) ? `\\me{${tex(a)}}` : tex(a))).join(", ");
  const links = [
    articleLink(paper),
    paper.links.code && paper.links.code !== "#"
      ? href(paper.links.code, paper.links.code.includes("github.com") ? "code" : "tool")
      : undefined,
  ].filter(Boolean);
  const note = academicCv.contribution[paper.id];
  return [
    `\\Needspace{5\\baselineskip}\\item[{[${label.get(paper.id)}]}] \\pubtitle{${tex(paper.title)}}\\\\`,
    `${authors}\\\\`,
    `\\textit{${tex(paper.venue.trim())}}, ${paper.year}.${links.length ? ` \\links{${links.join("\\enspace ")}}` : ""}`,
    note ? `\\\\\\note{${isOwn(paper.authors[0]) ? "First author. " : "Co-author. "}${tex(note)}}` : "",
  ].join("\n");
}

function generatePublications(): string {
  const first = papers.filter((p) => isOwn(p.authors[0])).length;
  const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  return [
    "\\section{Publications}",
    `\\cvline{${papers.length} peer-reviewed publications (${count(journals.length, "journal article")}, ${count(conferences.length, "conference paper")}), ${first} as first author. Own name in bold. Full record on ${href(profile.social.scholar, "Google Scholar")}.}`,
    "\\subsection{Conference proceedings}",
    "\\begin{publist}",
    ...conferences.map(publication),
    "\\end{publist}",
    "\\subsection{Journal articles}",
    "\\begin{publist}",
    ...journals.map(publication),
    "\\end{publist}",
  ].join("\n");
}

// ── Sections ───────────────────────────────────────────────────────────────

function generateMetadata(): string {
  return [
    "\\hypersetup{",
    `  pdftitle={Curriculum Vitae, ${tex(profile.name)}},`,
    `  pdfauthor={${tex(profile.name)}},`,
    "  pdfsubject={Academic curriculum vitae},",
    `  pdfkeywords={${academicCv.interests.map(tex).join(", ")}},`,
    "  pdfdisplaydoctitle=true",
    "}",
    `\\newcommand{\\cvname}{${tex(profile.name)}}`,
    `\\newcommand{\\cvupdated}{${new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })}}`,
  ].join("\n");
}

function generateHeader(): string {
  const website = profile.social.website.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const github = profile.social.github.replace(/^https?:\/\//, "");
  return [
    `\\cvheader{${tex(profile.name)}}`,
    `{${tex(academicCv.position)}\\\\ ${academicCv.affiliation.map(tex).join("\\\\ ")}}`,
    `{${href(`mailto:${profile.social.email}`, tex(profile.social.email))}\\\\ ${href(profile.social.website, tex(website))}\\\\ ${href(profile.social.scholar, "Google Scholar")}\\enspace${href(profile.social.github, tex(github))}${profile.social.orcid ? `\\\\ ORCID ${href(profile.social.orcid, tex(profile.social.orcid.replace("https://orcid.org/", "")))}` : ""}}`,
  ].join("\n");
}

function generateResearch(): string {
  return [
    "\\section{Research}",
    `\\cvline{${tex(academicCv.research)}}`,
    `\\cvline{\\what{Interests:} ${academicCv.interests.map((t, i) => tex(i ? t[0].toLowerCase() + t.slice(1) : t)).join(", ")}.}`,
  ].join("\n");
}

function generateEducation(): string {
  return [
    "\\section{Education}",
    ...academicCv.education.map((edu) => {
      const lines = [`\\what{${tex(edu.degree)}}, ${tex(edu.institution)}`];
      if (edu.thesisTitle) lines.push(`Thesis: \\textit{${tex(edu.thesisTitle)}}`);
      if (edu.supervisors) lines.push(`Supervisors: ${tex(edu.supervisors)}`);
      lines.push(...edu.notes.map((note) => `\\note{${tex(note)}}`));
      return entry(tex(edu.years), lines.join("\\\\\n"));
    }),
  ].join("\n");
}

function generatePositions(): string {
  return [
    "\\section{Academic positions}",
    ...academicCv.positions.map((item) => entry(tex(item.years), entryBody(item))),
    "\\section{Research stays}",
    ...academicCv.stays.map((item) => entry(tex(item.years), entryBody(item))),
  ].join("\n");
}

function generateTalks(): string {
  return [
    "\\section{Conference contributions}",
    ...conferenceParticipations.map((conf) => {
      const paperId = academicCv.presented[conf.id];
      const of = paperId && label.has(paperId) ? ` of [${label.get(paperId)}]` : "";
      const short = conf.shortName?.replace(conf.role, "").trim();
      const name = short && short !== conf.name ? `${tex(short)}, ` : "";
      return entry(
        String(conf.year),
        [`\\what{${tex(conf.role)}${of}}, ${name}${conf.location ? tex(conf.location) : ""}`, `\\note{${tex(conf.name)}}`].join("\\\\\n")
      );
    }),
  ].join("\n");
}

function generateProjects(): string {
  const funded = projects.filter((p) => p.funding && p.role);
  return [
    "\\section{Research projects}",
    ...funded.map((project) => {
      const [code, ...rest] = project.title.split(":");
      const lines = [`\\what{${tex(code)}}: ${tex(rest.join(":").trim())}`];
      const facts = [
        project.role && `Role: ${tex(project.role)}`,
        project.funding?.includes("Ministry")
          ? `Funded by the ${tex(project.funding)}`
          : project.funding && `University--industry R\\&D contract with ${tex(project.funding.replace(/\.$/, ""))}`,
        project.partners && `Partners: ${tex(project.partners.join(" and "))}`,
      ].filter(Boolean);
      lines.push(`\\note{${facts.join(". ")}.}`);
      return entry(project.duration ? tex(project.duration) : "", lines.join("\\\\\n"));
    }),
    "\\section{Research software}",
    ...academicCv.software.map((tool) =>
      entry(
        label.has(tool.paperId) ? `[${label.get(tool.paperId)}]` : "",
        `\\what{${href(tool.url, tex(tool.name))}}. ${tex(tool.description)}`
      )
    ),
  ].join("\n");
}

function generateTeaching(): string {
  const byYear = [...new Set(courses.map((c) => c.year))].sort((a, b) => b - a);
  return [
    "\\section{Teaching}",
    `\\cvline{\\what{Teaching Assistant}, University of Murcia. Practical and laboratory sessions in ${courses.length} courses.}`,
    ...byYear.map((year) =>
      entry(
        String(year),
        courses
          .filter((c) => c.year === year)
          .map((c) => `${tex(c.title)} \\textcolor{muted}{(${tex(c.code)}, ${tex(c.semester.toLowerCase())})}`)
          .join("\\\\\n")
      )
    ),
  ].join("\n");
}

function generateService(): string {
  const byKind = (kind: "conference" | "journal") => reviewingActivities.filter((r) => r.kind === kind);
  const rows = [
    ...byKind("conference").map((r) => entry(r.years.join(", "), `\\what{${tex(r.role)}}, ${tex(r.venue)}`)),
    ...byKind("journal").map((r) => entry(r.years.join(", "), `\\what{${tex(r.role)}}, \\textit{${tex(r.shortName ?? r.venue)}}${r.shortName ? ` (${tex(r.venue.split(", ").slice(1).join(", "))})` : ""}`)),
  ];
  return ["\\section{Academic service}", ...rows].join("\n");
}

function generateSkills(): string {
  return [
    "\\section{Skills and languages}",
    ...academicCv.skills.map((group) => entry(tex(group.area), group.items.map(tex).join(", "))),
    entry("Languages", profile.languages.map((l) => `${tex(l.language)} \\textcolor{muted}{(${tex(l.level.toLowerCase())})}`).join(", ")),
  ].join("\n");
}

const sections: Record<string, () => string> = {
  metadata: generateMetadata,
  header: generateHeader,
  research: generateResearch,
  education: generateEducation,
  positions: generatePositions,
  publications: generatePublications,
  talks: generateTalks,
  projects: generateProjects,
  teaching: generateTeaching,
  service: generateService,
  skills: generateSkills,
};

for (const [name, generate] of Object.entries(sections)) {
  const path = join(outputDirectory, `${name}.tex`);
  writeFileSync(path, `${generate()}\n`);
  console.log(`wrote ${path}`);
}
console.log("Academic CV sections generated.");
