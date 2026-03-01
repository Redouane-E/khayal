import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Layout, Film } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Generation",
    description:
      "Describe your video in plain text. Claude generates structured scenes with titles, code blocks, lists, and more.",
  },
  {
    icon: Layout,
    title: "Visual Editor",
    description:
      "Browse scenes with live previews. Edit the project JSON directly with real-time Zod validation.",
  },
  {
    icon: Film,
    title: "MP4 Rendering",
    description:
      "Render to high-quality MP4 via Remotion. Download your video ready to share or publish.",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-16">
      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="border-border bg-card">
            <CardHeader>
              <feature.icon className="mb-2 h-8 w-8 text-primary" />
              <CardTitle className="text-lg">{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
