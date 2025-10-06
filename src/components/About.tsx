import { User, Target, Heart } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Who I Am</h3>
              <p className="text-gray-600">
                A dedicated computer science student with a passion for technology and innovation
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-cyan-50 hover:bg-cyan-100 transition-colors">
              <div className="w-16 h-16 bg-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">My Goals</h3>
              <p className="text-gray-600">
                To become a skilled software engineer and contribute to meaningful projects
              </p>
            </div>

            <div className="text-center p-6 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">What I Love</h3>
              <p className="text-gray-600">
                Problem-solving, competitive programming, and building impactful solutions
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl">
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Hello! I'm a passionate computer science student with a deep interest in software development and competitive programming.
              I thrive on solving complex algorithmic challenges and building applications that solve real-world problems.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              My journey in coding began with curiosity and has evolved into a dedication to mastering data structures, algorithms,
              and modern development frameworks. I actively participate in coding competitions on platforms like LeetCode, CodeChef,
              and Codeforces to continuously sharpen my problem-solving skills.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm constantly learning new technologies and working on projects that challenge me to grow as a developer.
              My goal is to contribute to innovative solutions that make a positive impact on society while building a strong
              foundation for a successful career in software engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
