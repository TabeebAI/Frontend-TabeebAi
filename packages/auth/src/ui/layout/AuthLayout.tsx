import React from "react";
import AuthHero, { type AuthHeroProps } from "./AuthHero";

export interface AuthLayoutProps {
  title: string;
  description: string;
  switchQuestion?: string;
  switchActionLabel?: string;
  onSwitchMode?: () => void;
  children: React.ReactNode;
  heroProps?: AuthHeroProps;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({
  title,
  description,
  switchQuestion,
  switchActionLabel,
  onSwitchMode,
  children,
  heroProps = {},
}) => {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-slate-50 p-4 font-sans">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 animate-blob rounded-full bg-blue-100 opacity-70 blur-3xl mix-blend-multiply" />
        <div className="absolute top-0 -left-4 h-72 w-72 animate-blob animation-delay-2000 rounded-full bg-teal-100 opacity-70 blur-3xl mix-blend-multiply" />
        <div className="absolute -bottom-8 left-20 h-80 w-80 animate-blob animation-delay-4000 rounded-full bg-cyan-100 opacity-70 blur-3xl mix-blend-multiply" />
      </div>

      <div className="relative z-10 flex h-[650px] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/50 bg-white/80 shadow-2xl backdrop-blur-lg md:flex-row">
        <div className="order-2 flex w-full flex-col justify-center p-8 md:order-1 md:w-1/2 md:p-12">
          <div className="mb-8 text-center md:text-left">
            <h2 className="mb-2 text-3xl font-bold text-slate-800">{title}</h2>
            <p className="text-sm text-slate-500">{description}</p>
          </div>

          {children}

          {switchQuestion && switchActionLabel && onSwitchMode && (
            <div className="mt-6 text-center text-sm text-slate-600">
              {switchQuestion}
              <button
                onClick={onSwitchMode}
                type="button"
                className="ml-2 font-bold text-teal-600 transition-colors hover:text-teal-700"
              >
                {switchActionLabel}
              </button>
            </div>
          )}
        </div>

        <AuthHero {...heroProps} />
      </div>
    </div>
  );
};

export default AuthLayout;
