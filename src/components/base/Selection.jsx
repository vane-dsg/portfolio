import { useLayoutEffect, useRef } from "react";

// contorno de seleção com as quatro alças; a cor vem de --sel. Com size, mostra embaixo o tamanho real da caixa em pixels, atualizado enquanto ela cresce
export function Selection({ size }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (!size) return;
    const box = ref.current,
      tag = box.querySelector(".sel-size"),
      read = () => {
        tag.textContent = `${Math.round(box.offsetWidth)} × ${Math.round(box.offsetHeight)}`;
      };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(box);
    return () => ro.disconnect();
  }, [size]);
  return (
    <div className="sel" aria-hidden="true" ref={ref}>
      {["tl", "tr", "bl", "br"].map(c => (
        <i className={`at-${c}`} key={c} />
      ))}
      {size && <span className="sel-size" />}
    </div>
  );
}
