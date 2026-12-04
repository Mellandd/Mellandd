import { Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";
import { publicAssetUrl } from "@/lib/public-assets";
import { cn } from "@/lib/utils";

interface CvActionsProps {
  className?: string;
  compact?: boolean;
}

export function CvActions({ className, compact = false }: CvActionsProps) {
  const cvUrl = publicAssetUrl(profile.cv.path);

  return (
    <div
      className={cn(
        "flex flex-wrap gap-3",
        compact ? "items-center" : "flex-col",
        className,
      )}
    >
      <a className="btn" href={cvUrl} download={profile.cv.downloadName}>
        <Download aria-hidden="true" />
        Download CV
      </a>
      <a className="btn btn--quiet" href={cvUrl} target="_blank" rel="noopener noreferrer">
        <ExternalLink aria-hidden="true" />
        View CV
      </a>
    </div>
  );
}
