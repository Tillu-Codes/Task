import { useEffect, useRef, useState } from "react";
import introSrc from "../../assets/videos/introvid.mp4?url";
import "./IntroVideo.css";

/**
 * Full-screen intro. The clip is shown smaller than the viewport, and the space
 * around it is the clip's own near-black backdrop, so the edges disappear.
 * Calls onExitStart as the fade begins (so the home page can mount underneath)
 * and onDone once the overlay is gone.
 */
export default function IntroVideo({
  onExitStart,
  onDone,
}: {
  onExitStart?: () => void;
  onDone: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const doneRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    setLeaving(true);
    onExitStart?.();
    window.setTimeout(onDone, 680);
  };

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    setBlocked(false);
    const p = v.play();
    if (p) p.catch(() => setBlocked(true));
  };

  // Autoplay can be refused (battery saver, strict browser settings). The
  // `autoPlay muted playsInline` attributes handle the normal case; this is
  // the fallback that offers a play button plus the always-present skip.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const p = v.play();
    if (p) p.catch(() => setBlocked(true));

    const onPlaying = () => setBlocked(false);
    v.addEventListener("playing", onPlaying);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      v.removeEventListener("playing", onPlaying);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={"intro" + (leaving ? " is-leaving" : "")} role="dialog" aria-label="Intro video">
      <div className="intro-stage">
        <video
          ref={videoRef}
          className="intro-video"
          src={introSrc}
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finish}
          onError={finish}
        />

        {blocked && (
          <button type="button" className="intro-play" onClick={play}>
            <span className="intro-play-ring">
              <svg viewBox="0 0 10 10" aria-hidden="true">
                <path d="M1.6 .9v8.2L8.6 5z" fill="currentColor" />
              </svg>
            </span>
            <span>Play intro</span>
          </button>
        )}
      </div>
    </div>
  );
}
