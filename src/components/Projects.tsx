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
    <section id="projects" className="section-padding bg-white dark:bg-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-cyan-400/10 dark:bg-cyan-600/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400/10 dark:bg-blue-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="container-custom relative z-10">
          <div className="text-center mb-20 animate-slide-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-slate-900 dark:text-white">Featured </span>
              <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Here are some of my recent projects that showcase my skills and passion for development
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="card-modern p-0 group animate-slide-up h-full flex flex-col"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Project header with gradient */}
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden rounded-t-3xl`}>
                  {/* Subtle pattern overlay */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fill-opacity='0.1'%3E%3Cpath d='M20 20c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4 4 1.79 4 4zm0-20c0 2.21-1.79 4-4 4s-4-1.79-4-4 1.79-4 4-4 4 1.79 4 4z'/%3E%3C/g%3E%3C/svg%3E")`
                  }}></div>
                  
                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-2xl animate-float"></div>
                  <div className="absolute top-8 left-8 w-8 h-8 bg-white/15 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
                  
                  {/* Action buttons */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex-1 text-center py-2 text-sm"
                    >
                      <Github className="w-4 h-4 mx-auto mb-1" />
                      View Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex-1 text-center py-2 text-sm"
                      >
                        <ExternalLink className="w-4 h-4 mx-auto mb-1" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Project content */}
                <div className="p-8 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 group-hover:gradient-text transition-all duration-300">
                    {project.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  
                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors duration-300"
                        style={{ animationDelay: `${(index + techIndex) * 100}ms` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );
};

export default Projects;
