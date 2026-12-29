import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { App } from "./App.jsx";
import { atualizarEnderecoAntigo } from "./rotas.js";

atualizarEnderecoAntigo();

// ao recarregar no meio da home, o navegador já rolou o HTML pronto. As animações de rolagem precisam nascer com a página
// no topo (senão o ScrollTrigger falha), então a página sobe, monta e volta para onde estava, tudo antes de aparecer
const posicao = window.scrollY;
if (posicao) window.scrollTo(0, 0);
flushSync(() => createRoot(document.getElementById("root")).render(<App />));
if (posicao && !location.hash) window.scrollTo(0, posicao);
