"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, ExternalLink, Cloud, Server, Database, Shield, Zap, Globe, Phone } from "lucide-react"
import Link from "next/link"

export default function Portfolio() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const projects = [
    {
      title: "Transaction management platform (Echeck)",
      description:
        "Took Advantage of Dynamic memory allocation in Linked Lists to efficiently consume the memory to  create a platform that uses algorithms to sort and search among them.",
      technologies: ["Cpp", "LinkedLists","HTML", "CSS"],
      link: "https://github.com/Aasa89048/Echeck",
      github: "https://github.com/Aasa89048/Echeck",
      featured: true,
    },
    {
      title: "cloud-based LMS",
      description:
        "used AWS core services to design and deploy a lightwieght learning management system.",
      technologies: ["AWS Lambda", "S3", "EC2", "CloudWatch"],
      link: "/projects/cloud-lms",
      github: "https://github.com/Aasa89048",
      featured: true,
    },
    {
      title: "AWS Cloud Project (Lightweight Deployment)",
      description:
        "Designed and deployed a lightweight web application on AWS EC2, configuring security groups and key pairs to ensure secure access.",
      technologies: ["AWS Security Hub", "EC2", "IAM", "CloudWatch"],
      link: "#",
      github: "https://github.com/Aasa89048/cloud-security-monitor",
      featured: false,
    },
    {
      title: "BuddyBudget",
      description: "Discord bot that helps users track shared expenses and manage budgets inside a Discord server using python and lightweight database sqlite3.",
      technologies: ["Python", "discord libraries", "sqlite3"],
      link: "https://github.com/Aasa89048/BuddyBudget",
      github: "https://github.com/Aasa89048/BuddyBudget",
      featured: false,
    }
  ]

  const skills = [
  { 
    name: "AWS", 
    icon: Cloud, 
    level: "Intermediate",
    description: "Hands-on experience with EC2, S3, IAM, RDS, and deploying scalable cloud architectures."
  },
  { 
    name: "Azure", 
    icon: Cloud, 
    level: "Intermediate",
    description: "Understanding of core Azure services, virtual machines, and resource management."
  },
  { 
    name: "Google Cloud", 
    icon: Cloud, 
    level: "Intermediate",
    description: "Familiar with Compute Engine, Cloud Storage, and basic cloud deployment concepts."
  },
  { 
    name: "Kubernetes", 
    icon: Server, 
    level: "Intermediate",
    description: "Deploying and managing containerized applications with pods, services, and cluster configurations."
  },
  { 
    name: "Terraform", 
    icon: Globe, 
    level: "Intermediate",
    description: "Writing Infrastructure as Code to provision and manage cloud resources efficiently."
  },
  { 
    name: "Docker", 
    icon: Server, 
    level: "Intermediate",
    description: "Building, optimizing, and deploying containerized applications for scalable environments."
  }
]

  const certifications = [
    {
      name: "Summer Training - Center of Professional Enhancement - LPU",
      issuer: "LPU",
      year: "2025",
      badge: "SAP-C02",
      link: "https://drive.google.com/file/d/1QVDuUHVxgQDRsp0iT7gtVJeRcwkByEWA/view?usp=sharing",
    },
    {
      name: "Introduction to Image Processing",
      issuer: "MathWorks",
      year: "2025",
      badge: "AZ-305",
      link: "https://drive.google.com/file/d/1lsa_vnYolEzlhnI8K1lT2hB9IouPHxnv/view?usp=sharing",
    },
    {
      name: "The Bits and Bytes of Computer Networking",
      issuer: "Google",
      year: "2025",
      badge: "PCA",
      link: "https://drive.google.com/file/d/1j9RXKmDmeVIadkSnrveEBn-YmZqn5s6S/view?usp=sharing",
    },
    {
      name: "Fundamentals of Network Communication",
      issuer: "university of colorado",
      year: "2025",
      badge: "CKA",
      link: "https://drive.google.com/file/d/1obaMZaGdwzOXGIKI0GzqVilBZF_nOLao/view?usp=sharing",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-4 z-50 w-full">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 rounded-2xl px-6 border border-blue-600/10 shadow-lg shadow-blue-600/5">
            <div className="flex items-center space-x-2">
              <Cloud className="h-6 w-6 text-blue-600" />
              <span className="text-xl font-bold text-foreground">Ahmed Suliman</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <button
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors cursor-pointer"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("certifications")}
                className="text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors cursor-pointer"
              >
                Certifications
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors cursor-pointer"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm font-medium text-muted-foreground hover:text-blue-600 transition-colors cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/3 via-transparent to-slate-600/5 pointer-events-none" />
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-slate-600/10 rounded-full blur-2xl animate-pulse delay-1000" />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Left Column - Profile Picture Placeholder */}
            <div className="md:col-span-1 flex justify-center order-2 md:order-1">
              <div className="w-80 h-80 bg-gradient-to-br from-blue-600/20 to-slate-600/10 rounded-full border-2 border-blue-600/30 flex items-center justify-center backdrop-blur-sm hover:border-blue-600/50 transition-all duration-300 hover:scale-105">
                <div className="md:col-span-1 flex justify-center order-2 md:order-1">
  <div className="w-80 h-80 bg-gradient-to-br from-blue-600/20 to-slate-600/10 rounded-full border-2 border-blue-600/30 flex items-center justify-center backdrop-blur-sm hover:border-blue-600/50 transition-all duration-300 hover:scale-105 overflow-hidden">
    
    <img
      src="profileimage.jpeg"
      alt="Ahmed Profile"
      className="w-full h-full object-cover rounded-full"
    />

  </div>
</div>
              </div>
            </div>

            {/* Right Column - Name, About, and Links */}
            <div className="md:col-span-2 space-y-6 order-1 md:order-2">
              <div>
                <p className="text-xl text-foreground font-semibold mb-3">Hi there, I am Ahmed Suliman</p>
                <p className="text-lg text-blue-600 font-bold">Cloud Engineer</p>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed text-left">
I’m an IT student with a strong passion for cloud computing and building scalable systems using AWS. I genuinely enjoy solving problems, learning how real-world systems work, and turning ideas into practical solutions. Whether it’s deploying applications, managing infrastructure, or experimenting with new cloud services, I’m always eager to build, break, and improve. My goal is to grow as a cloud engineer and contribute to building reliable, efficient systems that make a real impact.              </p>
              <div className="space-y-4">
                
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 border-blue-600/20 text-foreground hover:text-foreground"
                >
                  <a href="/Ahmed's CV.pdf" target="_blank" rel="noopener noreferrer" className="w-full h-full flex items-center justify-center">Download Resume</a>
                </Button>
                
                <div className="flex gap-3">
                  <Button
  asChild
  variant="outline"
  size="lg"
  className="flex-1 hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 hover:shadow-lg border-blue-600/20 text-foreground hover:text-foreground"
>
  <a
  target="_blank" rel="noopener noreferrer"
    href="https://mail.google.com/mail/?view=cm&to=ahmedabdalrahman500@gmail.com"
    className="flex items-center justify-center gap-2 w-full"
  >
    <Mail className="h-4 w-4" />
    Email
  </a>
</Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 hover:shadow-lg border-blue-600/20 text-foreground hover:text-foreground"
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    <a href="https://www.linkedin.com/in/ahmedsuliman21/" target="_blank" rel="noopener noreferrer"className="w-full h-full flex items-center justify-center">LinkedIn</a>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="flex-1 hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 hover:shadow-lg border-blue-600/20 text-foreground hover:text-foreground"
                  >
                    <Github className="mr-2 h-4 w-4" />
                    <a href="https://github.com/Aasa89048" target="_blank" rel="noopener noreferrer" className="w-full h-full flex items-center justify-center">GitHub</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 px-4 relative">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, rgb(37 99 235 / 0.1) 1px, transparent 0)`,
              backgroundSize: "24px 24px",
            }}
          />
        </div>

        <div className="container max-w-6xl mx-auto relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12"> Projects</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className={`group hover-neon transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1 bg-gradient-to-br from-background to-background/80 backdrop-blur-sm border border-blue-600/15`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-xl transition-colors duration-300">{project.title}</CardTitle>
                    {project.featured && (
                      <Badge
                        variant="secondary"
                        className="bg-blue-600 text-white border-blue-600 shadow-sm font-medium"
                      >
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-pretty leading-relaxed ml-0">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground text-left mx-0 my-0 py-[5px] mt-[-25px]">
                      Built With
                    </h4>
                    <div className="flex flex-wrap gap-2 pl-0">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="outline"
                          className="text-xs border-slate-300/50 hover:bg-slate-600/8 hover:border-slate-600/40 transition-all duration-300 hover:scale-105"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2 pl-4">
                    <Button
  asChild
  variant="default"
  size="sm"
  style={{ backgroundColor: "#2563eb", color: "#ffffff" }}
  className="flex-1 font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
>
  {project.link.startsWith("http") ? (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center w-full h-full"
    >
      <ExternalLink className="mr-2 h-4 w-4" />
      View Project
    </a>
  ) : (
    <Link href={project.link} className="flex items-center justify-center w-full h-full">
      <ExternalLink className="mr-2 h-4 w-4" />
      View Project
    </Link>
  )}
</Button>

                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="flex-1 border-slate-600/25 text-slate-600 hover:bg-slate-600/8 hover:border-slate-600/40 transition-all duration-300 font-medium bg-transparent hover:text-slate-600"
                    >
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Repository
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 px-4 bg-gradient-to-b from-secondary/30 to-secondary/60 relative">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12"> Certificates</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <Card
                key={index}
                className="hover-neon border border-blue-600/15 bg-gradient-to-br from-background to-background/50 backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-600/8"
              >
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <Badge variant="outline" className="bg-blue-600 text-white border-blue-600 font-medium">
                        {cert.badge}
                      </Badge>
                      <span className="text-sm text-muted-foreground font-medium">{cert.year}</span>
                    </div>
                    <div>
                      <div className="font-semibold text-lg text-foreground leading-tight mb-2">{cert.name}</div>
                      <div className="text-sm text-muted-foreground mb-3">{cert.issuer}</div>
                      <Button
  asChild
  size="sm"
  className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 transform hover:scale-105 active:scale-95"
>
  <a
    href={cert.link}
    target="_blank"
    rel="noopener noreferrer"
    className="w-full flex items-center justify-center"
  >
    View Certificate
  </a>
</Button>


                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 px-4 relative overflow-hidden">
        <div className="absolute top-10 right-20 w-20 h-20 bg-blue-600/8 rounded-full blur-2xl animate-pulse delay-500" />
        <div className="absolute bottom-10 left-20 w-16 h-16 bg-slate-600/10 rounded-full blur-xl animate-pulse delay-1500" />

        <div className="container max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl font-bold text-center mb-12">Technical Skills</h2>
          <div className="grid grid-cols-1 gap-3">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon
              return (
                <Card
                  key={index}
                  className="hover-neon transition-all duration-300 hover:scale-[1.01] hover:-translate-y-0.5 bg-gradient-to-br from-background to-background/60 backdrop-blur-sm border border-blue-600/15 group"
                >
                  <CardContent className="p-4 flex items-center gap-4">
                    <IconComponent className="h-8 w-8 text-blue-600 group-hover:scale-110 transition-transform duration-300 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{skill.name}</div>
                      <div className="text-xs text-muted-foreground leading-relaxed">
                        {skill.description}
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs flex-shrink-0">
                      {skill.level}
                    </Badge>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 relative">
        <div className="absolute inset-0 bg-gradient-radial from-blue-600/3 via-transparent to-transparent" />

        <div className="container max-w-2xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-bold mb-8">Let's Connect</h2>
          <p className="text-muted-foreground mb-8 text-balance leading-relaxed">
            Ready to discuss your next cloud project? I'd love to hear from you and explore how we can work together.
          </p>

          <div className="mb-6">
            <div className="flex items-center justify-center space-x-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>+1 (555) 123-4567</span>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <Button
              variant="outline"
              size="lg"
              className="hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 hover:shadow-lg border-blue-600/20 text-foreground hover:text-foreground"
            >
              <Mail className="mr-2 h-4 w-4" />
              Email Me
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 hover:shadow-lg border-blue-600/20 text-foreground hover:text-foreground"
            >
              <Linkedin className="mr-2 h-4 w-4" />
              LinkedIn
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="hover-neon bg-transparent hover:bg-blue-600/8 hover:border-blue-600/30 transition-all duration-300 hover:shadow-lg border-blue-600/20 text-foreground hover:text-foreground"
            >
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Ahmed Suliman. Built with Next.js and deployed on Vercel.
          </p>
        </div>
      </footer>
    </div>
  )
}
