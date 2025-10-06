import { Github, Linkedin, Code } from 'lucide-react';

const Hero = () => {
  const codingProfiles = [
    { name: 'LeetCode', url: 'https://leetcode.com/u/achyutanand_07/', icon: Code },
    { name: 'CodeChef', url: 'https://www.codechef.com/users/achyut07', icon: Code },
    { name: 'Codeforces', url: 'https://codeforces.com/profile/achyutanandsingh9', icon: Code },
    { name: 'GitHub', url: 'https://github.com/achyut-07', icon: Github },
  ];

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pawanachyutanand/', icon: Linkedin },
  ];

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            {/* Left side - Text content */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium animate-fade-in">
                Welcome to my portfolio
              </div>

              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 animate-slide-up">
                Hi, I'm <span className="text-blue-600">Pawan Achyutanand</span>
              </h1>

              <p className="text-xl md:text-2xl text-gray-600 mb-8 animate-slide-up-delay-1">
                Aspiring Software Developer | Competitive Programmer
              </p>

              <p className="text-lg text-gray-500 mb-12 max-w-2xl lg:max-w-none animate-slide-up-delay-2">
                Passionate about solving complex problems through code and building innovative solutions that make a difference.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8 animate-slide-up-delay-3">
                {codingProfiles.map((profile) => {
                  const Icon = profile.icon;
                  return (
                    <a
                      key={profile.name}
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-3 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-600 hover:shadow-lg transition-all duration-300 group"
                    >
                      <Icon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                      <span className="font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
                        {profile.name}
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="flex justify-center lg:justify-start gap-4 animate-slide-up-delay-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 flex items-center justify-center bg-white rounded-full border-2 border-gray-200 hover:border-blue-600 hover:shadow-lg transition-all duration-300 group"
                      aria-label={social.name}
                    >
                      <Icon className="w-5 h-5 text-gray-600 group-hover:text-blue-600 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right side - Profile Photo */}
            <div className="flex-shrink-0 animate-slide-up-delay-2">
              <div className="relative">
                <div className="w-80 h-80 rounded-full overflow-hidden border-8 border-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
                  <img 
                    src="/Achyut%20Photo.jpg" 
                    alt="Pawan Achyutanand" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full opacity-60 animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-cyan-100 rounded-full opacity-40 animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
