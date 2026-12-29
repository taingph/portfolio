import Image from "next/image";
import { educationEntries } from "@/data/education";
import { formatPeriod } from "@/lib/format";

export default function Education() {
  return (
    <section className="section wrap" id="education">
      <h2 className="heading">
        Education, <em>all in computer science</em>
      </h2>
      <ul className="education">
        {educationEntries.map((entry) => (
          <li key={entry.degree}>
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
          </li>
        ))}
      </ul>
    </section>
  );
}
