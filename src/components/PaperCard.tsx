import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ExternalLink, Github, FileText } from "lucide-react";
import { Paper, PaperType } from "@/data/papers";
import { profile } from "@/data/profile";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface PaperCardProps {
  paper: Paper;
  /** Set the paper apart as the lead row of an index. */
  lead?: boolean;
  /** On the publications page a tag filters the list; elsewhere it links there. */
  onTagSelect?: (tag: string) => void;
}

const typeLabels: Record<PaperType, string> = {
  journal: "Journal",
  conference: "Conference",
  preprint: "Preprint",
  poster: "Poster",
  talk: "Talk",
};

const linkLabels: Record<PaperType, string> = {
  journal: "Paper",
  conference: "Paper",
  preprint: "Preprint",
  poster: "Abstract",
  talk: "Slides",
};

const isOwner = (author: string) => profile.publicationNames.includes(author);

export const PaperCard = ({ paper, lead = false, onTagSelect }: PaperCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const abstractId = `${paper.id}-abstract`;

  return (
    <article className={`paper ${lead ? "paper--lead" : ""}`} id={paper.id}>
      <p className="paper__year">
        <span className="paper__yr">{paper.year}</span>
        <span className="paper__type">{typeLabels[paper.type]}</span>
      </p>

      <div className="paper__main">
        <h3 className="paper__title">{paper.title}</h3>

        <p className="paper__authors">
          {paper.authors.map((author, i) => (
            <span key={author}>
              {isOwner(author) ? <strong>{author}</strong> : author}
              {i < paper.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>

        <p className="paper__venue">{paper.venue}</p>

        <ul className="tag-list" aria-label="Topics">
          {paper.tags.map((tag) => (
            <li key={tag}>
              {onTagSelect ? (
                <button type="button" className="tag-link" onClick={() => onTagSelect(tag)}>
                  {tag}
                </button>
              ) : (
                <Link className="tag-link" to={`/papers?tag=${encodeURIComponent(tag)}`}>
                  {tag}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <CollapsibleTrigger asChild>
            <button type="button" className="paper__toggle" aria-controls={abstractId}>
              {isOpen ? "Hide" : "Show"} abstract
              <ChevronDown aria-hidden="true" />
            </button>
          </CollapsibleTrigger>
          <CollapsibleContent id={abstractId} className="pt-3">
            <p className="paper__abstract">{paper.abstract}</p>
          </CollapsibleContent>
        </Collapsible>
      </div>

      <div className="paper__actions">
        {paper.links.pdf && (
          <a className="btn btn--quiet paper__link" href={paper.links.pdf} target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" />
            PDF
          </a>
        )}
        {paper.links.arxiv && (
          <a className="btn btn--quiet paper__link" href={paper.links.arxiv} target="_blank" rel="noopener noreferrer">
            <ExternalLink aria-hidden="true" />
            {linkLabels[paper.type]}
          </a>
        )}
        {paper.links.code && (
          <a className="btn btn--quiet paper__link" href={paper.links.code} target="_blank" rel="noopener noreferrer">
            <Github aria-hidden="true" />
            Code
          </a>
        )}
      </div>
    </article>
  );
};
