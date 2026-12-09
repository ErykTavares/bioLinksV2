import "./style.css";
import { links, type BioLink, contacts, type Contact } from "./utils";

const contactsRoot = document.querySelector<HTMLElement>("#contacts");
const linksRoot = document.querySelector<HTMLElement>("#links");
const footerText = document.querySelector<HTMLElement>("#footer-text");

if (!contactsRoot || !linksRoot || !footerText) {
  throw new Error("Estrutura da página não encontrada.");
}

const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

const createContactButton = (contact: Contact): HTMLButtonElement => {
  const button = document.createElement("button");
  button.type = "button";
  button.setAttribute("aria-label", contact.copyLabel);

  const value = document.createElement("span");
  value.textContent = contact.value;

  const copied = document.createElement("span");
  copied.className = "copied";
  copied.hidden = true;
  copied.textContent = "Copiado";

  let hideTimer = 0;

  button.addEventListener("click", async () => {
    const didCopy = await copyText(contact.value);
    if (!didCopy) return;

    copied.hidden = false;
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      copied.hidden = true;
    }, 1600);
  });

  button.append(value, copied);
  return button;
};

contacts.forEach((contact) => {
  contactsRoot.append(createContactButton(contact));
});

const createLinkIcon = (src: string): HTMLImageElement => {
  const icon = document.createElement("img");
  icon.src = src;
  icon.alt = "";
  icon.width = 28;
  icon.height = 28;
  return icon;
};

const createLinkLabel = (text: string): HTMLSpanElement => {
  const label = document.createElement("span");
  label.textContent = text;
  return label;
};

const createLinkAnchor = (link: BioLink): HTMLAnchorElement => {
  const anchor = document.createElement("a");
  anchor.className = "link-btn";
  anchor.href = link.href;

  if (link.external) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer noopener";
  }

  anchor.append(createLinkIcon(link.icon), createLinkLabel(link.label));
  return anchor;
};

const createLinkItem = (link: BioLink, index: number): HTMLLIElement => {
  const item = document.createElement("li");
  item.style.animationDelay = `${0.12 + index * 0.05}s`;
  item.append(createLinkAnchor(link));
  return item;
};

const list = document.createElement("ul");

links.forEach((link, index) => {
  list.append(createLinkItem(link, index));
});

linksRoot.append(list);
footerText.textContent = `Eric Tavares - ${new Date().getFullYear()}`;
