import { PickMenu } from "./PickMenu.jsx";
import { CONTENT, LANGS, useTexts } from "../../conteudo/index.js";

// seletor de idioma
export function LanguageMenu({ onLang }) {
  const t = useTexts();
  return (
    <PickMenu
      label={t.langLabel}
      name={`${t.code.toUpperCase()}, ${t.langLabel}: ${t.name}`}
      current={LANGS.indexOf(t.code)}
      onPick={onLang}
      options={LANGS.map(c => ({ key: c, text: CONTENT[c].name, hint: c.toUpperCase(), lang: CONTENT[c].html }))}
    >
      {t.code.toUpperCase()}
    </PickMenu>
  );
}
