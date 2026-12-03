import React from "react";
import Logo from "./Logo";

import { SocialIcon } from "./SocialIcon";
import { FaXTwitter, FaLinkedin, FaGithub } from "react-icons/fa6";
import { SiSubstack, SiBluesky } from "react-icons/si";

export function Footer() {
  const links = [
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/szczodrak/",
      label: "LinkedIn",
    },
    { icon: FaXTwitter, href: "https://x.com/mszczodrak", label: "X" },
    {
      icon: FaGithub,
      href: "https://github.com/mszczodrak",
      label: "GitHub",
    },
    {
      icon: SiSubstack,
      href: "https://substack.com/@mszczodrak",
      label: "Substack",
    },
    {
      icon: SiBluesky,
      href: "https://bsky.app/profile/mszczodrak.bsky.social",
      label: "Bluesky",
    },
  ];

  return (
    <footer className="bg-white border-t border-zinc-200 py-12">
      <div className="container mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo />

        <div className="flex gap-8">
          {links.map(({ icon, href, label }) => (
            <SocialIcon key={href} href={href} aria-label={label} icon={icon} />
          ))}
        </div>
      </div>
      <div className="container mx-auto px-6 md:px-12 lg:px-24 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-zinc-500 font-light">
        <p>
          &copy; {new Date().getFullYear()} Marcin Szczodrak. All rights
          reserved.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <a
            href="https://refractsystems.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            Refract Systems
          </a>
          <a
            href="https://virtmcu.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            VirtMCU
          </a>
          <a
            href="mailto:contact@marcin.phd"
            className="hover:text-zinc-900 transition-colors"
          >
            contact@marcin.phd
          </a>
          <a
            href="/llms.txt"
            className="hover:text-zinc-900 transition-colors font-mono text-xs"
          >
            llms.txt
          </a>
        </div>
      </div>
    </footer>
  );
}
