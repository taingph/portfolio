import { personalInfo } from "@/data/personal";
import Reveal from "./Reveal";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <div aria-hidden="true">
        <Reveal as="p" className="wordmark">
          {personalInfo.name}
        </Reveal>
      </div>
      <div className="footer-links">
        <p>{personalInfo.title}, {personalInfo.location}</p>
        <a href={personalInfo.resumeViewUrl} target="_blank" rel="noopener noreferrer">
          View résumé
        </a>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
