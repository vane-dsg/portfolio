import { useRef, useState } from "react";

// vídeo: imagem parada com o botão de reproduzir. Nunca começa sozinho, e nada é baixado do YouTube antes do clique
// video: endereço de um arquivo do projeto; youtube: código do vídeo (o que vem depois de "watch?v="). Um ou outro
// poster: imagem de capa, que também define a proporção; label: descrição do vídeo; play: texto do botão
export function VideoClip({ video, youtube, poster: [capa, , w, h], label, play, className = "" }) {
  const ref = useRef(null),
    [on, setOn] = useState(false);
  const start = () => {
    setOn(true);
    const v = ref.current;
    if (!v) return;
    v.play();
    v.focus({ preventScroll: true });
  };
  return (
    <div className={`clip ${className}`.trim()} style={{ "--ratio": `${w}/${h}` }}>
      {!youtube ? (
        <video
          ref={ref}
          src={video}
          poster={capa}
          width={w}
          height={h}
          aria-label={label}
          controls={on}
          tabIndex={on ? 0 : -1}
          loop
          muted
          playsInline
          preload="metadata"
        />
      ) : on ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&playsinline=1`}
          title={label}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          ref={el => el?.focus({ preventScroll: true })}
        />
      ) : (
        <img src={capa} width={w} height={h} alt="" />
      )}
      {!on && (
        <button type="button" className="clip-play" onClick={start} aria-label={`${play}. ${label}`}>
          <span>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.2v13.6a.9.9 0 0 0 1.37.77l11.1-6.8a.9.9 0 0 0 0-1.54L9.37 4.43A.9.9 0 0 0 8 5.2Z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
