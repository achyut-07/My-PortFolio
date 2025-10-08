import { ExternalLink, Github } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  gradient: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: 'AI Job Guide',
      description: 'An intelligent job guidance platform that uses AI to help users find the best career paths and job opportunities. Features personalized recommendations, skill assessments, and career roadmaps.',
      techStack: ['React', 'Node.js', 'AI/ML', 'MongoDB'],
      githubUrl: 'https://github.com/achyut-07/Ai_Job_Guide',
      liveUrl: 'https://ai-job-guide.vercel.app',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'CFO Helper',
      description: 'A comprehensive financial management tool designed to assist CFOs and financial professionals. Includes financial analytics, reporting, budgeting, and forecasting capabilities.',
      techStack: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
      githubUrl: 'https://github.com/achyut-07/CFO-Helper',
      liveUrl: 'https://cfo-helper-six.vercel.app',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Fullstack Chat App',
      description: 'A real-time chat application with modern UI/UX, featuring private messaging, group chats, online status, and file sharing. Built with the MERN stack and Socket.io for real-time communication.',
      techStack: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
      githubUrl: 'https://github.com/achyut-07/fullstack-chat-app-Deployment',
      liveUrl: 'https://fullstack-chat-app-frontend-np9p.onrender.com/',
      gradient: 'from-green-500 to-teal-500',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent">
              Projects
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 mx-auto mb-6 rounded-full animate-pulse"></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              Here are some of my recent projects that showcase my skills and passion for development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group relative border border-gray-100 animate-slide-up h-full flex flex-col`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Animated border gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
                
                {/* Enhanced gradient header with floating shapes */}
                <div className={`h-52 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  {/* Floating animated shapes */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-white/10 rounded-full animate-pulse"></div>
                  <div className="absolute top-8 left-8 w-8 h-8 bg-white/20 rounded-full animate-bounce" style={{ animationDelay: '1s' }}></div>
                  <div className="absolute bottom-8 right-8 w-12 h-12 bg-white/15 rounded-lg rotate-45 animate-spin" style={{ animationDuration: '8s' }}></div>
                  
                  {/* Glassmorphism overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent group-hover:from-black/40 transition-all duration-500"></div>
                  
                  {/* Enhanced action buttons */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/95 backdrop-blur-md rounded-xl text-sm font-medium text-gray-900 hover:bg-white transition-all duration-300 shadow-lg border border-white/20 flex-1"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white/95 backdrop-blur-md rounded-xl text-sm font-medium text-gray-900 hover:bg-white transition-all duration-300 shadow-lg border border-white/20 flex-1"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </a>
                    )}
                  </div>
                </div>

                {/* Enhanced content section */}
                <div className="p-6 relative flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300 flex-1">
                    {project.description}
                  </p>
                  
                  {/* Enhanced tech stack badges */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-full text-xs font-medium border border-blue-100 hover:from-blue-100 hover:to-indigo-100 transition-colors duration-300 cursor-default"
                        style={{ animationDelay: `${(index + techIndex) * 100}ms` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Subtle decorative element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-transparent to-blue-50 rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
