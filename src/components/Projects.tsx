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
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Projects
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for development
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-gray-900 hover:bg-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-2 bg-white/90 backdrop-blur-sm rounded-lg text-sm font-medium text-gray-900 hover:bg-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium"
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
      </div>
    </section>
  );
};

export default Projects;
