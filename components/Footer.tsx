import { ArrowUp, ArrowUpRight } from "lucide-react";
import CopyEmail from "@/components/CopyEmail";
import Logo from "@/components/Logo";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <div className="contact-grid">
          <div className="contact-main">
            <h2 id="contact-heading">
              Tell me the problem in two lines, and I’ll tell you honestly if I can help.
            </h2>
            <p className="invite-links"><a href={"mailto:" + SITE.email}>Write to me</a></p>
            <CopyEmail />
            <div className="contact-socials">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={SITE.x} target="_blank" rel="noopener noreferrer" aria-label="X (@GargeyaS)">
                X <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <a className="website-card" href={SITE.website} target="_blank" rel="me noopener noreferrer">
            <span className="website-card-top">
              Beyond the CV <ArrowUpRight size={20} aria-hidden="true" />
            </span>
            <h3>
              A little more
              <br />
              {" "}of my world.
            </h3>
            <p>The things I build, the ideas I write about, and the questions I keep following.</p>
            <span className="website-card-url">
              sgargeya.com <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </a>
        </div>

        <div className="footer-bottom">
          <div className="footer-identity">
            <Logo variant="onDark" size={26} alt="" />
            <span>
              {SITE.name}
              <span className="footer-copyright" suppressHydrationWarning>© {new Date().getFullYear()}</span>
            </span>
          </div>
          <p>
            Jaipur, India <span aria-hidden="true">·</span> Remote
          </p>
          <a href="#bio" className="back-to-top">
            Back to the poster <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
