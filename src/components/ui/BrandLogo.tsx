import React from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "mark" | "lockup";
  surface?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: { box: "w-8 h-8", icon: 32, text: "text-base" },
  md: { box: "w-9 h-9", icon: 36, text: "text-lg" },
  lg: { box: "w-11 h-11", icon: 44, text: "text-xl" },
};

export function BrandMark({
  size = "md",
  surface = "light",
  className,
}: Omit<BrandLogoProps, "variant">) {
  const dims = sizeMap[size];
  const bg = surface === "dark" ? "#222222" : "#E03E52";
  const vitaFill = surface === "dark" ? "#E03E52" : "#FFFFFF";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={dims.icon}
      height={dims.icon}
      fill="none"
      aria-hidden="true"
      className={cn(dims.box, "shrink-0", className)}
    >
      <rect width="64" height="64" rx="16" fill={bg} />
      {/* Pan: Grounded architectural spine & cantilevered canopy */}
      <path
        d="M16 45V25.5A10.5 10.5 0 0 1 26.5 15H37A10.5 10.5 0 0 1 46.8 21.73L40 28.53V25.5A3 3 0 0 0 37 22.5H26.5A2.5 2.5 0 0 0 24 25V45A4 4 0 0 1 16 45Z"
        fill="#FFFFFF"
      />
      {/* Vita: Interlocking ascending kinetic wing */}
      <path
        d="M27.5 32.2Q27.2 31.2 28.2 31.2H33.2Q34 31.2 34.3 32L36.5 39.2L41.3 32.9L47 27.2Q48.2 26 47.5 27.6L38.5 47Q35.6 51 32.8 47L27.5 32.2Z"
        fill={vitaFill}
      />
    </svg>
  );
}

export function BrandLogo({
  variant = "lockup",
  surface = "light",
  size = "md",
  className,
}: BrandLogoProps) {
  const dims = sizeMap[size];

  if (variant === "mark") {
    return <BrandMark size={size} surface={surface} className={className} />;
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <BrandMark size={size} surface={surface} />
      <span
        className={cn(
          "font-bold tracking-[-0.025em] leading-none",
          dims.text,
          surface === "dark" ? "text-white" : "text-[#222222]"
        )}
      >
        PanVita
        <span
          className={cn(
            "font-medium ml-1",
            surface === "dark" ? "text-white/70" : "text-[#6A6A6A]"
          )}
        >
          Labs
        </span>
      </span>
    </span>
  );
}
