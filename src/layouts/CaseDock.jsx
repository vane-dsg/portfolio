import { useContext } from "react";
import { GhostButton } from "../components/base/Buttons.jsx";
import { ICONS } from "../components/base/Icons.jsx";
import { LanguageMenu } from "../components/base/LanguageMenu.jsx";
import { PickMenu } from "../components/base/PickMenu.jsx";
import { SocialLinks } from "../components/base/SocialLinks.jsx";
import { ThemeButton } from "../components/base/Theme.jsx";
import { useTexts } from "../conteudo/index.js";
import { enderecoHome } from "../rotas.js";
import { CloseCaseContext } from "./CaseSheet.jsx";

// dock dos cases: a barra da home, com as seções escritas. Em telas pequenas as seções viram uma lista, como a dos idiomas
export function CaseDock({ tabs, active, go, onLang }) {
  const t = useTexts(),
    u = t.casePage,
    close = useContext(CloseCaseContext);
  return (
    <div className="dock dock--case">
      <div className="dock-tools">
        <GhostButton as="a" href={enderecoHome} variant="icon" className="dock-btn" aria-label={u.home} onClick={close}>
          {ICONS.home}
        </GhostButton>
        <nav aria-label={u.nav}>
          <div className="dock-tabs">
            {tabs.map(([id, name], i) => (
              <button type="button" key={id} className="dock-tab" aria-current={i === active ? "true" : undefined} onClick={() => go(i)}>
                {name}
              </button>
            ))}
          </div>
          <PickMenu
            className="dock-pick"
            label={u.nav}
            name={`${tabs[active][1]}, ${u.nav}`}
            current={active}
            options={tabs.map(([id, name]) => ({ key: id, text: name }))}
            onPick={(_, i) => go(i)}
          >
            {tabs[active][1]}
          </PickMenu>
        </nav>
        <LanguageMenu onLang={onLang} />
        <ThemeButton className="dock-btn" />
      </div>
      <div className="dock-side">
        <SocialLinks className="dock-btn" />
      </div>
    </div>
  );
}
