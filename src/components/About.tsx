import Image from "next/image";
import { MapPin } from "lucide-react";
import { aboutText, personalInfo } from "@/data/personal";
import { services } from "@/data/services";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section wrap" id="about">
      <Reveal as="h2" className="label">
        About
      </Reveal>
      <Reveal as="p" className="statement" index={1}>
        <span>Research ideas in.</span>
        <br />
        Usable systems out.
      </Reveal>
      <div className="about-grid">
        <Reveal className="portrait">
          <Image
            src={personalInfo.avatar}
            alt={`${personalInfo.name} speaking at a podium`}
            width={520}
            height={520}
            sizes="(max-width: 800px) 90vw, 340px"
          />
          <p>
            <strong>{personalInfo.name}</strong>
            <span>
              <MapPin size={14} aria-hidden /> {personalInfo.location}
            </span>
          </p>
        </Reveal>
        <Reveal className="about-text" index={1}>
          {aboutText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
      <ul className="services">
        {services.map((service, i) => (
          <Reveal as="li" key={service.title} index={i}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
