import { trackEvent } from "./analytics.js";

export const CV_OPEN_EVENT = "cv:open";

/**
 * Click handler for any CV link. The link keeps the PDF as its href, so middle-click,
 * "open in new tab" and no-JS still reach the PDF; a normal click opens the pop-up instead.
 */
export function openCv(event, linkLocation) {
  trackEvent("resume_click", { file_name: "Rachel Kenyani CV.pdf", link_location: linkLocation });
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) {
    return;
  }
  event.preventDefault();
  window.dispatchEvent(new Event(CV_OPEN_EVENT));
}
