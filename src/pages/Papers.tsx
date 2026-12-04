import { useState, useMemo, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { SectionWrapper } from "@/components/SectionWrapper";
import { PaperCard } from "@/components/PaperCard";
import { papers, allTags, allTypes, PaperType } from "@/data/papers";

const typeLabels: Record<PaperType, string> = {
  journal: "Journal",
  conference: "Conference",
  preprint: "Preprint",
  poster: "Poster",
  talk: "Talk",
};

const Papers = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedTags, setSelectedTags] = useState<string[]>(() =>
    new URLSearchParams(location.search).getAll("tag").filter((t) => allTags.includes(t)),
  );
  const [selectedTypes, setSelectedTypes] = useState<PaperType[]>([]);
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [allTopics, setAllTopics] = useState(false);

  // Keep the chosen topics in the address, so a filtered list can be linked.
  useEffect(() => {
    const next = new URLSearchParams();
    selectedTags.forEach((t) => next.append("tag", t));
    const search = next.toString() ? `?${next}` : "";
    if (search !== location.search) {
      navigate({ search, hash: location.hash }, { replace: true, preventScrollReset: true });
    }
  }, [selectedTags, navigate, location.search, location.hash]);

  const filteredPapers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return papers.filter((paper) => {
      const matchesTags = selectedTags.length === 0 || selectedTags.some((tag) => paper.tags.includes(tag));
      const matchesTypes = selectedTypes.length === 0 || selectedTypes.includes(paper.type);
      const matchesQuery =
        q === "" ||
        [paper.title, paper.venue, paper.authors.join(" "), paper.tags.join(" "), paper.abstract]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return matchesTags && matchesTypes && matchesQuery;
    });
  }, [selectedTags, selectedTypes, query]);

  const years = useMemo(
    () => Array.from(new Set(filteredPapers.map((p) => p.year))).sort((a, b) => b - a),
    [filteredPapers],
  );

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const toggleType = (type: PaperType) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const hasFilters = selectedTags.length > 0 || selectedTypes.length > 0 || query.trim() !== "";
  const clearFilters = () => {
    setSelectedTags([]);
    setSelectedTypes([]);
    setQuery("");
  };

  const countFor = (tag: string) => papers.filter((p) => p.tags.includes(tag)).length;
  const typesInUse = allTypes.filter((type) => papers.some((p) => p.type === type));

  return (
    <div className="page">
      <div className="container">
        <SectionWrapper className="page-head">
          <h1>Publications</h1>
          <p className="lead">
            Research on language models, graph neural networks, representation learning, explainability, and
            predictive systems.
          </p>
        </SectionWrapper>

        <div className="with-rail">
          <aside className="with-rail__rail filters" data-open={filtersOpen} aria-label="Filter publications">
            <div className="search">
              <label htmlFor="paper-search">Search</label>
              <input
                id="paper-search"
                name="q"
                type="search"
                autoComplete="off"
                placeholder="Title, author, venue or method"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="btn btn--quiet filters__toggle"
              aria-expanded={filtersOpen}
              aria-controls="paper-filters"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              <SlidersHorizontal aria-hidden="true" />
              {filtersOpen ? "Hide filters" : "Filter by topic and type"}
            </button>

            <div className="filters__body filters" id="paper-filters">
              <fieldset>
                <legend>Topic</legend>
                <div className="filters__chips">
                  {allTags
                    .filter((tag) => allTopics || countFor(tag) > 1 || selectedTags.includes(tag))
                    .map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="chip"
                      aria-pressed={selectedTags.includes(tag)}
                      onClick={() => toggleTag(tag)}
                    >
                      {tag}
                      <span className="chip__count">{countFor(tag)}</span>
                    </button>
                  ))}
                </div>
                {allTags.some((tag) => countFor(tag) <= 1 && !selectedTags.includes(tag)) && (
                  <button
                    type="button"
                    className="clear more-topics"
                    aria-expanded={allTopics}
                    onClick={() => setAllTopics((open) => !open)}
                  >
                    {allTopics ? "Fewer topics" : "More topics"}
                  </button>
                )}
              </fieldset>

              <fieldset>
                <legend>Type</legend>
                <div className="filters__chips">
                  {typesInUse.map((type) => (
                    <button
                      key={type}
                      type="button"
                      className="chip"
                      aria-pressed={selectedTypes.includes(type)}
                      onClick={() => toggleType(type)}
                    >
                      {typeLabels[type]}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
          </aside>

          <div className="with-rail__main">
            <div className="results-bar">
              <p role="status">
                Showing {filteredPapers.length} of {papers.length} publications
              </p>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="clear">
                  Clear filters
                </button>
              )}
            </div>

            {years.map((year) => (
              <section key={year} className="year-group" aria-labelledby={`year-${year}`}>
                <h2 className="year-group__label" id={`year-${year}`}>
                  {year}
                </h2>
                <ul className="papers">
                  {filteredPapers
                    .filter((paper) => paper.year === year)
                    .map((paper) => (
                      <li key={paper.id}>
                        <PaperCard paper={paper} onTagSelect={(tag) => setSelectedTags([tag])} />
                      </li>
                    ))}
                </ul>
              </section>
            ))}

            {filteredPapers.length === 0 && (
              <div className="empty">
                <p>No papers match the selected filters.</p>
                <button type="button" className="btn btn--quiet" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Papers;
