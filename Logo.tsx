/**
 * Logótipo oficial (originais em LOGO/, cópias derivadas em public/images/logo).
 * - "full": composição completa, com a assinatura dentro da imagem (rodapé).
 * - "header": recorte sem a linha da assinatura; a assinatura é texto real ao lado.
 */
const LOGOS = {
  full: { src: "/images/logo/metal-axis-soldador.webp", width: 360, height: 282 },
  header: { src: "/images/logo/metal-axis-header.png", width: 720, height: 444 },
} as const;

export function Logo({
  className = "",
  variant = "full",
}: {
  className?: string;
  variant?: keyof typeof LOGOS;
}) {
  const logo = LOGOS[variant];
  return (
    <img
      src={logo.src}
      alt="MetalAxis, Soluções em Metalomecânica"
      width={logo.width}
      height={logo.height}
      className={`${variant === "header" ? "h-[43px] sm:h-[50px]" : "h-12 sm:h-14"} w-auto ${className}`}
    />
  );
}

/** Separador da faixa: swoosh MA oficial, apresentado numa única cor (máscara CSS, sem deformar). */
export function MaSwoosh({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block aspect-[240/121] shrink-0 bg-electric ${className}`}
      style={{
        maskImage: "url(/images/logo/ma-swoosh.png)",
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}
