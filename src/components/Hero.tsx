import { Github, Linkedin, ArrowDown, Code2, Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  // Typing Animation
  const roles = [
    "Full Stack Developer",
    "AI Enthusiast", 
    "Problem Solver",
    "Tech Innovator"
  ];
  
  const [currentRole, setCurrentRole] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const current = roles[currentRole];
      
      if (isDeleting) {
        setCurrentText(current.substring(0, currentText.length - 1));
        setTypingSpeed(75);
      } else {
        setCurrentText(current.substring(0, currentText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && currentText === current) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && currentText === '') {
        setIsDeleting(false);
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRole, typingSpeed, roles]);

  // Custom Icons for Coding Platforms - Authentic designs
  const PlatformIcon = ({ platform }: { platform: string }) => {
    const iconProps = "w-5 h-5";
    
    switch (platform) {
      case 'LeetCode':
        return (
          <svg className={iconProps} viewBox="0 0 24 24" fill="none">
            <path d="M16.102 17.93l-2.697 2.607c-.466.467-1.111.662-1.823.662s-1.357-.195-1.824-.662l-4.332-4.363c-.467-.467-.702-1.15-.702-1.863s.235-1.357.702-1.824l4.319-4.38c.467-.467 1.125-.645 1.837-.645s1.357.195 1.823.662l2.697 2.606c.514.515 1.365.497 1.9-.038.535-.536.553-1.387.039-1.901l-2.609-2.636a5.055 5.055 0 0 0-2.445-1.337l2.467-2.503c.516-.514.498-1.366-.037-1.901-.535-.535-1.387-.552-1.902-.038l-10.1 10.101c-.981.982-1.494 2.337-1.494 3.835 0 1.498.513 2.895 1.494 3.875l4.347 4.361c.981.979 2.337 1.452 3.834 1.452s2.853-.512 3.835-1.494l2.609-2.637c.514-.514.496-1.365-.039-1.9s-1.386-.553-1.899-.039z" fill="#FFA116"/>
            <path d="m20.811 13.01-10.49-10.49c-.435-.435-.435-1.14 0-1.576.436-.435 1.141-.435 1.576 0L21.387 10.433c.435.435.435 1.141 0 1.576-.435.436-1.141.436-1.576.001z" fill="#B3B3B3"/>
          </svg>
        );
      case 'CodeChef':
        return (
          <svg className={iconProps} viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" fill="#5B4638"/>
            <path d="M7.5 8.5c0-.828.672-1.5 1.5-1.5h6c.828 0 1.5.672 1.5 1.5v7c0 .828-.672 1.5-1.5 1.5H9c-.828 0-1.5-.672-1.5-1.5v-7z" fill="#FFFFFF"/>
            <path d="M9.5 9.5h5v1h-5v-1zm0 2h5v1h-5v-1zm0 2h3v1h-3v-1z" fill="#5B4638"/>
            <path d="M12 6c.414 0 .75-.336.75-.75S12.414 4.5 12 4.5s-.75.336-.75.75S11.586 6 12 6z" fill="#FF6B35"/>
          </svg>
        );
      case 'Codeforces':
        return (
          <svg className={iconProps} viewBox="0 0 24 24" fill="none">
            <rect x="2" y="8" width="4" height="12" rx="1" fill="#1976D2"/>
            <rect x="10" y="5" width="4" height="15" rx="1" fill="#1976D2"/>
            <rect x="18" y="2" width="4" height="18" rx="1" fill="#1976D2"/>
            <circle cx="4" cy="6" r="1.5" fill="#FF5722"/>
            <circle cx="12" cy="3" r="1.5" fill="#4CAF50"/>
            <circle cx="20" cy="1" r="1" fill="#FFC107"/>
          </svg>
        );
      default:
        return (
          <svg className={iconProps} viewBox="0 0 24 24" fill="currentColor">
            <path d="M14.6 16.6l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4zm-5.2 0L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4z"/>
          </svg>
        );
    }
  };
    const codingProfiles = [
    { name: 'LeetCode', url: 'https://leetcode.com/u/achyutanand_07/' },
    { name: 'CodeChef', url: 'https://www.codechef.com/users/achyut07' },
    { name: 'Codeforces', url: 'https://codeforces.com/profile/achyutanandsingh9' },
    { name: 'GitHub', url: 'https://github.com/achyut-07' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/pawanachyutanand/' },
  ];

  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden particles-bg">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 dark:bg-blue-600/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400/20 dark:bg-cyan-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-400/10 dark:bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow"></div>

      <div className="container-custom section-padding relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            {/* Greeting */}
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-full text-sm font-medium text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700/50">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                Available for opportunities
              </span>
            </div>

            {/* Main heading */}
            <div className="animate-slide-up space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="block text-slate-900 dark:text-white">Hi, I'm</span>
                <span className="block gradient-text">Pawan Achyutanand</span>
              </h1>
              
              {/* Typing animation */}
              <div className="h-16 flex items-center justify-center lg:justify-start">
                <span className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 font-medium">
                  {currentText}
                  <span className="animate-pulse ml-1 text-blue-500">|</span>
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl animate-slide-up-delay-1 leading-relaxed">
              Passionate about solving complex problems through code and building innovative solutions that make a difference in the digital world.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up-delay-2">
              <button 
                onClick={scrollToProjects}
                className="btn-primary group"
              >
                <Code2 className="w-5 h-5" />
                View My Work
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>
              
              <a 
                href="mailto:pawanachyutanand@gmail.com"
                className="btn-secondary"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Links */}
            <div className="flex justify-center lg:justify-start gap-6 animate-slide-up-delay-3">
              {codingProfiles.map((profile, index) => (
                <a
                  key={index}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-slate-700/50 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {profile.name === 'GitHub' ? (
                    <Github className="w-6 h-6 text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  ) : profile.name === 'LinkedIn' ? (
                    <Linkedin className="w-6 h-6 text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  ) : (
                    <div className="text-slate-600 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      <PlatformIcon platform={profile.name} />
                    </div>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Right side - Profile image */}
          <div className="flex-1 flex justify-center lg:justify-end animate-slide-up-delay-1">
            <div className="relative">
              {/* Main image container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Gradient border */}
                <div className="absolute inset-0 gradient-bg rounded-3xl animate-gradient"></div>
                
                {/* Image */}
                <div className="absolute inset-2 bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/Achyut%20Photo.jpg"
                    alt="Pawan Achyutanand"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating decorations */}
                <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl animate-float shadow-lg"></div>
                <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full animate-float shadow-lg" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/4 -left-8 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg animate-float shadow-lg" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-300 dark:border-slate-600 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-slate-400 dark:bg-slate-500 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
