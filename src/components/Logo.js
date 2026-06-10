import Image from "next/image";

const sources = {
  light: "/images/logo-light.png",
  dark: "/images/logo-dark.png",
};

const sizes = {
  default: 96,
  footer: 88,
  splash: 120,
  mobile: 80,
};

export default function Logo({ variant = "light", className = "", size = "default" }) {
  const h = sizes[size] || sizes.default;

  return (
    <Image
      src={sources[variant]}
      alt="SynovoLabsCare"
      width={400}
      height={302}
      className={`brand-logo brand-logo--${variant} brand-logo--${size} ${className}`}
      style={{ height: h, width: "auto" }}
      priority
    />
  );
}
