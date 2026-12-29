import Image from "next/image";
import { MapPin } from "lucide-react";
import { aboutText, personalInfo } from "@/data/personal";
import { services } from "@/data/services";

export default function About() {
  return (
    <section className="section wrap" id="about">
      <h2 className="label">About</h2>
      <p className="statement">
        <span>Research ideas in.</span>
        <br />
        Usable systems out.
      </p>
      <div className="about-grid">
        <div className="portrait">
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
        </div>
        <div className="about-text">
          {aboutText.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <ul className="services">
        {services.map((service) => (
          <li key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
