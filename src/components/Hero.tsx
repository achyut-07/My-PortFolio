import { Github, Linkedin } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  // Typing Animation
  const roles = [
    "Aspiring Software Developer",
    "DSA Programmer", 
    "Web Developer",
    "Competitive Programmer"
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

                          <p className="text-xl text-gray-600 mb-8">
              <span className="inline-block min-w-0">
                {currentText}
                <span className="animate-pulse">|</span>
              </span>
            </p>

              <p className="text-lg text-gray-500 mb-12 max-w-2xl lg:max-w-none animate-slide-up-delay-2">
                Passionate about solving complex problems through code and building innovative solutions that make a difference.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8 animate-slide-up-delay-3">
                              {codingProfiles.map((profile, index) => (
                <a
                  key={index}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
                >
                  {profile.name === 'GitHub' ? (
                    <Github className="w-5 h-5 text-blue-600" />
                  ) : profile.name === 'LinkedIn' ? (
                    <Linkedin className="w-5 h-5 text-blue-600" />
                  ) : (
                    <div className="text-blue-600">
                      <PlatformIcon platform={profile.name} />
                    </div>
                  )}
                  <span className="text-gray-700">{profile.name}</span>
                </a>
              ))}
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
