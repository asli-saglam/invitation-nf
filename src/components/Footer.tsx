import { config } from "../config";
import { assetFiles } from "../layout";
import { Asset } from "./Asset";
import { Monogram } from "./Monogram";

type FooterProps = {
  onBack: () => void;
};

export function Footer({ onBack }: FooterProps) {
  return (
    <footer className="footer reveal-late">
      <Asset file={assetFiles.footerBg} alt="" className="footer-bg" />
      <div className="footer-shade" />
      <div className="footer-copy">
        <p className="with-love">{config.footer.withLove}</p>
        <Monogram />
        <p className="contact">{config.footer.contact}</p>
        <a className="email" href={`mailto:${config.footer.email}`}>
          {config.footer.email}
        </a>
        <button type="button" className="back-link" onClick={onBack}>
          {config.footer.back}
        </button>
      </div>
    </footer>
  );
}
