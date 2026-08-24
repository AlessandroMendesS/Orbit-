import { TextPath } from "@/components/ui/text-path";

export function WaveBand({
  id = "transit",
  texto = "ORBIT",
  separador = "   •   ",
  invertido = true,
}) {
  return (
    <div
      id={id}
      className="relative h-[200px] w-full overflow-hidden border-y border-hairline bg-ink-sunken sm:h-[240px]"
    >
      <div className="pointer-events-none absolute inset-0 orbit-grid opacity-25" />

      <TextPath
        texto={texto}
        separador={separador}
        espaco={0}
        velocidade={30}
        invertido={invertido}
        frequenciaOnda={3}
        alturaOnda={100}
        fontSize={34}
        letterSpacing={2}
        fontWeight={600}
        corTexto="#FFFFFF"
        width="100%"
        height="100%"
      />
    </div>
  );
}
