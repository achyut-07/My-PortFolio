import { GraduationCap, Award, Trophy, BookOpen } from 'lucide-react';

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

  const achievements = [
    {
      icon: Trophy,
      title: 'LeetCode Knight',
      description: 'Solved 500+ problems with a rating of 1800+',
      color: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    {
      icon: Award,
      title: 'CodeChef 4 Star',
      description: 'Achieved 4-star rating in competitive programming',
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: Trophy,
      title: 'Hackathon Winner',
      description: 'First place in University Hackathon 2023',
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      icon: Award,
      title: 'Google Cloud Certified',
      description: 'Associate Cloud Engineer certification',
      color: 'text-red-600',
      bg: 'bg-red-50',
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
                    <Icon className={`w-10 h-10 ${achievement.color} mb-4`} />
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
