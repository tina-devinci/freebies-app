interface FreebiesLogoProps {
  size?: "sm" | "md" | "lg";
}

export function FreebiesLogo({ size = "md" }: FreebiesLogoProps) {
  const sizeClass =
    size === "lg"
      ? "text-4xl sm:text-5xl"
      : size === "sm"
      ? "text-2xl"
      : "text-3xl sm:text-[2rem]";

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <span
        className={`font-brand font-bold tracking-tight text-cobalt leading-none ${sizeClass}`}
      >
        Freebies
      </span>
      <span className="inline-flex h-2.5 w-2.5 rounded-full bg-pink-bright ring-4 ring-blush" />
    </span>
  );
}
