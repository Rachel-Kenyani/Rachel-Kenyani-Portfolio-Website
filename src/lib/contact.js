import { trackEvent } from "./analytics.js";

export const CONTACT_OPEN_EVENT = "contact:open";

/** Click handler for any "Contact" link: the link keeps #contact as a fallback, a normal click opens the form. */
export function openContact(event, linkLocation) {
  trackEvent("contact_form_open", { link_location: linkLocation });
  event?.preventDefault();
  window.dispatchEvent(new Event(CONTACT_OPEN_EVENT));
}
