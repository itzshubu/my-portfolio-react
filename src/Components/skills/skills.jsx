import { useState } from "react";
import { SKILLS } from "../../util/data";
import Skillcard from "./skillcard/skillcard";
import Skillinfo from "./skillInfo/skillinfo";

function Skills() {
  const [data, setData] = useState(SKILLS[0]);
  return (
    <section className="section" id="Skills">
      <h2 className="section-title">Technical Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          {SKILLS.map((item) => (
            <Skillcard
              key={item.title}
              title={item.title}
              icon={item.icon}
              isActive={data.title === item.title}
              onSelect={() => setData(item)}
            />
          ))}
        </div>
        <div className="card md:min-h-[340px]">
          <Skillinfo title={data.title} skills={data.skills} />
        </div>
      </div>
    </section>
  );
}

export default Skills;
