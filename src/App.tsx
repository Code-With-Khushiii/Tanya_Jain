import { useEffect, useState } from 'react';
import {
  ChevronDown,
  Target,
  Mail,
  Phone,
  Menu,
  Linkedin,
  Users,
  Lightbulb,
  Rocket,
  ExternalLink,
  X,
} from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'projects', 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), 'certifications', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Software Engineer with 3+ years of experience building Java full stack applications using Spring Boot, microservices architecture, and AWS cloud, delivering scalable, high-performance distributed systems. Engineered 10+ REST APIs and microservices, improving system throughput by 30% and enabling fault-tolerant event-driven communication using Kafka across production environments. Optimized backend performance and CI/CD pipelines using Docker, Kubernetes, and Jenkins, achieving 92% test coverage and reducing production defects by 25%.";

  const experience = [
    {
      company: "Frugal Innovation Hub",
      role: "Software Engineer",
      location: "Santa Clara, CA",
      dates: "Jun. 2025 - Present",
      highlights: [
        "Architected a discovery service POC using Python, Flask, Streamlit, and Kafka, enabling real-time data exploration and reducing data retrieval time by 30%.",
        "Translated technical requirements into scalable backend components using distributed systems principles, improving application performance and supporting 1K+ user interactions in prototype environments.",
        "Developed responsive web interfaces using HTML, CSS, AJAX, jQuery, and AngularJS, increasing user engagement by 25% and improving UI responsiveness."
      ]
    },
    {
      company: "Teladoc Health",
      role: "Software Engineer Intern",
      location: "Santa Clara, CA",
      dates: "Jan. 2024 - Aug. 2024",
      highlights: [
        "Architected 15+ REST APIs and Kafka event streams using Spring Boot 3, Java 21, and Kotlin, enabling scalable clinical workflows and improving backend processing throughput by 30%.",
        "Collaborated with product, frontend, and backend teams to build a centralized backend platform supporting cross-product services, reducing service duplication by 25% and improving system modularity across healthcare applications.",
        "Orchestrated containerized deployments using Docker and Kubernetes (EKS), improving system scalability and achieving 99.9% service availability in production environments.",
        "Implemented database schema versioning and migrations using Liquibase, reducing deployment errors by 20% and ensuring consistent data integrity across environments.",
        "Integrated automated testing and code quality tools (JUnit 5, Mockito, Pact.io), improving code reliability by 30% and accelerating regression testing cycles by 25%."
      ]
    },
    {
      company: "TrueAccord",
      role: "Software Developer",
      location: "Lenexa, KS",
      dates: "May. 2022 - Jun. 2023",
      highlights: [
        "Led development of 10+ Java Spring Boot microservices within a distributed architecture, improving API response time by 30% and supporting high-volume production workloads.",
        "Implemented event-driven communication using Apache Kafka, reducing inter-service latency by 25% and ensuring consistent message processing across microservices.",
        "Partnered with product managers, QA engineers, and DevOps teams to deliver end-to-end feature development from requirements to production rollout, accelerating release cycles by 20% for medium-to-large scale functionalities.",
        "Spearheaded database optimization across MongoDB and MySQL, improving data retrieval performance by 30% and strengthening data integrity in production systems.",
        "Orchestrated AWS (EC2, ECS) deployments with Docker, achieving 99.9% system availability and enabling scalable infrastructure for microservices.",
        "Built CI/CD pipelines using Jenkins and AWS CloudFormation, improving deployment frequency by 30% and reducing release rollback risk by 25% through automated testing and deployment."
      ]
    }
  ];

  const projects = [
    {
      title: "Job Board Application",
      subtitle: "Full-stack job portal using Spring MVC and Hibernate",
      category: "Java Full Stack",
      introduction: "Orchestrated a full-stack job portal using Spring MVC and Hibernate, enabling job search, application tracking, and scalable backend processing.",
      problem: "Job seekers and recruiters need a centralized application flow that supports search, listing management, and application tracking without fragile manual coordination.",
      objective: "Build a maintainable Java web application with structured backend processing, persistence, and responsive job discovery workflows.",
      methodology: [
        "Implemented the application with Spring MVC for request handling and Hibernate for object-relational persistence.",
        "Designed job search, application tracking, and backend processing workflows.",
        "Structured the portal for scalable feature development and maintainable data access."
      ],
      results: [
        "Enabled end-to-end job search and application tracking functionality.",
        "Improved backend organization through MVC separation and Hibernate-managed persistence.",
        "Created a reusable foundation for future recruiter and applicant features."
      ],
      conclusion: "The project demonstrates practical Java full stack development across presentation, service, and persistence layers.",
      link: ""
    },
    {
      title: "Search Engine (Apache Lucene)",
      subtitle: "Java-based search engine with inverted indexing",
      category: "Information Retrieval",
      introduction: "Pioneered a Java-based search engine using Apache Lucene, applying inverted indexing to accelerate corpus search, query processing, and information retrieval performance.",
      problem: "Large text corpora require efficient indexing and query processing to return relevant search results quickly.",
      objective: "Use Apache Lucene to build a performant search engine that supports corpus indexing and fast retrieval.",
      methodology: [
        "Applied inverted indexing concepts through Apache Lucene.",
        "Implemented Java-based query processing for searchable document collections.",
        "Organized indexing and retrieval flows to improve search performance."
      ],
      results: [
        "Accelerated corpus search and information retrieval workflows.",
        "Demonstrated practical understanding of indexing, query parsing, and ranked retrieval.",
        "Built a Java search foundation suitable for larger document sets."
      ],
      conclusion: "The project highlights backend engineering depth in Java and search-oriented data structures.",
      link: ""
    },
    {
      title: "Live Smart Web Application",
      subtitle: "Responsive web application using AngularJS and MySQL",
      category: "Web Application",
      introduction: "Built a responsive web application using HTML5, CSS3, AngularJS, and MySQL, improving UI performance and user interaction.",
      problem: "Users need a responsive interface backed by reliable persistence for smooth web interactions across common workflows.",
      objective: "Develop a front-end and database-backed web application with improved performance and responsive interaction patterns.",
      methodology: [
        "Created responsive screens using HTML5, CSS3, and AngularJS.",
        "Integrated MySQL for structured data storage.",
        "Optimized interface behavior to improve responsiveness and usability."
      ],
      results: [
        "Improved UI performance and user interaction.",
        "Delivered a responsive application experience across screen sizes.",
        "Connected front-end workflows with relational data persistence."
      ],
      conclusion: "The project demonstrates front-end implementation, database integration, and user-focused web application development.",
      link: ""
    }
  ];

  const skillCategories = [
    {
      icon: Target,
      title: 'Programming',
      skills: ['Java', 'Python', 'C', 'C++', 'C#', 'Swift', 'TypeScript', 'JavaScript']
    },
    {
      icon: Rocket,
      title: 'Backend',
      skills: ['Spring Boot', 'Spring MVC', 'Spring', 'Hibernate', 'J2EE', 'JSP', 'Servlets', 'JDBC', 'Flask', 'ASP.NET']
    },
    {
      icon: Users,
      title: 'Frontend & Data',
      skills: ['HTML5', 'CSS3', 'Angular', 'AngularJS', 'AJAX', 'jQuery', 'Streamlit', 'XML', 'SQL Server', 'MySQL', 'Oracle', 'PostgreSQL', 'MongoDB', 'Cassandra']
    },
    {
      icon: Lightbulb,
      title: 'Cloud & Engineering',
      skills: ['AWS', 'Microsoft Azure', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Git', 'GitHub', 'REST APIs', 'Web Services', 'Microservices', 'Kafka', 'Distributed Systems', 'JUnit', 'Mockito', 'DBUnit', 'Unit Testing', 'Load Testing']
    }
  ];

  const education = [
    {
      school: "Santa Clara University",
      degree: "Master of Science in Information Systems",
      location: "California, USA",
      dates: "Aug. 2023 - Jun. 2025",
      details: "Graduate study focused on information systems, software engineering, data platforms, and enterprise technology."
    },
    {
      school: "Centennial College",
      degree: "Graduate Certificate in Research & Analytics",
      location: "Ontario, Canada",
      dates: "May. 2016 - Dec. 2016",
      details: "Graduate certificate focused on research methods, analytics, and data-driven decision support."
    },
    {
      school: "University of Delhi",
      degree: "Bachelor of Science in Mathematics",
      location: "New Delhi, India",
      dates: "Jul. 2012 - Nov. 2015",
      details: "Undergraduate study in mathematics, analytical reasoning, and quantitative problem solving."
    }
  ];

  const papers: { title: string; publication: string; year: string; link: string }[] = [];

  const certifications = [
    {
      title: "Data Structures and Algorithms",
      platform: "Certification",
      description: "Completed certification covering data structures, algorithms, problem solving, and software engineering foundations.",
      link: ""
    },
    {
      title: "Full Stack Java Development",
      platform: "Certification",
      description: "Completed certification focused on Java full stack application development across backend, frontend, and database layers.",
      link: ""
    }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-auto">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl md:text-2xl font-display text-black tracking-wide">
              TANYA JAIN
            </div>

            <div className="hidden md:flex space-x-8">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'certifications', label: 'Certificate' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              className="md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'projects', label: 'Projects' },
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                { id: 'certifications', label: 'Certificate' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <div className="mb-12">
              <img
                src="images/image.png"
                alt="Tanya Jain"
                className="w-36 h-36 rounded-full mx-auto mb-6 object-cover border-4 border-brown/30 shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-display text-black mb-6 tracking-wide">
              TANYA JAIN
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Software Engineer | Java Full Stack | Spring Boot, AWS & Microservices
            </div>
            <div className="text-sm uppercase tracking-[0.3em] text-brown/80 mb-1">
              NEWARK, CA, USA
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'REST APIS & MICROSERVICES', value: '15+', detail: 'Spring Boot & Kafka Delivery' },
              { label: 'THROUGHPUT IMPROVEMENT', value: '30%', detail: 'Backend Processing Gains' },
              { label: 'SERVICE AVAILABILITY', value: '99.9%', detail: 'Docker, Kubernetes & AWS' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Java full stack software engineer specializing in Spring Boot, microservices, AWS cloud, event-driven systems, and scalable backend platforms.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Backend Engineering',
                detail: 'Builds Java and Spring Boot services, REST APIs, microservices, and database-backed systems with attention to scalability and maintainability.'
              },
              {
                icon: Rocket,
                title: 'Cloud Delivery',
                detail: 'Delivers containerized deployments using Docker, Kubernetes, AWS, Jenkins, and CI/CD pipelines to improve release speed and production reliability.'
              },
              {
                icon: Lightbulb,
                title: 'Distributed Systems',
                detail: 'Designs event-driven communication with Kafka and optimizes system throughput, latency, and data integrity across production environments.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Software engineering experience across healthcare, financial technology, research, and cloud-native microservices environments.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} - {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Java full stack, information retrieval, and responsive web application projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.introduction}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed implementation or project walkthroughs?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for more details.
              </button>
            </p>
          </div>
        </div>
      </section>

      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
                aria-label="Close project details"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">INTRODUCTION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].introduction}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">PROBLEM STATEMENT</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].problem}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">OBJECTIVE</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].objective}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">METHODOLOGY</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].methodology.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">RESULTS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].results.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">-</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">CONCLUSION</h3>
                <p className="text-brown leading-relaxed font-light">
                  {projects[selectedProject].conclusion}
                </p>
              </div>

              {projects[selectedProject].link && (
                <div>
                  <h3 className="text-lg font-display text-black mb-3 tracking-wide">LINK</h3>
                  <a
                    href={projects[selectedProject].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display text-black mb-8 tracking-wide">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Java full stack engineering, cloud delivery, microservices, testing, and distributed systems expertise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {edu.location} - {edu.dates}
                  </div>
                </div>
                <p className="text-brown leading-relaxed font-light">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {papers.length > 0 && (
        <section id="papers" className="py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-display text-black mb-6 tracking-wide">PAPERS PUBLISHED</h2>
              <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
              <p className="text-lg text-brown max-w-2xl mx-auto font-light">
                Research and publications in software engineering and technology.
              </p>
            </div>
            <div className="space-y-8">
              {papers.map((paper, index) => (
                <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                  <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                  <p className="text-brown font-medium mb-2">{paper.publication} - {paper.year}</p>
                  <a
                    href={paper.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                  >
                    View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-display text-black mb-6 tracking-wide">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                <p className="text-brown leading-relaxed font-light">{cert.description}</p>
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-display mb-8 tracking-wide">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss Java full stack engineering, Spring Boot microservices, AWS cloud, or backend software opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+14086603767"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +1 408-660-3767
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/tanyaj94/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:jaintanya2608@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                jaintanya2608@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            (c) 2026 Tanya Jain - Software Engineering & Java Full Stack.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
