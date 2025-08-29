import { Button } from "@/components/ui/button";
import { Anchor, Target, Trophy } from "lucide-react";
import { Level } from "@/pages/Index";

interface LevelSelectorProps {
  selectedLevel: Level;
  onLevelChange: (level: Level) => void;
}

export const LevelSelector = ({ selectedLevel, onLevelChange }: LevelSelectorProps) => {
  const levels = [
    {
      id: "novice" as Level,
      name: "Novato",
      icon: <Anchor className="w-5 h-5" />,
      difficulty: "Básico",
      color: "bg-ocean-light"
    },
    {
      id: "adventurer" as Level,
      name: "Aventureiro", 
      icon: <Target className="w-5 h-5" />,
      difficulty: "Intermediário",
      color: "bg-ocean-primary"
    },
    {
      id: "master" as Level,
      name: "Mestre",
      icon: <Trophy className="w-5 h-5" />,
      difficulty: "Avançado",
      color: "bg-ocean-deep"
    }
  ];

  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {levels.map((level) => (
        <Button
          key={level.id}
          variant={selectedLevel === level.id ? "default" : "outline"}
          size="lg"
          onClick={() => onLevelChange(level.id)}
          className={`
            flex flex-col items-center gap-2 h-auto py-4 px-6 min-w-[140px]
            transition-all duration-300 hover:scale-105
            ${selectedLevel === level.id 
              ? "ocean-gradient text-white shadow-lg" 
              : "hover:bg-secondary/50"
            }
          `}
        >
          <div className="flex items-center gap-2">
            {level.icon}
            <span className="font-semibold">{level.name}</span>
          </div>
          <span className="text-xs opacity-75">{level.difficulty}</span>
        </Button>
      ))}
    </div>
  );
};