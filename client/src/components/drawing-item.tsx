import { FileText, Download, Eye, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { StatusBadge } from "./status-badge";

interface DrawingItemProps {
  id: string;
  name: string;
  revision: string;
  uploadDate: Date;
  uploadedBy: string;
  status: "pending" | "reviewed" | "approved" | "rejected";
  issuesCount?: number;
  onView?: () => void;
  onDownload?: () => void;
}

export function DrawingItem({
  id,
  name,
  revision,
  uploadDate,
  uploadedBy,
  status,
  issuesCount = 0,
  onView,
  onDownload,
}: DrawingItemProps) {
  return (
    <div
      className="flex items-center gap-4 p-4 border rounded-md hover-elevate"
      data-testid={`drawing-item-${id}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-muted">
        <FileText className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium truncate">{name}</h4>
          <span className="text-xs text-muted-foreground">Rev {revision}</span>
        </div>
        <div className="flex items-center gap-4 mt-1">
          <p className="text-xs text-muted-foreground">
            Uploaded {format(uploadDate, "MMM d, yyyy")} by {uploadedBy}
          </p>
          {issuesCount > 0 && (
            <div className="flex items-center gap-1 text-xs text-yellow-600 dark:text-yellow-500">
              <AlertCircle className="h-3 w-3" />
              <span>{issuesCount} issues</span>
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge status={status} />
        <Button
          variant="ghost"
          size="icon"
          onClick={onView}
          data-testid={`button-view-drawing-${id}`}
        >
          <Eye className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDownload}
          data-testid={`button-download-drawing-${id}`}
        >
          <Download className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
