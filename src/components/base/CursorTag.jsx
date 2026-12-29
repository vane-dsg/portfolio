// cursor com nome, como o de outra pessoa no Figma
export const CursorTag = ({ children }) => (
  <div className="role" aria-hidden="true">
    <div>
      <svg viewBox="0 0 22 22">
        <path d="M2 2 19 9 11.5 11.5 9 19Z" />
      </svg>
      <span>{children}</span>
    </div>
  </div>
);
