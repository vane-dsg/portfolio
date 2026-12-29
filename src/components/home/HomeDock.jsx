import { GhostButton } from "../base/Buttons.jsx";
import { ICONS } from "../base/Icons.jsx";
import { LanguageMenu } from "../base/LanguageMenu.jsx";
import { SocialLinks } from "../base/SocialLinks.jsx";
import { ThemeButton } from "../base/Theme.jsx";
import { SECTIONS, useTexts } from "../../conteudo/index.js";

// dock da home: seções, na ordem da página, idioma e tema; depois da divisória, as redes
const DOCK = ["home", "cases", "user"];

export function HomeDock({ active, go, onLang }) {
  const t = useTexts();
  return (
    <div className="dock">
      <div className="dock-tools">
        <nav aria-label={t.navLabel}>
          {SECTIONS.map((id, i) => (
            <GhostButton
              as="a"
              href={`#${id}`}
              key={id}
              variant="icon"
              className="dock-btn"
              aria-label={t.sections[i]}
              aria-current={active === i ? "true" : undefined}
              onClick={e => {
                e.preventDefault();
                go(i);
              }}
            >
              {ICONS[DOCK[i]]}
            </GhostButton>
          ))}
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
