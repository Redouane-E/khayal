import type { Scene } from "@my-video/core";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SceneCard } from "./scene-card";

interface SceneListProps {
  scenes: Scene[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

export function SceneList({ scenes, selectedIndex, onSelect }: SceneListProps) {
  return (
    <ScrollArea className="h-full">
      <div className="space-y-2 p-2">
        {scenes.map((scene, i) => (
          <SceneCard
            key={scene.id ?? i}
            scene={scene}
            index={i}
            selected={i === selectedIndex}
            onClick={() => onSelect(i)}
          />
        ))}
      </div>
    </ScrollArea>
  );
}
