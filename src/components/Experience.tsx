import Image from "next/image";
import { experienceEntries } from "@/data/experience";
import { formatPeriod } from "@/lib/format";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section className="section wrap" id="experience">
      <Reveal as="h2" className="heading">
        Experience, <em>as an AI engineer</em>
      </Reveal>
      <ol className="experience">
        {experienceEntries.map((entry) => {
          const [company, ...terms] = entry.company.split(" · ");
          return (
            <Reveal as="li" key={entry.role}>
              <div className="employer">
                {entry.logo && <Image src={entry.logo} alt="" width={48} height={48} />}
                <div>
                  <strong>{company}</strong>
                  <span>{terms.join(", ")}</span>
                  <span className="period">{formatPeriod(entry.period)}</span>
                </div>
              </div>
              <div>
                <h3>{entry.role}</h3>
                <ul className="bullets">
                  {entry.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
