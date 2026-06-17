interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  light = false,
}: SectionHeadingProps) {
  const Heading = as;
  const alignClass = align === "center" ? "text-center mx-auto items-center" : "text-left";

  return (
    <div className={`flex flex-col gap-3 sm:gap-4 max-w-2xl ${alignClass}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading
        className={`text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-balance ${
          light ? "text-paper" : "text-ink-900 dark:text-paper"
        }`}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? "text-ink-200" : "text-ink-400 dark:text-ink-200"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
