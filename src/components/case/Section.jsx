import { useTexts } from "../../conteudo/index.js";

// seção do case. id: o mesmo do título dela. aba: põe a seção no índice da barra de navegação; é uma chave de "tabs" (src/conteudo/pt.js) ou o próprio nome
export function Section({ id, aba, className = "", children }) {
  const { tabs } = useTexts().casePage;
  return (
    <section className={`st-sec st-w ${className}`.trim()} aria-labelledby={id} data-aba={aba && (tabs[aba] || aba)}>
      {children}
    </section>
  );
}
