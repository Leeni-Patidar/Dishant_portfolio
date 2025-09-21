"use client"

import { useState } from "react"
import { Menu, X, Mail, Phone, MapPin, Calendar, GraduationCap, Briefcase, Code, User, FolderOpen, Linkedin } from "lucide-react"


export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  const navItems = [
    { id: "home", label: "Home", icon: User },
    { id: "about", label: "About", icon: User },
    { id: "skills", label: "Skills", icon: Code },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "contact", label: "Contact", icon: Mail },
  ]

  return (
    <div className="min-h-screen bg-gray-900 transition-all duration-500">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/90 backdrop-blur-md z-50 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Dishant
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-200 flex items-center space-x-1"
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-700 text-gray-300"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 border-t border-gray-700">
            <div className="px-4 py-2 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="w-full text-left px-4 py-2 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors duration-200 flex items-center space-x-2"
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 min-h-screen flex items-center justify-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-in-up">
            <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl animate-bounce-slow">
              DP
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
                Dishant Patil
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-fade-in-up animation-delay-200">
              Computer Science Engineering Student & Web Developer
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-400">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                View My Work
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-3 border-2 border-blue-400 text-blue-400 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-200"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate Computer Science Engineering student at Medi-caps University with a strong foundation
                in web development and programming. Currently maintaining a CGPA of 7.77, I'm dedicated to creating
                innovative solutions and learning cutting-edge technologies.
              </p>
              <p className="text-lg text-gray-300 leading-relaxed">
                With hands-on experience from internships at MII Foundation . I've developed
                expertise in full-stack development, particularly in React.js, Node.js, and modern web technologies.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-blue-400">7.77</div>
                  <div className="text-sm text-gray-300">Current CGPA</div>
                </div>
                <div className="text-center p-4 bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-purple-400">1+</div>
                  <div className="text-sm text-gray-300">Internship</div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-700 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <GraduationCap className="text-blue-400 mr-3" size={24} />
                  <h3 className="text-xl font-semibold text-white">Education</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-white">Bachelor of Technology - CSE</h4>
                    <p className="text-gray-300">Medi-caps University (2022-2026)</p>
                    <p className="text-sm text-blue-400">CGPA: 7.77</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-white">Higher Secondary Education</h4>
                    <p className="text-gray-300">Shri Saibaba Public School (2021-2022)</p>
                    <p className="text-sm text-blue-400">Percentage: 87.8%</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-gray-300">
                <MapPin size={20} className="text-blue-400" />
                <span>Indore, India</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Skills & Technologies</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillCard
              title="Programming Languages"
              skills={["C++", "JavaScript"]}
              icon="💻"
              color="from-blue-500 to-cyan-500"
            />
            <SkillCard
              title="Web Development"
              skills={["HTML", "CSS", "React.js", "Node.js", "Express.js", "Tailwind CSS"]}
              icon="🌐"
              color="from-green-500 to-emerald-500"
            />
            <SkillCard
              title="Database & Tools"
              skills={["MongoDB", "MySQL", "Git", "GitHub", "VS Code"]}
              icon="🛠️"
              color="from-purple-500 to-pink-500"
            />
            <SkillCard
              title="Soft Skills"
              skills={["Problem Solving", "Critical Thinking", "Communication", "Teamwork", "Leadership"]}
              icon="🧠"
              color="from-orange-500 to-red-500"
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Experience</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          <div className="space-y-8">
            <ExperienceCard
              title="Team Lead"
              company="MII Foundation"
              duration="Jun 2025 - Aug 2025"
              description="Aspiring Full-Stack Developer with hands-on experience through internships in web development. 
              Skilled in front-end and back-end technologies, experienced in real-world project delivery, 
              and continuously improving coding and problem-solving abilities.
              "
            />
            <ExperienceCard
              title="Trainee"
              company="MII Foundation"
              duration="Jan 2025 - April 2025"
              description="Contributed to the development of web applications by building responsive user interfaces with HTML, CSS, Bootstrap, and React. Assisted in implementing interactive features using JavaScript, ensured cross-browser compatibility, and collaborated with the team to debug and optimize code for better performance and user experience."
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Grievance Management System"
              description="Built a full-stack web application to digitize grievance submission, tracking, and resolution for college students. Developed a responsive and intuitive frontend using React.js, HTML, CSS, and JavaScript, and implemented secure RESTful APIs and server-side logic with Node.js and Express. Integrated a database to manage user data and workflows, improving transparency, reducing manual processing, and enabling real-time status updates."
              technologies={["React.js", "HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"]}
              link="https://github.com/YuvrajSinghJat/Grievance-Management-Frontend"
              gradient="from-blue-500 to-purple-600"
            />

            <ProjectCard
              title="Sip & Chill"
              description="Sip-Chill is a full-stack café management and ordering application that allows users to browse menus, add items to their cart/wishlist, place orders. It also includes an admin dashboard for managing users, products, categories, coupons, and orders."
              technologies={["React.js","Node.js", "Express", "Mysql"  ]}
              link="https://sip-chill.vercel.app/"
              gradient="from-pink-500 to-rose-600"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Get In Touch</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto"></div>
            <p className="text-lg text-gray-300 mt-4">Let's connect and discuss opportunities!</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <ContactCard
              icon={<Mail className="text-blue-400" size={24} />}
              title="Email"
              info="patildishant312@gmail.com"
              link="mailto:patildishant312@gmail.com"
            />
            <ContactCard icon={<Linkedin className="text-purple-400" size={24} />} title="LinkedIn" info="Dishant Patil" link="https://www.linkedin.com/in/dishant-patil-5938b0244/" />

            <ContactCard
              icon={<Phone className="text-green-400" size={24} />}
              title="Phone"
              info="9302976056"
              link="tel:9302976056"
            />
            <ContactCard icon={<MapPin className="text-red-400" size={24} />} title="Location" info="Indore, India" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 Dishant Patil. </p>
        </div>
      </footer>
    </div>
  )
}

function SkillCard({ title, skills, icon, color }) {
  return (
    <div className="bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <div
        className={`w-12 h-12 bg-gradient-to-r ${color} rounded-lg flex items-center justify-center text-white text-2xl mb-4`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <div className="space-y-2">
        {skills.map((skill, index) => (
          <div key={index} className="flex items-center">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
            <span className="text-gray-300">{skill}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ExperienceCard({ title, company, duration, description, current = false }) {
  return (
    <div className="bg-gray-700 p-6 rounded-xl shadow-lg">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-blue-400 font-medium">{company}</p>
        </div>
        <div className="flex items-center mt-2 md:mt-0">
          <Calendar size={16} className="text-gray-400 mr-2" />
          <span className="text-gray-300">{duration}</span>
          {current && <span className="ml-2 px-2 py-1 bg-green-800 text-green-200 text-xs rounded-full">Current</span>}
        </div>
      </div>
      <p className="text-gray-300 leading-relaxed">{description}</p>
    </div>
  )
}

function ProjectCard({ title, description, technologies, gradient, link }) {
  return (
    <div className="bg-gray-700 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
      <div className={`h-2 bg-gradient-to-r ${gradient}`}></div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline break-all mb-3 block"
          >
            {link}
          </a>
        )}

        <p className="text-gray-300 mb-4 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span key={index} className="px-3 py-1 bg-blue-900 text-blue-200 text-sm rounded-full">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}


function ContactCard({ icon, title, info, link }) {
  const content = (
    <div className="bg-gray-700 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{info}</p>
    </div>
  )

  return link ? (
    <a href={link} className="block">
      {content}
    </a>
  ) : (
    content
  )
}
