import React, { useMemo, useState } from "react";
import { FlaskConical, Save } from "lucide-react";
import type { VisitFormPayload } from "../model/visitShared.types";

type Props = {
  isSubmitting: boolean;
  onSubmit: (payload: VisitFormPayload) => Promise<void> | void;
  submitLabel?: string;
};

export default function VisitSessionForm({ isSubmitting, onSubmit, submitLabel }: Props) {
  const [form, setForm] = useState<VisitFormPayload>({
    notes: "",
    recipes: "",
    treatment_name: "",
    is_permanent: false,
    duration_days: 10,
    Test_Request: false,
    Type_of_Test: "",
  });

  const inputClass = (hasError?: boolean) =>
    `w-full rounded-2xl border bg-white px-4 py-3 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 ${
      hasError ? "border-rose-300" : "border-slate-200"
    }`;

  const setText =
    <K extends keyof VisitFormPayload>(key: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value as VisitFormPayload[K] }));
    };

  const setNumber =
    (key: "duration_days") => (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = Number(e.target.value);
      setForm((prev) => ({ ...prev, [key]: Number.isNaN(next) ? undefined : next }));
    };

  const toggle =
    (key: "is_permanent" | "Test_Request") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.checked }));
    };

  const errors = useMemo(() => {
    const next: Record<string, string> = {};

    if (!form.treatment_name.trim()) next.treatment_name = "Treatment name is required.";
    if (!form.notes.trim()) next.notes = "Notes are required.";
    if (!form.recipes.trim()) next.recipes = "Recipes are required.";

    if (!form.is_permanent) {
      const duration = Number(form.duration_days ?? 0);
      if (!duration || duration <= 0) next.duration_days = "Duration (days) must be greater than 0.";
    }

    if (form.Test_Request && !String(form.Type_of_Test ?? "").trim()) {
      next.Type_of_Test = "Type of test is required when requesting a lab.";
    }

    return next;
  }, [form]);

  const canSubmit = Object.keys(errors).length === 0 && !isSubmitting;

  const submit = async () => {
    if (!canSubmit) return;

    const payload: VisitFormPayload = {
      notes: form.notes.trim(),
      recipes: form.recipes.trim(),
      treatment_name: form.treatment_name.trim(),
      is_permanent: Boolean(form.is_permanent),
      Test_Request: Boolean(form.Test_Request),
    };

    if (!payload.is_permanent) {
      payload.duration_days = Number(form.duration_days ?? 0);
    }
    if (payload.Test_Request) {
      payload.Type_of_Test = String(form.Type_of_Test ?? "").trim();
    }

    await onSubmit(payload);
  };

  return (
    <div className="mt-6 rounded-3xl border border-white/60 bg-white/70 p-6 shadow-2xl backdrop-blur-xl">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="mb-1 block text-sm font-bold text-slate-700">Treatment name</label>
          <input
            value={form.treatment_name}
            onChange={setText("treatment_name")}
            className={inputClass(Boolean(errors.treatment_name))}
            placeholder="e.g., Hypertension follow-up"
          />
          {errors.treatment_name ? (
            <p className="mt-1 text-xs text-rose-600">{errors.treatment_name}</p>
          ) : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">Notes</label>
          <textarea
            value={form.notes}
            onChange={setText("notes")}
            rows={5}
            className={`${inputClass(Boolean(errors.notes))} resize-none`}
            placeholder="Document symptoms, findings, vitals, and recommendations."
          />
          {errors.notes ? <p className="mt-1 text-xs text-rose-600">{errors.notes}</p> : null}
        </div>

        <div>
          <label className="mb-1 block text-sm font-bold text-slate-700">Recipes</label>
          <textarea
            value={form.recipes}
            onChange={setText("recipes")}
            rows={5}
            className={`${inputClass(Boolean(errors.recipes))} resize-none`}
            placeholder="List medications, dosage, and frequency."
          />
          {errors.recipes ? <p className="mt-1 text-xs text-rose-600">{errors.recipes}</p> : null}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
          <input
            type="checkbox"
            checked={form.is_permanent}
            onChange={toggle("is_permanent")}
            className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          />
          <div>
            <div className="text-sm font-extrabold text-slate-900">Permanent condition</div>
            <div className="text-xs text-slate-600">Enable if the treatment is ongoing.</div>
          </div>
        </label>

        {!form.is_permanent ? (
          <div>
            <label className="mb-1 block text-sm font-bold text-slate-700">Duration (days)</label>
            <input
              type="number"
              value={form.duration_days ?? ""}
              onChange={setNumber("duration_days")}
              className={inputClass(Boolean(errors.duration_days))}
              min={1}
            />
            {errors.duration_days ? (
              <p className="mt-1 text-xs text-rose-600">{errors.duration_days}</p>
            ) : null}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <div className="text-sm font-bold text-slate-900">Duration</div>
            <div className="text-xs text-slate-600">Not required for permanent visits.</div>
          </div>
        )}

        <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 md:col-span-2">
          <input
            type="checkbox"
            checked={form.Test_Request}
            onChange={toggle("Test_Request")}
            className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          />
          <div className="flex w-full items-center justify-between gap-3">
            <div>
              <div className="text-sm font-extrabold text-slate-900">Request lab test</div>
              <div className="text-xs text-slate-600">Enable to attach a lab test like CBC or HbA1c.</div>
            </div>
            <FlaskConical className="h-5 w-5 text-teal-700" />
          </div>
        </label>

        {form.Test_Request ? (
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-bold text-slate-700">Type of test</label>
            <input
              value={form.Type_of_Test ?? ""}
              onChange={setText("Type_of_Test")}
              className={inputClass(Boolean(errors.Type_of_Test))}
              placeholder="CBC, HbA1c, Lipid profile"
            />
            {errors.Type_of_Test ? (
              <p className="mt-1 text-xs text-rose-600">{errors.Type_of_Test}</p>
            ) : null}
          </div>
        ) : null}
      </div>

      <button
        type="button"
        onClick={submit}
        disabled={!canSubmit}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-600 px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-teal-500/25 transition hover:-translate-y-0.5 bg-teal-400! hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Save className="h-4 w-4" />
        {isSubmitting ? "Submitting..." : submitLabel ?? "Submit visit"}
      </button>
    </div>
  );
}
