import { useEffect, useState } from 'react';
import {
  ChevronDown,
  Target,
  Mail,
  Phone,
  Menu,
  Linkedin,
  Lightbulb,
  Rocket,
  ExternalLink,
  X,
  Code2,
  Layers,
  Cloud,
  Database,
  TestTube2,
  Brain,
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

  const summary = "Software Engineer with 3+ years of experience engineering backend systems, REST APIs, microservices, and event-driven platforms using Java, Spring Boot, Kafka, AWS, Docker, and Kubernetes. Developed 15+ REST APIs and Kafka workflows, improving backend throughput by 30%, reducing API response time by 30%, and strengthening distributed system performance. Deployed cloud-native services across AWS and Kubernetes environments, maintaining 99.9% availability while improving CI/CD reliability, database performance, and release quality.";

  const experience = [
    {
      company: "Frugal Innovation Hub",
      role: "Software Engineer",
      location: "Santa Clara, CA",
      dates: "Jun. 2025 - Present",
      highlights: [
        "Partnered with engineering and research teams to engineer an AI-enabled data discovery service prototype using Python, Flask, Streamlit, and Kafka, improving data access efficiency by 30% through real-time data exploration workflows.",
        "Architected backend service components for AI-assisted querying, prompt-driven discovery, and event-based data processing across prototype environments.",
        "Implemented Kafka-based event pipelines for asynchronous data processing, improving system responsiveness and supporting 1K+ prototype user interactions.",
        "Integrated REST APIs and AI-assisted query workflows to support real-time prototype validation, prompt evaluation, and backend workflow testing."
      ]
    },
    {
      company: "Teladoc Health",
      role: "Software Engineer Intern",
      location: "Santa Clara, CA",
      dates: "Jan. 2024 - Aug. 2024",
      highlights: [
        "Led backend implementation of 15+ REST APIs and Kafka event streams using Spring Boot 3, Java 21, and Kotlin, improving processing throughput by 30% across healthcare platform workflows.",
        "Architected centralized backend services supporting cross-product healthcare applications, reducing service duplication by 25% and improving modularity across distributed platforms.",
        "Deployed containerized services using Docker and Kubernetes on AWS EKS, maintaining 99.9% service availability across production environments.",
        "Implemented Liquibase-based database schema versioning and migration workflows, reducing deployment errors by 20% and improving data consistency across environments.",
        "Integrated automated testing frameworks including JUnit 5, Mockito, and Pact.io, improving code reliability by 30% and accelerating regression testing cycles by 25%."
      ]
    },
    {
      company: "Yahoo",
      role: "Software Developer",
      location: "California",
      dates: "Apr. 2021 - Sep. 2023",
      highlights: [
        "Engineered a scalable user feedback platform processing ~5K submissions per hour across web and mobile interfaces, improving feedback visibility, platform monitoring, and customer experience insights.",
        "Developed full-stack capabilities for internal mobile tools, building front-end and back-end features in an Agile environment and improving customer experience workflows by ~60%.",
        "Streamlined Android application deployment by migrating build workflows to cloud-based infrastructure, improving release speed, build security, and deployment efficiency.",
        "Implemented event consumption triggers across source systems handling 2,500+ TPS input and optimized Datapath Query Language workflows, reducing scope access time by 50%+."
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
    }
  ];

  const skillCategories = [
    {
      icon: Code2,
      title: 'Languages',
      skills: ['Java', 'Python', 'SQL', 'TypeScript', 'JavaScript']
    },
    {
      icon: Rocket,
      title: 'Backend Systems',
      skills: ['Spring Boot', 'Spring MVC', 'Hibernate', 'REST APIs', 'Microservices', 'Flask', 'J2EE']
    },
    {
      icon: Layers,
      title: 'Distributed Systems',
      skills: ['Apache Kafka', 'Event-Driven Architecture', 'Asynchronous Processing', 'Message Queues', 'Distributed Systems']
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      skills: ['AWS', 'AWS EKS', 'AWS EC2/ECS', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Git', 'GitHub']
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle', 'SQL Server']
    },
    {
      icon: TestTube2,
      title: 'Testing',
      skills: ['JUnit 5', 'Mockito', 'Pact.io', 'Unit Testing', 'Integration Testing', 'Regression Testing']
    },
    {
      icon: Brain,
      title: 'AI & LLM Applications',
      skills: ['LLM Applications', 'Prompt Engineering', 'AI-Assisted Data Discovery', 'Agentic AI Workflows']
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
              Software Engineer | Backend Systems | Java, Spring Boot, Kafka & AWS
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
              Backend-focused software engineer specializing in Java, Spring Boot, Kafka, AWS, and cloud-native distributed systems.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Target,
                title: 'Backend Engineering',
                detail: 'Builds Java and Spring Boot services, REST APIs, microservices, and event-driven platforms with attention to scalability and throughput.'
              },
              {
                icon: Rocket,
                title: 'Cloud Delivery',
                detail: 'Deploys cloud-native services using Docker, Kubernetes, and AWS, improving CI/CD reliability and maintaining 99.9% availability in production.'
              },
              {
                icon: Lightbulb,
                title: 'Distributed Systems',
                detail: 'Designs Kafka-based event pipelines and asynchronous processing workflows, strengthening distributed system performance and data integrity.'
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
              Java full stack and information retrieval projects showcasing backend and search engineering depth.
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
              Backend engineering, distributed systems, cloud delivery, testing, and AI-assisted workflow expertise.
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
              Let's discuss backend systems, Kafka-driven microservices, AWS cloud, or distributed software opportunities.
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
            (c) 2026 Tanya Jain - Backend Engineering & Distributed Systems.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
