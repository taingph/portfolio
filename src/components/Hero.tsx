import { ArrowDown, Download } from "lucide-react";
import { personalInfo } from "@/data/personal";
import ExtrudedName from "./ExtrudedName";
import RunWindow from "./RunWindow";

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <h1>
            <ExtrudedName />
            <span className="sr-only">Tai </span>
            <span className="hero-line">
              <span className="dim">builds</span> <span className="tint">AI</span>{" "}
              <br />
              <span className="dim">you can</span>{" "}
              <span className="underlined">verify.</span>
            </span>
          </h1>
          <div className="hero-copy">
            <p>
              {personalInfo.name}, {personalInfo.title}.{" "}
              {personalInfo.tagline.replace("—", ", ")}
            </p>
            <div className="actions">
              <a className="button light" href="#projects">
                See projects <ArrowDown size={17} aria-hidden />
              </a>
              <a className="button ghost" href={personalInfo.resumeUrl} download>
                Download résumé <Download size={17} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap run-wrap">
        <RunWindow />
      </div>
    </>
  );
}
