import { ArrowUpRight } from "lucide-react";
import { certificationEntries } from "@/data/certifications";
import Reveal from "./Reveal";

export default function Certifications() {
  return (
    <section className="section wrap" id="certifications">
      <Reveal as="h2" className="heading">
        Certifications, <em>each one linked</em>
      </Reveal>
      <ul className="certificates">
        {certificationEntries.map((entry) => (
          <Reveal as="li" key={entry.name + entry.date}>
            <a href={entry.url} target="_blank" rel="noopener noreferrer">
              <span className="period">{entry.date}</span>
              <span className="certificate-name">
                {entry.name.replace(" — ", ": ")}
                {entry.result && <span className="result">{entry.result}</span>}
              </span>
              <span className="provider">{entry.provider}</span>
              <ArrowUpRight size={18} aria-hidden />
              <span className="sr-only">Opens the certificate in a new tab</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
