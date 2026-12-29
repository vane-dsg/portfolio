// Textos da home e da interface, um arquivo por idioma. Os textos dos cases ficam em src/cases/<case>/
import { createContext, useContext } from "react";
import pt from "./pt.js";
import en from "./en.js";
import es from "./es.js";

export const CONTENT = { pt, en, es }; // a ordem é a da lista de idiomas
export const LANGS = Object.keys(CONTENT);
export const SECTIONS = ["inicio", "trabalho", "sobre"]; // seções da home, na ordem do menu; também são as âncoras (/#sobre)

export const TextsContext = createContext(pt);
export const useTexts = () => useContext(TextsContext);
