import { cn } from "@/lib/utils";
import type { SpriteName } from "@/types/mission";

interface SpriteDefinition {
  rows: string[];
  palette: Record<string, string>;
  label: string;
}

const SPRITES: Record<SpriteName, SpriteDefinition> = {
  captain: {
    label: "Captain avatar",
    palette: {
      A: "#67E8F9",
      B: "#F4F7FB",
      C: "#062031",
      D: "#F5C451",
    },
    rows: [
      "...DD.....",
      "...DD.....",
      "..AAAAAA..",
      ".AABBBBAA.",
      ".AABCCBAA.",
      ".AABBBBAA.",
      ".AAAAAAAA.",
      "AAAAAAAAAA",
      ".AA.AA.AA.",
      ".A..AA..A.",
    ],
  },
  orb: {
    label: "Orb avatar",
    palette: {
      A: "#E855A3",
      B: "#FFF5FA",
      C: "#5B1439",
      D: "#FF9CCC",
    },
    rows: [
      "..AAAAAA..",
      ".AADAAAAA.",
      "AAAAAAAAAA",
      "AABBAABBAA",
      "AABBAABBAA",
      "AAACCCAAAA",
      "AAAAAAAAAA",
      ".AAAAAAAA.",
      "..AAAAAA..",
      ".A.A..A.A.",
    ],
  },
  rover: {
    label: "Rover avatar",
    palette: {
      A: "#F5C451",
      B: "#FFF8E7",
      C: "#3A2505",
      D: "#E0A838",
    },
    rows: [
      "....AA....",
      "...AAAA...",
      "..AAAAAA..",
      ".AAAAAAAA.",
      ".ABBAABBA.",
      ".ABBAABBA.",
      ".AAAAAAAA.",
      "..AADDAA..",
      ".A.A..A.A.",
      "A..A..A..A",
    ],
  },
  bolt: {
    label: "Bolt avatar",
    palette: {
      A: "#9279FF",
      B: "#EFEAFF",
      C: "#2A1B5E",
      D: "#F5C451",
    },
    rows: [
      "....DD....",
      "...AAAA...",
      "..AAAAAA..",
      ".AAAAAAAA.",
      "AABBAABBAA",
      "AABBAABBAA",
      "AAACCCAAAA",
      "AAAAAAAAAA",
      ".AAAAAAAA.",
      ".A.A..A.A.",
    ],
  },
  spark: {
    label: "Spark",
    palette: {
      A: "#F5C451",
      B: "#FFF3C4",
      C: "#E855A3",
    },
    rows: [
      ".....A.....",
      ".....A.....",
      ".....A.....",
      "....AAA....",
      "AAAAAAAAAAA",
      "AAAAABAAAAA",
      "....AAA....",
      ".....A.....",
      ".....A.....",
      ".....A.....",
      ".....C.....",
    ],
  },
};

interface PixelSpriteProps {
  name: SpriteName;
  size?: number;
  className?: string;
  decorative?: boolean;
  title?: string;
}

export function PixelSprite({
  name,
  size = 48,
  className,
  decorative = true,
  title,
}: PixelSpriteProps) {
  const definition = SPRITES[name];
  const columns = Math.max(...definition.rows.map((row) => row.length));
  const rows = definition.rows.length;

  return (
    <svg
      viewBox={`0 0 ${columns} ${rows}`}
      width={size}
      height={size}
      className={cn("pixelated shrink-0", className)}
      role={decorative ? "presentation" : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title ?? definition.label}
      shapeRendering="crispEdges"
    >
      {!decorative && <title>{title ?? definition.label}</title>}
      {definition.rows.flatMap((row, y) =>
        row.split("").map((character, x) => {
          const fill = definition.palette[character];
          if (!fill) return null;
          return (
            <rect
              key={`${name}-${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={fill}
            />
          );
        }),
      )}
    </svg>
  );
}

export function PixelStar({
  size = 14,
  className,
  color = "#F5C451",
}: {
  size?: number;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 9 9"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      <path
        d="M4 0h1v3h3v1H8v1H5v3H4V5H1V4h3V3h0z"
        fill={color}
      />
    </svg>
  );
}
