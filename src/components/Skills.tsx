import { Code, Database, Wrench, Layers } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: typeof Code;
  skills: Skill[];
  color: string;
  bgColor: string;
}

const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: Code,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      skills: [
        { name: 'JavaScript/TypeScript', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'Java', level: 80 },
        { name: 'C++', level: 85 },
        { name: 'SQL', level: 75 },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: Layers,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'Express', level: 80 },
        { name: 'Tailwind CSS', level: 90 },
        { name: 'Next.js', level: 75 },
      ],
    },
    {
      title: 'Databases',
      icon: Database,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'MySQL', level: 75 },
        { name: 'Supabase', level: 80 },
        { name: 'Redis', level: 70 },
      ],
    },
    {
      title: 'Tools & Technologies',
      icon: Wrench,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'Docker', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Vite', level: 85 },
        { name: 'REST APIs', level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Skills & Tech Stack
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and expertise across various domains
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`${category.bgColor} p-3 rounded-lg`}>
                      <Icon className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-5">
                    {category.skills.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-700 font-medium">
                            {skill.name}
                          </span>
                          <span className="text-gray-500 text-sm font-medium">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${skill.level}%`,
                              backgroundColor: 
                                category.title === 'Programming Languages' ? '#2563eb' :
                                category.title === 'Frameworks & Libraries' ? '#16a34a' :
                                category.title === 'Databases' ? '#9333ea' :
                                category.title === 'Tools & Technologies' ? '#ea580c' :
                                '#3b82f6'
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-3">Always Learning</h3>
            <p className="text-blue-50 max-w-2xl mx-auto">
              I believe in continuous learning and staying updated with the latest technologies.
              Currently exploring Cloud Computing, DevOps, and Advanced System Design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
