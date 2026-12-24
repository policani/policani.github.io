(function () {
  const linkedinUrl = "https://www.linkedin.com/in/marcpolicani";

  // Links are written from the site root; resolve them against this script's folder so they
  // work from pages at any depth.
  const scriptSrc = document.currentScript && document.currentScript.src;
  const siteRoot = scriptSrc ? new URL("../", scriptSrc) : new URL("/", window.location.href);

  const links = [
    ["Role fit", "pmo-portfolio-governance-leader.html"],
    ["Cases", "operating-history.html#entries"],
    ["Methods", "artifacts.html"]
  ];

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function contactForm() {
    const link = buildLink("Use the contact form", new URL("contact.html#message", siteRoot).href, "primary-action");
    link.removeAttribute("target");
    return link;
  }

  function buildLink(label, href, className) {
    const link = createElement("a", className || "", label);
    link.href = href;
    if (href.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  }

  function initConcierge() {
    if (document.querySelector("[data-site-concierge]")) return;

    const widget = createElement("section", "site-concierge");
    widget.setAttribute("data-site-concierge", "");
    widget.setAttribute("aria-label", "Contact Marco");

    const panel = createElement("div", "concierge-panel");
    panel.id = "site-concierge-panel";
    panel.hidden = true;

    const header = createElement("div", "concierge-header");
    const headingWrap = createElement("div", "");
    headingWrap.append(
      createElement("strong", "", "Contact Marco"),
      createElement("span", "", "For recruiters and hiring leaders")
    );
    const closeButton = createElement("button", "concierge-close", "Close");
    closeButton.type = "button";
    closeButton.setAttribute("aria-label", "Close contact panel");
    header.append(headingWrap, closeButton);

    const body = createElement("div", "concierge-body");
    body.append(
      createElement("p", "", "Have a fully remote role in mind? Share the posting or describe what needs to change."),
      createElement("p", "", "A company name, role and posting link are enough to start.")
    );

    const primaryActions = createElement("div", "concierge-actions");
    primaryActions.append(
      contactForm(),
      buildLink("LinkedIn", linkedinUrl)
    );
    body.append(primaryActions);

    const linkList = createElement("nav", "concierge-link-list");
    linkList.setAttribute("aria-label", "Helpful portfolio links");
    links.forEach(([label, href]) => {
      linkList.append(buildLink(label, new URL(href, siteRoot).href));
    });
    body.append(linkList);

    const note = createElement("p", "concierge-note", "You can also reach me through LinkedIn.");
    panel.append(header, body, note);

    const toggle = createElement("button", "concierge-toggle", "");
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "site-concierge-panel");
    toggle.innerHTML = '<span class="concierge-icon" aria-hidden="true"></span><span>Contact Marco</span>';

    widget.append(panel, toggle);
    document.body.append(widget);

    function setOpen(isOpen) {
      panel.hidden = !isOpen;
      toggle.classList.toggle("hidden", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        window.setTimeout(() => {
          const firstLink = panel.querySelector(".primary-action");
          if (firstLink) firstLink.focus();
        }, 50);
      }
    }

    toggle.addEventListener("click", () => setOpen(panel.hidden));
    closeButton.addEventListener("click", () => setOpen(false));
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setOpen(false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConcierge);
  } else {
    initConcierge();
  }
})();
