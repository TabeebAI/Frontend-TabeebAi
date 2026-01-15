import React from "react";
import { Activity, HeartPulse, Stethoscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type AuthHeroStat = {
  label: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
};

export interface AuthHeroProps {
  title?: string;
  subtitle?: string;
  systemName?: string;
  stats?: AuthHeroStat[];
}

const defaultStats: AuthHeroStat[] = [
  { label: "Specialists", value: "+50", icon: Stethoscope, hint: "Trusted doctors" },
  { label: "Support", value: "24/7", icon: Activity, hint: "Always online" },
];

const AuthHero: React.FC<AuthHeroProps> = ({
  title = "Your healthcare\nstarts here",
  subtitle = "Track your medical records, book appointments, and stay close to your care team with a secure digital experience.",
  systemName = "Tabeeb System",
  stats = defaultStats,
}) => {
  return (
    <div className="relative order-1 hidden w-1/2 overflow-hidden rounded-none bg-gradient-to-br from-teal-600 to-blue-700 p-12 text-white md:flex md:order-2">
      <div className="absolute inset-0 opacity-20">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 0 C 50 100 80 100 100 0 Z" fill="white" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col justify-between">
        <div>
          <div className="mb-6 flex items-center gap-2">
            <div className="rounded-lg bg-white/20 p-2 backdrop-blur-sm">
              <HeartPulse className="h-8 w-8 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-wide">{systemName}</span>
          </div>

          <h1 className="mb-4 whitespace-pre-line text-4xl font-bold leading-tight">{title}</h1>
          <p className="text-lg leading-relaxed text-teal-100 opacity-90">{subtitle}</p>
        </div>

        <div className="mt-8 flex gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex-1 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md"
            >
              <stat.icon className="mb-2 h-6 w-6 text-teal-200" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-teal-100">
                {stat.label}
                {stat.hint ? ` · ${stat.hint}` : ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuthHero;
