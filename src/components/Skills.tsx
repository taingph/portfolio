import { skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section className="section wrap" id="skills">
      <h2 className="heading">
        Skills, <em>from data to deployment</em>
      </h2>
      <dl className="skills">
        {skillCategories.map((category) => (
          <div key={category.name}>
            <dt>{category.name}</dt>
            <dd>
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
