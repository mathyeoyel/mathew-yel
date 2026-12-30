type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
};

export function SectionHeader({ eyebrow, title, description, tone = "light", as: Heading = "h2" }: Props) {
  const isDark = tone === "dark";

  return (
    <div className="section-header mb-5 max-w-3xl md:mb-6">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Heading
        className={`section-heading font-bold tracking-tight ${
          isDark ? "text-white" : "text-brand-deep"
        }`}
      >
        {title}
      </Heading>
      {description ? (
        <p
          className={`mt-2 text-base leading-7 ${
            isDark ? "text-brand-muted" : "text-brand-body"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

