export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mipeluca-chat";

export const OPEN_CHAT_EVENT = "mipeluca-open-chat";
export const PREFILL_RECOMMENDER_EVENT = "mipeluca-prefill-recommender";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function scrollToRecommender(preset?: {
  profile?: "aesthetic" | "thinning" | "oncology" | "men" | "extensions";
  material?: "human-remy" | "synthetic-hd" | "mono-sensitive";
  budget?: "budget" | "balanced" | "midhigh" | "premium";
}) {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PREFILL_RECOMMENDER_EVENT, { detail: preset }));
  }
  const el = document.getElementById("recomendador");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/recomendador/";
  }
}
