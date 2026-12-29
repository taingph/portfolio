import { skillCategories } from "@/data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section className="section wrap" id="skills">
      <Reveal as="h2" className="heading">
        Skills, <em>from data to deployment</em>
      </Reveal>
      <dl className="skills">
        {skillCategories.map((category) => (
          <Reveal key={category.name}>
            <dt>{category.name}</dt>
            <dd>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
