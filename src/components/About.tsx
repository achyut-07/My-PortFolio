import { User, Target, Heart, Code, Zap, Trophy } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: User,
      title: "Who I Am",
      description: "A dedicated computer science student with a passion for technology and innovation",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "My Goals", 
      description: "To become a skilled software engineer and contribute to meaningful projects",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Heart,
      title: "What I Love",
      description: "Problem-solving, competitive programming, and building impactful solutions",
      color: "from-emerald-500 to-teal-500"
    }
  ];

  const skills = [
    { icon: Code, label: "Full Stack Development", level: 90 },
    { icon: Zap, label: "Problem Solving", level: 95 },
    { icon: Trophy, label: "Competitive Programming", level: 85 },
  ];

  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            <span className="text-slate-900 dark:text-white">About </span>
            <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Passionate developer crafting digital experiences with clean code and innovative solutions
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left side - Image */}
          <div className="animate-slide-up-delay-1">
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative">
                {/* Gradient border */}
                <div className="absolute inset-0 gradient-bg rounded-3xl animate-gradient"></div>
                
                {/* Image container */}
                <div className="absolute inset-2 bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/Achyut%20Photo.jpg"
                    alt="Pawan Achyutanand - About"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Floating skill indicators */}
                {skills.map((skill, index) => (
                  <div
                    key={index}
                    className="absolute bg-white/90 dark:bg-slate-800/90 backdrop-blur-xl rounded-2xl p-3 shadow-lg animate-float"
                    style={{
                      top: `${20 + index * 25}%`,
                      right: index % 2 === 0 ? '-10%' : 'auto',
                      left: index % 2 === 1 ? '-10%' : 'auto',
                      animationDelay: `${index * 0.5}s`
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <skill.icon className="w-5 h-5 text-blue-600" />
                      <div className="text-xs">
                        <div className="font-medium text-slate-700 dark:text-slate-300">{skill.label}</div>
                        <div className="w-16 h-1.5 bg-slate-200 dark:bg-slate-600 rounded-full mt-1">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="space-y-8 animate-slide-up-delay-2">
            {/* Highlights */}
            <div className="grid gap-6">
              {highlights.map((highlight, index) => (
                <div 
                  key={index}
                  className="card-modern p-6 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-2xl bg-gradient-to-br ${highlight.color} shadow-lg`}>
                      <highlight.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {highlight.title}
                      </h3>
                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Main description */}
            <div className="card-modern p-8 space-y-6">
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Hello! I'm a passionate computer science student with a deep interest in software development and competitive programming.
                I thrive on solving complex algorithmic challenges and building applications that solve real-world problems.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                My journey in coding began with curiosity and has evolved into a dedication to mastering data structures, algorithms,
                and modern development frameworks. I actively participate in coding competitions on platforms like LeetCode, CodeChef,
                and Codeforces to continuously sharpen my problem-solving skills.
              </p>
              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                I'm constantly learning new technologies and working on projects that challenge me to grow as a developer.
                My goal is to contribute to innovative solutions that make a positive impact on society while building a strong
                foundation for a successful career in software engineering.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
