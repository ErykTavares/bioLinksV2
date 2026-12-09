export interface BioLink {
  label: string;
  href: string;
  icon: string;
  external: boolean;
}

export interface Contact {
  value: string;
  copyLabel: string;
}

export const contacts: Contact[] = [
  {
    value: "erictavares35@gmail.com",
    copyLabel: "Copiar e-mail",
  },
  {
    value: "+55 (75) 9 9195-2463",
    copyLabel: "Copiar telefone",
  },
];

export const links: BioLink[] = [
  {
    label: "Currículo",
    href: "https://eryktavares-portfolio.netlify.app/assets/download/EricTavares-CV.pdf",
    icon: "/icons/cv.svg",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/eryk-t-7879a7ba/",
    icon: "/icons/linkedin.svg",
    external: true,
  },
  {
    label: "Portfólio",
    href: "https://eryktavares-portfolio.netlify.app/home",
    icon: "/icons/portfolio.svg",
    external: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/ErykTavares",
    icon: "/icons/github.svg",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/dev_eryktavares/?hl=pt-br",
    icon: "/icons/instagram.svg",
    external: true,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCvLrUAMzmxB-H0iK8H7ReQg",
    icon: "/icons/youtube.svg",
    external: true,
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=557591952463",
    icon: "/icons/whatsapp.svg",
    external: true,
  },
  {
    label: "Discord",
    href: "https://discord.com/users/859431514449379358",
    icon: "/icons/discord.svg",
    external: true,
  },
];
