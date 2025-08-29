import { useMemo } from "react";
import { Level } from "@/pages/Index";
import { Ship, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface NavalBoardProps {
  level: Level;
}

type CellType = "empty" | "ship" | "cone" | "cross" | "octahedron";

interface BoardCell {
  type: CellType;
  coordinates?: string;
  shipId?: number;
}

export const NavalBoard = ({ level }: NavalBoardProps) => {
  const { board, shipCoordinates, abilities } = useMemo(() => {
    if (level === "novice") {
      return generateNoviceBoard();
    } else if (level === "adventurer") {
      return generateAdventurerBoard();
    } else {
      return generateMasterBoard();
    }
  }, [level]);

  const getBoardSize = () => {
    return level === "novice" ? 5 : 10;
  };

  const getCellClassName = (cell: BoardCell) => {
    const baseClasses = "grid-cell aspect-square rounded-md border-2 flex items-center justify-center text-xs font-mono transition-all duration-300";
    
    switch (cell.type) {
      case "ship":
        return `${baseClasses} bg-ship-steel text-white border-ship-steel shadow-md`;
      case "cone":
        return `${baseClasses} bg-destructive/20 border-destructive/40 text-destructive-foreground`;
      case "cross":
        return `${baseClasses} bg-accent/20 border-accent/40 text-accent-foreground`;
      case "octahedron":
        return `${baseClasses} bg-primary/20 border-primary/40 text-primary-foreground`;
      default:
        return `${baseClasses} bg-water-foam border-ocean-light/30 hover:bg-ocean-light/10`;
    }
  };

  const renderCell = (cell: BoardCell, row: number, col: number) => (
    <div
      key={`${row}-${col}`}
      className={getCellClassName(cell)}
      title={cell.coordinates || `(${col}, ${row})`}
    >
      {cell.type === "ship" && <Ship className="w-3 h-3" />}
      {(cell.type === "cone" || cell.type === "cross" || cell.type === "octahedron") && (
        <Zap className="w-3 h-3" />
      )}
      {cell.type === "empty" && level === "adventurer" && "0"}
      {cell.type === "ship" && level === "adventurer" && "3"}
      {level === "master" && cell.type !== "ship" && (cell.type === "empty" ? "0" : "1")}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Board Grid */}
      <div 
        className="grid gap-1 mx-auto w-fit"
        style={{
          gridTemplateColumns: `repeat(${getBoardSize()}, minmax(0, 1fr))`,
        }}
      >
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => renderCell(cell, rowIndex, colIndex))
        )}
      </div>

      {/* Ship Coordinates Display */}
      {shipCoordinates.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold flex items-center gap-2">
            <Ship className="w-4 h-4" />
            Coordenadas dos Navios
          </h4>
          <div className="grid gap-2">
            {shipCoordinates.map((ship, index) => (
              <div key={index} className="flex flex-wrap gap-1">
                <Badge variant="outline" className="font-mono">
                  Navio {index + 1}:
                </Badge>
                {ship.map((coord, coordIndex) => (
                  <Badge key={coordIndex} variant="secondary" className="font-mono text-xs">
                    {coord}
                  </Badge>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Abilities Display for Master Level */}
      {abilities && abilities.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-semibold flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Habilidades Especiais
          </h4>
          <div className="grid gap-3">
            {abilities.map((ability, index) => (
              <div key={index} className="space-y-2">
                <Badge variant="outline" className="capitalize">
                  {ability.name}
                </Badge>
                <div className="grid gap-1 w-fit mx-auto" 
                     style={{ gridTemplateColumns: `repeat(${ability.pattern[0].length}, minmax(0, 1fr))` }}>
                  {ability.pattern.map((row, rowIndex) =>
                    row.map((cell, colIndex) => (
                      <div
                        key={`${rowIndex}-${colIndex}`}
                        className={`
                          w-6 h-6 rounded border text-xs flex items-center justify-center font-mono
                          ${cell === 1 
                            ? ability.name === "cone" 
                              ? "bg-destructive/20 border-destructive/40 text-destructive" 
                              : ability.name === "cross"
                              ? "bg-accent/20 border-accent/40 text-accent-foreground"
                              : "bg-primary/20 border-primary/40 text-primary"
                            : "bg-gray-100 border-gray-300 text-gray-500"
                          }
                        `}
                      >
                        {cell}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Board generation functions
function generateNoviceBoard() {
  const board: BoardCell[][] = Array(5).fill(null).map(() => 
    Array(5).fill(null).map(() => ({ type: "empty" as CellType }))
  );

  // Ship 1: Vertical (rows 1-3, col 1)
  const ship1Coords: string[] = [];
  for (let i = 1; i <= 3; i++) {
    board[i][1] = { type: "ship", shipId: 1, coordinates: `(1, ${i})` };
    ship1Coords.push(`(1, ${i})`);
  }

  // Ship 2: Horizontal (row 1, cols 3-4)
  const ship2Coords: string[] = [];
  for (let j = 3; j <= 4; j++) {
    board[1][j] = { type: "ship", shipId: 2, coordinates: `(${j}, 1)` };
    ship2Coords.push(`(${j}, 1)`);
  }

  return {
    board,
    shipCoordinates: [ship1Coords, ship2Coords],
    abilities: []
  };
}

function generateAdventurerBoard() {
  const board: BoardCell[][] = Array(10).fill(null).map(() => 
    Array(10).fill(null).map(() => ({ type: "empty" as CellType }))
  );

  const shipCoordinates: string[][] = [];

  // Ship 1: Vertical (rows 2-4, col 2)
  const ship1: string[] = [];
  for (let i = 2; i <= 4; i++) {
    board[i][2] = { type: "ship", shipId: 1 };
    ship1.push(`(2, ${i})`);
  }
  shipCoordinates.push(ship1);

  // Ship 2: Horizontal (row 6, cols 5-7)
  const ship2: string[] = [];
  for (let j = 5; j <= 7; j++) {
    board[6][j] = { type: "ship", shipId: 2 };
    ship2.push(`(${j}, 6)`);
  }
  shipCoordinates.push(ship2);

  // Ship 3: Diagonal (descending)
  const ship3: string[] = [];
  for (let i = 0; i < 3; i++) {
    board[1 + i][6 + i] = { type: "ship", shipId: 3 };
    ship3.push(`(${6 + i}, ${1 + i})`);
  }
  shipCoordinates.push(ship3);

  // Ship 4: Diagonal (ascending)
  const ship4: string[] = [];
  for (let i = 0; i < 3; i++) {
    board[7 + i][1 + i] = { type: "ship", shipId: 4 };
    ship4.push(`(${1 + i}, ${7 + i})`);
  }
  shipCoordinates.push(ship4);

  return {
    board,
    shipCoordinates,
    abilities: []
  };
}

function generateMasterBoard() {
  const board: BoardCell[][] = Array(10).fill(null).map(() => 
    Array(10).fill(null).map(() => ({ type: "empty" as CellType }))
  );

  // Cone pattern (center at 5,5)
  const conePattern = [
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0], 
    [1, 1, 1, 1, 1]
  ];

  // Cross pattern
  const crossPattern = [
    [0, 0, 1, 0, 0],
    [1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0]
  ];

  // Octahedron pattern  
  const octahedronPattern = [
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0]
  ];

  // Apply cone pattern
  for (let i = 0; i < conePattern.length; i++) {
    for (let j = 0; j < conePattern[i].length; j++) {
      if (conePattern[i][j] === 1) {
        board[1 + i][1 + j] = { type: "cone" };
      }
    }
  }

  return {
    board,
    shipCoordinates: [],
    abilities: [
      { name: "cone", pattern: conePattern },
      { name: "cross", pattern: crossPattern },
      { name: "octahedron", pattern: octahedronPattern }
    ]
  };
}