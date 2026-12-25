import { forwardRef } from "react";
import { config } from "../config";
import { assetFiles } from "../layout";
import { Asset } from "./Asset";

type IntroProps = {
  ready: boolean;
  onOpen: () => void;
};

function wordsOf(text: string) {
  return text.split(/\s+/).filter(Boolean);
}

export const Intro = forwardRef<HTMLButtonElement, IntroProps>(function Intro(
  { ready, onOpen },
  ref,
) {
  const introWords = wordsOf(config.intro);

  return (
    <button
      ref={ref}
      type="button"
      className="intro"
      onClick={onOpen}
      disabled={!ready}
      aria-label={config.openCta}
    >
      <Asset file={assetFiles.introBg} alt="" className="intro-bg" />
      <span className="intro-copy intro-kicker">
        {introWords.map((word) => (
          <span className="intro-word" key={word}>
            {word}
          </span>
        ))}
      </span>
      <span className="intro-copy intro-names">
        <span className="intro-word">{config.name1}</span>
        <span className="intro-word intro-amp">&</span>
        <span className="intro-word">{config.name2}</span>
      </span>
      <span className="intro-seal-wrap">
        <span className="intro-seal">
          <Asset file={assetFiles.seal} alt="" />
          <span className="seal-initials">
            {config.initials[0]} & {config.initials[1]}
          </span>
        </span>
      </span>
      <span className="intro-cta">{config.openCta}</span>
    </button>
  );
});
