import { GraduationCap, Trophy, BookOpen } from 'lucide-react';

const Academics = () => {
  const education = [
    {
      degree: 'Bachelor of Technology in Computer Science',
      institution: 'KL University, Bachupally, Hyderabad',
      period: '2023 - 2027',
      gpa: '9.91/10',
      description: 'Focused on Data Structures, Algorithms, Web Development, and Machine Learning. Achieved excellent academic performance with a CGPA of 9.91.',
    },
    {
      degree: 'Intermediate (Higher Secondary Education)',
      institution: 'Sri Chaitanya Junior College, Madeenaguda, Hyderabad',
      period: '2021 - 2023',
      gpa: '96.5%',
      description: 'Science stream with Mathematics, Physics, and Chemistry. Achieved outstanding performance with 96.5% marks.',
    },
  ];

  // Custom realistic icons
  const LeetCodeIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z" fill="#FFA116"/>
      <path d="m20.811 13.01-10.49-10.49c-.435-.435-.435-1.14 0-1.576.436-.435 1.141-.435 1.576 0L21.387 10.433c.435.435.435 1.141 0 1.576-.435.436-1.141.436-1.576.001z" fill="#B3B3B3"/>
    </svg>
  );

  const CodeChefIcon = () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="#5B4638"/>
      <path d="M7.5 8.5c0-.828.672-1.5 1.5-1.5h6c.828 0 1.5.672 1.5 1.5v7c0 .828-.672 1.5-1.5 1.5H9c-.828 0-1.5-.672-1.5-1.5v-7z" fill="#FFFFFF"/>
      <path d="M9.5 9.5h5v1h-5v-1zm0 2h5v1h-5v-1zm0 2h3v1h-3v-1z" fill="#5B4638"/>
      <path d="M12 6c.414 0 .75-.336.75-.75S12.414 4.5 12 4.5s-.75.336-.75.75S11.586 6 12 6z" fill="#FF6B35"/>
      <path d="M10 3.5h4v1h-4v-1z" fill="#FF6B35"/>
    </svg>
  );

  const achievements = [
    {
      icon: LeetCodeIcon,
      title: 'LeetCode Progress',
      description: 'Solved 200+ problems with a rating of 1645',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
    {
      icon: CodeChefIcon,
      title: 'CodeChef 2 Star',
      description: 'Achieved 2-star rating in competitive programming',
      color: 'text-amber-700',
      bg: 'bg-amber-50',
    },
    {
      icon: () => (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill="#FFD700"/>
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#FFA500" strokeWidth="1"/>
          <circle cx="12" cy="9" r="2" fill="#FF6B35"/>
        </svg>
      ),
      title: 'Hackathon Winner',
      description: 'First place in University Hackathon 2023',
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      icon: () => (
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="2" fill="#4285F4"/>
          <path d="M12 6L14 10H18L15 13L16 18L12 15L8 18L9 13L6 10H10L12 6Z" fill="white"/>
          <circle cx="18" cy="6" r="2" fill="#34A853"/>
          <circle cx="6" cy="18" r="2" fill="#EA4335"/>
          <circle cx="18" cy="18" r="2" fill="#FBBC04"/>
        </svg>
      ),
      title: 'Google Cloud Certified',
      description: 'Associate Cloud Engineer certification',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
  ];

  const certifications = [
    'AWS Certified Developer - Associate',
    'Meta Front-End Developer Professional Certificate',
    'MongoDB Certified Developer',
    'React - The Complete Guide (Udemy)',
  ];

  return (
    <section id="academics" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            Academics & Achievements
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Education</h3>
            </div>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border-l-4 border-blue-600 hover:shadow-lg transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h4 className="text-xl font-bold text-gray-900">{edu.degree}</h4>
                    <span className="text-blue-600 font-medium">{edu.period}</span>
                  </div>
                  <p className="text-gray-700 font-medium mb-2">{edu.institution}</p>
                  <p className="text-gray-600 mb-2">{edu.description}</p>
                  <div className="inline-block px-3 py-1 bg-blue-100 rounded-full text-blue-700 text-sm font-medium">
                    GPA: {edu.gpa}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Trophy className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Notable Achievements</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={index}
                    className={`${achievement.bg} p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
                  >
                    <div className="mb-4">
                      <Icon />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">
                      {achievement.title}
                    </h4>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <BookOpen className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900">Certifications</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700 font-medium">{cert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Academics;
