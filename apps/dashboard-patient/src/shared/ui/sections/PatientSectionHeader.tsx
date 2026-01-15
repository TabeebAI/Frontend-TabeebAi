import React from "react";

export interface PatientSectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  rightSlot?: React.ReactNode;
  variant?: "solid" | "soft";
  className?: string;
}

const PatientSectionHeader: React.FC<PatientSectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  rightSlot,
  variant = "solid",
  className = "",
}) => {
  const variantClasses =
    variant === "solid"
      ? "bg-gradient-to-r from-teal-600 via-cyan-600 to-sky-500 text-white"
      : "bg-gradient-to-r from-sky-50 via-cyan-50 to-teal-50 text-slate-900";

  const eyebrowColor =
    variant === "solid" ? "text-teal-100" : "text-cyan-600";

  const descriptionColor =
    variant === "solid" ? "text-teal-100" : "text-slate-500";

  return (
    <section
      className={`rounded-3xl px-6 py-5 shadow-lg ${variantClasses} ${className}`}
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          {eyebrow && (
            <p
              className={`text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}
            >
              {eyebrow}
            </p>
          )}

          <h1 className="mt-1 text-2xl font-semibold md:text-3xl">
            {title}
          </h1>

          {description && (
            <p className={`mt-1 text-sm ${descriptionColor}`}>{description}</p>
          )}
        </div>

        {rightSlot && (
          <div className="flex flex-wrap items-center gap-4">{rightSlot}</div>
        )}
      </div>
    </section>
  );
};

export default PatientSectionHeader;
