import type { ChallengeTrack } from "@/types/mission";

function HardwareArt() {
  return (
    <>
      <rect x="8" y="14" width="4" height="4" fill="#164E63" />
      <rect x="4" y="26" width="8" height="4" fill="#22D3EE" opacity=".4" />
      <rect x="52" y="10" width="4" height="4" fill="#F5C451" />
      <rect x="56" y="44" width="4" height="4" fill="#22D3EE" opacity=".5" />
      <path
        d="M18 32h6v-8h8v-4h8v4h8v8h-6v8h-8v4h-8v-4h-8z"
        fill="#0A2F3F"
        stroke="#67E8F9"
        strokeWidth="2"
      />
      <rect x="28" y="24" width="14" height="14" fill="#22D3EE" />
      <rect x="32" y="28" width="6" height="6" fill="#062031" />
      <rect x="33" y="29" width="2" height="2" fill="#F4F7FB" />
      <rect x="20" y="30" width="4" height="8" fill="#67E8F9" />
      <rect x="45" y="30" width="4" height="8" fill="#67E8F9" />
      <rect x="30" y="20" width="4" height="4" fill="#67E8F9" />
      <rect x="36" y="20" width="4" height="4" fill="#67E8F9" />
      <rect x="30" y="38" width="4" height="4" fill="#67E8F9" />
      <rect x="36" y="38" width="4" height="4" fill="#67E8F9" />
      <rect x="18" y="14" width="8" height="2" fill="#22D3EE" opacity=".5" />
      <rect x="20" y="48" width="24" height="2" fill="#22D3EE" opacity=".35" />
    </>
  );
}

function HealthArt() {
  return (
    <>
      <rect x="20" y="14" width="10" height="8" fill="#F472B6" />
      <rect x="34" y="14" width="10" height="8" fill="#F472B6" />
      <rect x="14" y="20" width="36" height="12" fill="#E855A3" />
      <rect x="18" y="32" width="28" height="8" fill="#E855A3" />
      <rect x="24" y="40" width="16" height="8" fill="#C73A81" />
      <rect x="28" y="48" width="8" height="4" fill="#C73A81" />
      <rect x="24" y="24" width="4" height="4" fill="#FFD3E9" />
      <rect x="36" y="24" width="4" height="4" fill="#FFD3E9" />
      <path
        d="M18 29h7l3-5 4 11 3-6h11"
        fill="none"
        stroke="#FFF5FA"
        strokeWidth="2"
      />
      <rect x="10" y="10" width="4" height="4" fill="#F5C451" />
      <rect x="50" y="44" width="4" height="4" fill="#F5C451" />
      <rect x="48" y="8" width="2" height="2" fill="#F472B6" />
    </>
  );
}

function FinanceArt() {
  return (
    <>
      <rect x="10" y="44" width="44" height="3" fill="#F5C451" opacity=".5" />
      <rect x="14" y="34" width="8" height="10" fill="#B07A1E" />
      <rect x="24" y="28" width="8" height="16" fill="#E0A838" />
      <rect x="34" y="20" width="8" height="24" fill="#F5C451" />
      <rect x="44" y="14" width="8" height="30" fill="#FDE9B0" />
      <rect x="14" y="34" width="8" height="2" fill="#FFF8E7" />
      <rect x="24" y="28" width="8" height="2" fill="#FFF8E7" />
      <rect x="34" y="20" width="8" height="2" fill="#FFF8E7" />
      <rect x="44" y="14" width="8" height="2" fill="#FFF8E7" />
      <rect x="42" y="8" width="4" height="4" fill="#67E8F9" />
      <rect x="46" y="6" width="4" height="4" fill="#67E8F9" />
      <path
        d="M12 28l10-8 6 4 12-12"
        fill="none"
        stroke="#67E8F9"
        strokeWidth="2"
      />
      <rect x="8" y="16" width="4" height="4" fill="#E855A3" />
    </>
  );
}

function EnvironmentArt() {
  return (
    <>
      <rect x="34" y="12" width="4" height="6" fill="#34D399" />
      <rect x="30" y="16" width="12" height="4" fill="#34D399" />
      <rect x="26" y="20" width="18" height="8" fill="#34D399" />
      <rect x="22" y="26" width="20" height="12" fill="#10B981" />
      <rect x="18" y="32" width="20" height="10" fill="#34D399" />
      <rect x="14" y="38" width="20" height="8" fill="#10B981" />
      <rect x="18" y="46" width="12" height="4" fill="#0E8F66" />
      <rect x="20" y="40" width="4" height="4" fill="#34D399" />
      <rect x="24" y="36" width="4" height="4" fill="#A7F3D0" />
      <rect x="28" y="30" width="4" height="4" fill="#A7F3D0" />
      <rect x="32" y="24" width="4" height="4" fill="#A7F3D0" />
      <path d="M16 44l8-8 6-2" fill="none" stroke="#062031" strokeWidth="2" />
      <rect x="44" y="26" width="4" height="8" fill="#67E8F9" />
      <rect x="40" y="32" width="12" height="8" fill="#22D3EE" />
      <rect x="44" y="40" width="4" height="4" fill="#22D3EE" />
      <rect x="42" y="30" width="2" height="3" fill="#E0FDFF" />
      <rect x="8" y="12" width="4" height="4" fill="#F5C451" />
      <rect x="50" y="12" width="4" height="4" fill="#F5C451" />
    </>
  );
}

export function TrackArtwork({
  track,
  size = 64,
  className,
}: {
  track: ChallengeTrack;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {track.art === "hardware" && <HardwareArt />}
      {track.art === "health" && <HealthArt />}
      {track.art === "finance" && <FinanceArt />}
      {track.art === "environment" && <EnvironmentArt />}
    </svg>
  );
}
