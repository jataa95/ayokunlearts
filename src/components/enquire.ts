export const ENQUIRE_EVENT = "ayokunle:enquire";

export function enquireAbout(subject: string) {
  window.dispatchEvent(new CustomEvent(ENQUIRE_EVENT, { detail: subject }));
}
