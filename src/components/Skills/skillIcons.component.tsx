import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss,
} from "react-icons/si";

import { DiNodejsSmall } from "react-icons/di";

const icons = [
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiReact />, name: "React" },
  { icon: <SiNextdotjs />, name: "Next.js" },
  { icon: <DiNodejsSmall />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express" },
  { icon: <SiPostgresql />, name: "PostgreSQL" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiTailwindcss />, name: "TailwindCSS" },
];

const SkillIcons = () => {
  return (
    <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-4 lgl:mt-[8rem] mdl:mt-[5rem] mt-[3rem]">
      {icons.map((icon, index) => {
        return (
          <div
            key={index}
            className="flex flex-col items-center mb-4">
            <div className="text-normal sm:text-lg md:text-3xl mb-3">
              {icon.icon}
            </div>
            <p className="text-sm sm:text-sm md:text-base font-semibold font-inter">
              {icon.name}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default SkillIcons;
