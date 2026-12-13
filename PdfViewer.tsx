import { useState } from "react";

/** Usa o leitor nativo do telemóvel e mantém a pré-visualização incorporada em desktop. */
export function PdfViewer({ url, title }: { url: string; title: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-full min-h-[55vh] w-full flex-col bg-black">
      {/* Em iOS e Android, abrir o PDF diretamente é mais fiável do que o leitor dentro de um iframe. */}
      <div className="flex min-h-[55vh] flex-col items-center justify-center gap-4 px-5 text-center sm:hidden">
        <p className="text-sm text-foreground/75">O certificado está disponível para consulta no leitor de documentos do teu dispositivo.</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-sm border border-electric/45 bg-electric/10 px-5 py-3 text-sm font-semibold text-electric transition-colors hover:bg-electric/20"
        >
          Abrir certificado PDF
        </a>
        <a href={url} download className="text-xs text-foreground/60 underline underline-offset-4">
          Descarregar documento
        </a>
      </div>
      <div className="hidden min-h-[55vh] flex-1 sm:block">
        {!failed ? (
          <iframe
            key={url}
            src={`${url}#view=FitH&toolbar=1&navpanes=0`}
            title={title}
            className="h-full min-h-[55vh] w-full border-0 bg-white"
            loading="eager"
            onError={() => setFailed(true)}
            allow="fullscreen"
          />
        ) : (
          <div className="flex min-h-[55vh] flex-col items-center justify-center gap-3 px-5 text-center">
            <p className="text-sm text-foreground/75">Não foi possível incorporar o documento neste navegador.</p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm border border-electric/45 px-3 py-2 text-sm text-electric hover:bg-electric/10"
            >
              Abrir PDF
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
