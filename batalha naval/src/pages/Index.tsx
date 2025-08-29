import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Anchor, Target, Waves, Trophy } from "lucide-react";
import { NavalBoard } from "@/components/NavalBoard";
import { LevelSelector } from "@/components/LevelSelector";

export type Level = "novice" | "adventurer" | "master";

const Index = () => {
  const [selectedLevel, setSelectedLevel] = useState<Level>("novice");

  const levelInfo = {
    novice: {
      title: "Nível Novato",
      description: "Posicionamento básico de 2 navios usando vetores bidimensionais",
      icon: <Anchor className="w-6 h-6" />,
      color: "ocean-light"
    },
    adventurer: {
      title: "Nível Aventureiro", 
      description: "Tabuleiro 10x10 com 4 navios incluindo posicionamentos diagonais",
      icon: <Target className="w-6 h-6" />,
      color: "ocean-primary"
    },
    master: {
      title: "Nível Mestre",
      description: "Habilidades especiais com padrões complexos (cone, cruz, octaedro)",
      icon: <Trophy className="w-6 h-6" />,
      color: "ocean-deep"
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-water-foam to-ocean-light p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Waves className="w-10 h-10 text-ocean-primary wave-animation" />
            <h1 className="text-4xl md:text-5xl font-bold ocean-gradient bg-clip-text text-transparent">
              Desafio Batalha Naval
            </h1>
            <Waves className="w-10 h-10 text-ocean-primary wave-animation" style={{ animationDelay: "1s" }} />
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Três níveis de complexidade progressiva utilizando vetores e matrizes
          </p>
        </header>

        {/* Level Selector */}
        <LevelSelector 
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
        />

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 mt-8">
          {/* Level Info Card */}
          <Card className="naval-shadow border-ocean-light/30">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg ocean-gradient text-white">
                  {levelInfo[selectedLevel].icon}
                </div>
                <div>
                  <CardTitle className="text-2xl">{levelInfo[selectedLevel].title}</CardTitle>
                  <CardDescription className="text-base">
                    {levelInfo[selectedLevel].description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedLevel === "novice" && (
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="outline">Objetivos</Badge>
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Posicionamento de 2 navios (vertical e horizontal)</li>
                      <li>• Utilização de vetores bidimensionais</li>
                      <li>• Exibição de coordenadas dos navios</li>
                    </ul>
                  </div>
                )}
                
                {selectedLevel === "adventurer" && (
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="outline">Novas Funcionalidades</Badge>
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Tabuleiro expandido para 10x10</li>
                      <li>• Posicionamento de 4 navios</li>
                      <li>• Navios posicionados na diagonal</li>
                      <li>• Exibição do tabuleiro completo</li>
                    </ul>
                  </div>
                )}
                
                {selectedLevel === "master" && (
                  <div className="space-y-3">
                    <h4 className="font-semibold flex items-center gap-2">
                      <Badge variant="outline">Habilidades Especiais</Badge>
                    </h4>
                    <ul className="space-y-2 text-sm">
                      <li>• Padrão Cone: Área triangular expandindo</li>
                      <li>• Padrão Cruz: Linhas perpendiculares</li>
                      <li>• Padrão Octaedro: Formato diamante</li>
                      <li>• Loops aninhados para preenchimento</li>
                    </ul>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Naval Board */}
          <Card className="naval-shadow border-ocean-light/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Tabuleiro de Batalha
              </CardTitle>
            </CardHeader>
            <CardContent>
              <NavalBoard level={selectedLevel} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;