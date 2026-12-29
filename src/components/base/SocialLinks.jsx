import { ExtLink } from "./Buttons.jsx";
import { ICONS } from "./Icons.jsx";
import { LINKS } from "../../conteudo/contato.js";

export const SocialLinks = ({ className }) => (
  <>
    <ExtLink variant="icon" className={className} href={LINKS.linkedin} label="LinkedIn">
      {ICONS.linkedin}
    </ExtLink>
    <ExtLink variant="icon" className={className} href={LINKS.instagram} label="Instagram">
      {ICONS.instagram}
    </ExtLink>
  </>
);
