import Image from "next/image";
import { educationEntries } from "@/data/education";
import { formatPeriod } from "@/lib/format";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <section className="section wrap" id="education">
      <Reveal as="h2" className="heading">
        Education, <em>all in computer science</em>
      </Reveal>
      <ul className="education">
        {educationEntries.map((entry, i) => (
          <Reveal as="li" key={entry.degree} index={i}>
            <p className="period">{formatPeriod(entry.period)}</p>
            <h3>{entry.degree}</h3>
            <div className="school">
              <Image src={entry.logo} alt="" width={40} height={40} />
              <p>{entry.institution.replace(" — ", ", ")}</p>
            </div>
            {entry.gpa && (
              <p className="gpa">
                GPA <strong>{entry.gpa}</strong>
              </p>
            )}
            {entry.achievements && (
              <ul className="bullets">
                {entry.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
