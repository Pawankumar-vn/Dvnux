import React from "react";

export type DistroKey =
  | "ubuntu"
  | "debian"
  | "fedora"
  | "arch"
  | "centos"
  | "kali";

interface DistroMeta {
  label: string;
  src: string;
  bgClass: string;
}

const DISTRO_LOGOS: Record<DistroKey, DistroMeta> = {
  ubuntu: {
    label: "Ubuntu",
    src: "https://cdn.simpleicons.org/ubuntu/E95420",
    bgClass: "bg-orange-500/10 border-orange-500/25",
  },
  debian: {
    label: "Debian",
    src: "https://cdn.simpleicons.org/debian/D70A53",
    bgClass: "bg-rose-500/10 border-rose-500/25",
  },
  fedora: {
    label: "Fedora",
    src: "https://cdn.simpleicons.org/fedora/51A2DA",
    bgClass: "bg-blue-500/10 border-blue-500/25",
  },
  arch: {
    label: "Arch Linux",
    src: "https://cdn.simpleicons.org/archlinux/1793D1",
    bgClass: "bg-sky-500/10 border-sky-500/25",
  },
  centos: {
    label: "CentOS / Rocky / AlmaLinux",
    src: "https://cdn.simpleicons.org/centos/932279",
    bgClass: "bg-purple-500/10 border-purple-500/25",
  },
  kali: {
    label: "Kali Linux",
    src: "https://cdn.simpleicons.org/kalilinux/557C94",
    bgClass: "bg-slate-500/15 border-slate-500/30",
  },
};

export const LINUX_LOGO_URL =
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg";

interface DistroLogoProps {
  distro: DistroKey | string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<DistroLogoProps["size"]>, { box: string; img: string }> = {
  sm: { box: "w-9 h-9 rounded-lg p-1.5", img: "w-5 h-5" },
  md: { box: "w-12 h-12 rounded-xl p-2", img: "w-7 h-7" },
  lg: { box: "w-16 h-16 rounded-2xl p-3", img: "w-10 h-10" },
  xl: { box: "w-20 h-20 rounded-2xl p-3.5", img: "w-12 h-12" },
};

const DistroLogo: React.FC<DistroLogoProps> = ({
  distro,
  size = "md",
  className = "",
}) => {
  const key = (distro in DISTRO_LOGOS ? distro : "ubuntu") as DistroKey;
  const meta = DISTRO_LOGOS[key];
  const dims = SIZE_CLASSES[size];

  return (
    <div
      className={`inline-flex items-center justify-center border shrink-0 ${dims.box} ${meta.bgClass} ${className}`}
    >
      <img
        src={meta.src}
        alt={`${meta.label} logo`}
        className={`${dims.img} object-contain`}
        loading="lazy"
      />
    </div>
  );
};

export default DistroLogo;
