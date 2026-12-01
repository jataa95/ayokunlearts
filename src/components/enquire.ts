export const ENQUIRE_EVENT = "ayokunle:enquire";
export const OPEN_WORK_EVENT = "ayokunle:open-work";

export function enquireAbout(subject: string) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: subject }));
}

/** Open the shared lightbox on a work, browsing within the given list of slugs. */
export function openWork(slug: string, list?: string[]) {
  window.dispatchEvent(new CustomEvent(OPEN_WORK_EVENT, { detail: { slug, list } }));
}
