import { Terminal, Database, Wrench, Layers } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: typeof Terminal;
  skills: Skill[];
  color: string;
  bgColor: string;
}

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);
  const skillCategories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      icon: Terminal,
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
    <section ref={sectionRef} id="skills" className="section-padding bg-white dark:bg-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-pink-400/10 dark:bg-pink-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-slate-900 dark:text-white">Skills & </span>
            <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical skills and expertise across various domains
          </p>
        </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <div
                  key={index}
                  className="card-modern group hover:scale-105 transition-all duration-500 animate-slide-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-4 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                        <Icon className={`w-8 h-8 ${category.color.replace('text-', 'text-').replace('-600', '-500')}`} />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:gradient-text transition-all duration-300">
                        {category.title}
                      </h3>
                    </div>

                    <div className="space-y-6">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skill.name} className="animate-slide-up" style={{ animationDelay: `${(index * 200) + (skillIndex * 50)}ms` }}>
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-slate-700 dark:text-slate-300 font-medium text-lg">
                              {skill.name}
                            </span>
                            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 text-sm font-medium rounded-full">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all duration-2000 ease-out"
                              style={{
                                width: isVisible ? `${skill.level}%` : '0%',
                                background: 
                                  category.title === 'Programming Languages' ? 'linear-gradient(90deg, #3b82f6, #1d4ed8)' :
                                  category.title === 'Frameworks & Libraries' ? 'linear-gradient(90deg, #10b981, #059669)' :
                                  category.title === 'Databases' ? 'linear-gradient(90deg, #8b5cf6, #7c3aed)' :
                                  category.title === 'Tools & Technologies' ? 'linear-gradient(90deg, #f59e0b, #d97706)' :
                                  'linear-gradient(90deg, #3b82f6, #1d4ed8)',
                                transitionDelay: `${(index * 100) + (skillIndex * 50)}ms`
                              }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card-modern bg-gradient-to-br from-blue-600 to-cyan-600 text-white text-center group hover:scale-105 transition-all duration-500 animate-slide-up" style={{ animationDelay: '800ms' }}>
            <div className="p-10">
              <h3 className="text-3xl font-bold mb-4 text-white">Always Learning</h3>
              <p className="text-blue-100 max-w-2xl mx-auto text-lg leading-relaxed">
                I believe in continuous learning and staying updated with the latest technologies.
                Currently exploring <span className="font-semibold text-white">Cloud Computing</span>, 
                <span className="font-semibold text-white"> DevOps</span>, and 
                <span className="font-semibold text-white"> Advanced System Design</span>.
              </p>
              <div className="flex justify-center gap-4 mt-6">
                <div className="w-3 h-3 bg-white/30 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-white/50 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                <div className="w-3 h-3 bg-white/70 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
};

export default Skills;
