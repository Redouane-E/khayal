"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

interface DownloadButtonProps {
  jobId: string;
}

export function DownloadButton({ jobId }: DownloadButtonProps) {
  return (
    <Button asChild className="w-full gap-2">
      <a href={`/api/download/${jobId}`} download>
        <Download className="h-4 w-4" />
        Download MP4
      </a>
    </Button>
  );
}
