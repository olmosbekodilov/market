"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLocale } from "@/components/i18n/locale-provider";
import { Icon } from "@/components/ui/icon";
import {
  getCategoryLabel,
  getLocalizedRequestLinkCategories,
  type RequestCategoryKey,
} from "@/features/link-requests/constants";
import {
  createEmptyRequestItem,
  initialLinkRequestFormState,
  type LinkRequestFormState,
  type RequestBatchFormItemValues,
} from "@/features/link-requests/types";

function getFieldError(
  errors: Record<string, string[] | undefined>,
  path: string,
): string | undefined {
  return errors[path]?.[0];
}

function FieldError({ error }: { error?: string }) {
  if (!error) return null;
  return <p className="text-sm leading-6 text-rose-700">{error}</p>;
}

function createSubmissionKey() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `submission-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getFeedbackMessage(
  state: LinkRequestFormState,
  localeText: ReturnType<typeof useLocale>["t"],
) {
  if (!state.message) return "";
  if (state.status !== "success") return state.message;
  if (!state.summary) return localeText.requestFeedback.completedMessage;
  if (state.summary.analysisState === "pending") return localeText.requestFeedback.pendingMessage;
  if (state.summary.reviewItems > 0 || state.summary.routedToChatItems > 0) {
    return localeText.requestFeedback.partialMessage;
  }
  return localeText.requestFeedback.completedMessage;
}

type ItemCardProps = {
  item: RequestBatchFormItemValues;
  index: number;
  errors: Record<string, string[] | undefined>;
  canRemove: boolean;
  onChange: (
    index: number,
    field: keyof RequestBatchFormItemValues,
    value: string | number,
  ) => void;
  onRemove: (index: number) => void;
};

function inputClassName() {
  return "h-11 w-full rounded-md border border-stone-300 bg-white px-3 text-sm outline-none transition focus:border-rose-700";
}

function ItemCard({ item, index, errors, canRemove, onChange, onRemove }: ItemCardProps) {
  const { locale, t } = useLocale();
  const prefix = `items.${index}`;
  const categoryOptions = useMemo(() => getLocalizedRequestLinkCategories(locale), [locale]);

  return (
    <article className="overflow-hidden rounded-lg border border-stone-200 bg-white">
      <div className="flex items-center justify-between border-b border-stone-200 bg-stone-50 px-6 py-3">
        <span className="text-sm font-medium text-stone-700">{t.requestForm.item} {index + 1}</span>
        {canRemove ? (
          <button
            className="text-sm text-stone-400 transition hover:text-red-600"
            onClick={() => onRemove(index)}
            type="button"
          >
            {t.requestForm.remove}
          </button>
        ) : null}
      </div>

      <div className="space-y-5 p-6">
        <label className="space-y-1.5">
          <span className="block text-sm font-medium text-stone-700">{t.requestForm.productLink}</span>
          <input
            className={inputClassName()}
            onChange={(event) => onChange(index, "productUrl", event.target.value)}
            placeholder="https://..."
            type="url"
            value={item.productUrl}
          />
          <FieldError error={getFieldError(errors, `${prefix}.productUrl`)} />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.productName}</span>
            <input
              className={inputClassName()}
            onChange={(event) => onChange(index, "productName", event.target.value)}
            placeholder={getCategoryLabel(item.category as RequestCategoryKey, locale)}
            type="text"
            value={item.productName}
          />
        </label>

        <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.store}</span>
            <input
              className={inputClassName()}
              onChange={(event) => onChange(index, "storeName", event.target.value)}
              placeholder={t.requestForm.storePlaceholder}
              type="text"
              value={item.storeName}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <label className="space-y-1.5 sm:col-span-2">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.category}</span>
            <select
              className={inputClassName()}
              onChange={(event) => onChange(index, "category", event.target.value)}
              value={item.category}
            >
              {categoryOptions.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.quantity}</span>
            <input
              className={inputClassName()}
              min={1}
              onChange={(event) => onChange(index, "quantity", Number(event.target.value || 1))}
              type="number"
              value={item.quantity}
            />
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.size}</span>
            <input
              className={inputClassName()}
              onChange={(event) => onChange(index, "size", event.target.value)}
              placeholder={t.requestForm.sizePlaceholder}
              type="text"
              value={item.size}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-[0.75fr_1.25fr]">
          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.color}</span>
            <input
              className={inputClassName()}
              onChange={(event) => onChange(index, "color", event.target.value)}
              placeholder={t.requestForm.colorPlaceholder}
              type="text"
              value={item.color}
            />
          </label>

          <label className="space-y-1.5">
            <span className="block text-sm font-medium text-stone-700">{t.requestForm.itemNote}</span>
            <input
              className={inputClassName()}
              onChange={(event) => onChange(index, "notes", event.target.value)}
              placeholder={t.requestForm.itemNotePlaceholder}
              type="text"
              value={item.notes}
            />
          </label>
        </div>
      </div>
    </article>
  );
}

export function PasteLinkForm({ locale }: { locale?: string }) {
  void locale;
  const { t } = useLocale();
  const [state, setState] = useState(initialLinkRequestFormState);
  const [isPending, setIsPending] = useState(false);
  const [items, setItems] = useState(initialLinkRequestFormState.values.items);
  const [batchNote, setBatchNote] = useState(initialLinkRequestFormState.values.batchNote);

  function updateItem(
    index: number,
    field: keyof RequestBatchFormItemValues,
    value: string | number,
  ) {
    setItems((currentItems) =>
      currentItems.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  function addItem() {
    setItems((currentItems) => [...currentItems, createEmptyRequestItem()]);
  }

  function removeItem(index: number) {
    setItems((currentItems) => currentItems.filter((_, itemIndex) => itemIndex !== index));
  }

  function syncValuesFromState(nextState: LinkRequestFormState) {
    setState(nextState);
    if (nextState.values.items.length > 0) setItems(nextState.values.items);
    setBatchNote(nextState.values.batchNote);
  }

  function pollBatch(batchId: string) {
    let attempts = 0;
    const run = () => {
      void (async () => {
        try {
          const response = await fetch(`/api/request-batches/${batchId}`);
          if (!response.ok) return;
          const nextState = (await response.json()) as LinkRequestFormState;
          syncValuesFromState(nextState);
          if (nextState.summary?.analysisState === "pending" && attempts < 20) {
            attempts += 1;
            window.setTimeout(run, 1500);
          }
        } catch {
          // Keep the last known UI state if polling fails briefly.
        }
      })();
    };
    window.setTimeout(run, 1200);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsPending(true);
    setState((currentState) => ({ ...currentState, message: "" }));

    void (async () => {
      try {
        const submissionKey = createSubmissionKey();
        const response = await fetch("/api/request-batches", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            submissionKey,
            payload: { items, batchNote },
          }),
        });
        const nextState = (await response.json()) as LinkRequestFormState;
        syncValuesFromState(nextState);

        if (response.ok && nextState.summary?.batchId && nextState.summary.analysisState === "pending") {
          pollBatch(nextState.summary.batchId);
        }
      } catch {
        setState({
          ...initialLinkRequestFormState,
          status: "error",
          message: t.requestForm.fallbackError,
          values: { items, batchNote },
        });
      } finally {
        setIsPending(false);
      }
    })();
  }

  const feedbackMessage = getFeedbackMessage(state, t);

  return (
    <form className="space-y-8" onSubmit={handleSubmit}>
      <div className="space-y-6">
        {items.map((item, index) => (
          <ItemCard
            key={index}
            canRemove={items.length > 1}
            errors={state.fieldErrors}
            index={index}
            item={item}
            onChange={updateItem}
            onRemove={removeItem}
          />
        ))}
      </div>

      <button
      className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-dashed border-stone-300 bg-white px-4 py-4 text-sm font-medium text-stone-600 transition hover:border-stone-400 hover:bg-stone-50"
      onClick={addItem}
      type="button"
    >
      <Icon className="h-5 w-5" name="add" />
      {t.requestForm.addAnother}
    </button>

      <div className="border-t border-stone-200 pt-6">
        <label className="space-y-1.5">
          <span className="block text-sm font-medium text-stone-700">{t.requestForm.generalNote}</span>
          <textarea
            className="min-h-[100px] w-full rounded-md border border-stone-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-rose-700"
            onChange={(event) => setBatchNote(event.target.value)}
            placeholder={t.requestForm.generalNotePlaceholder}
            value={batchNote}
          />
          <FieldError error={getFieldError(state.fieldErrors, "batchNote")} />
        </label>
      </div>

      <div className="flex justify-end">
        <button
                className="inline-flex w-full items-center justify-center rounded-md bg-rose-800 px-10 py-3 text-sm font-medium !text-white hover:bg-rose-900 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          disabled={isPending}
          type="submit"
        >
          {isPending ? t.requestForm.submitting : t.requestForm.submit}
        </button>
      </div>

      {feedbackMessage ? (
        <div
          className={`rounded-lg border p-5 ${
            state.status === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-rose-200 bg-rose-50 text-rose-900"
          }`}
        >
          <p className="text-sm font-semibold">{feedbackMessage}</p>

          {state.summary ? (
            <>
              <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                {[
                  [t.requestForm.batchId, state.summary.batchId || t.requestForm.pending],
                  [t.requestForm.items, String(state.summary.totalItems)],
                  [t.requestForm.grandTotal, state.summary.grandTotalLabel],
                  [t.requestForm.estimatedNow, String(state.summary.estimatedItems ?? 0)],
                  [t.requestForm.stillChecking, String(state.summary.pendingItems ?? 0)],
                  [t.requestForm.needsReview, String(state.summary.reviewItems)],
                  [t.requestForm.sentToChat, String(state.summary.routedToChatItems)],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-lg border border-current/10 bg-white/70 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.24em] opacity-70">
                      {label}
                    </dt>
                    <dd className="mt-2 break-words text-sm leading-6">{value}</dd>
                  </div>
                ))}
              </dl>

              {state.summary.batchId ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    className="inline-flex items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-current transition hover:bg-white/90"
                    href={`/request/${state.summary.batchId}/status`}
                  >
                    {t.requestForm.openStatus}
                  </Link>
                  <Link
                    className="inline-flex items-center justify-center rounded-md border border-current/20 px-4 py-2 text-sm font-semibold transition hover:bg-white/20"
                    href="/dashboard"
                  >
                    {t.requestForm.openDashboard}
                  </Link>
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      ) : null}
    </form>
  );
}
