import Link from "next/link";
import { Video } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Video className="h-5 w-5 text-primary" />
          <span>my-video</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/generate"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Generate
          </Link>
          <Link
            href="/project"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Editor
          </Link>
        </nav>
      </div>
    </header>
  );
}
