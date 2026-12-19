interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#888888] mb-3">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-[28px] sm:text-[34px] lg:text-[40px] font-semibold leading-[1.2] tracking-[-0.015em] text-[#171717]"
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className="w-[45px] h-[4px] bg-[#E32636] mt-4"
      />
    </div>
  );
}
