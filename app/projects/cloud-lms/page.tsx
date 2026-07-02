"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, ExternalLink, Cloud, ArrowLeft, Server, Database, Shield } from "lucide-react"
import Link from "next/link"

export default function CloudLMSProject() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const awsServices = [
    {
      name: "Amazon VPC",
      purpose: "Provides isolated network environment",
      why: "Ensures secure communication between resources with public and private subnets",
      icon: Shield,
    },
    {
      name: "Amazon CloudFront",
      purpose: "Content Delivery Network (CDN)",
      why: "Delivers cached static content (images, CSS, JS, videos) globally with low latency",
      icon: Cloud,
    },
    {
      name: "Application Load Balancer",
      purpose: "Distributes incoming traffic",
      why: "Routes requests evenly across multiple EC2 instances for high availability",
      icon: Server,
    },
    {
      name: "Amazon EC2",
      purpose: "Hosts the backend application",
      why: "Provides flexible virtual servers capable of handling dynamic requests and scaling",
      icon: Server,
    },
    {
      name: "Amazon RDS (MySQL)",
      purpose: "Stores application data",
      why: "Managed relational database for users, courses, enrollments, and structured data",
      icon: Database,
    },
    {
      name: "Amazon S3",
      purpose: "Stores media files",
      why: "Designed for durable, low-cost object storage of videos, images, and documents",
      icon: Cloud,
    },
    {
      name: "Amazon CloudWatch",
      purpose: "Monitoring and alerting",
      why: "Continuously monitors resources, CPU utilization, network traffic, and triggers alarms",
      icon: Cloud,
    },
    {
      name: "Auto Scaling",
      purpose: "Automatic capacity management",
      why: "Automatically launches additional EC2 instances when traffic increases",
      icon: Server,
    },
  ]

  const workflowSteps = [
    {
      number: "1",
      title: "User Accesses Platform",
      description: "The request first reaches CloudFront, which serves cached static content from edge locations to reduce latency.",
    },
    {
      number: "2",
      title: "CloudFront Routes Dynamic Requests",
      description: "Requests requiring backend processing are forwarded to the Application Load Balancer.",
    },
    {
      number: "3",
      title: "Load Balancer Distributes Traffic",
      description: "The Application Load Balancer routes incoming requests across healthy EC2 instances, preventing overload.",
    },
    {
      number: "4",
      title: "EC2 Processes Requests",
      description: "The application running on EC2 handles authentication, business logic, and communication with AWS services.",
    },
    {
      number: "5",
      title: "Retrieve Structured Data",
      description: "If data is required, EC2 queries Amazon RDS for users, courses, enrollments, and progress information.",
    },
    {
      number: "6",
      title: "Retrieve Files from Storage",
      description: "Images, videos, PDFs, and learning materials are fetched from Amazon S3.",
    },
    {
      number: "7",
      title: "Continuous Monitoring",
      description: "CloudWatch monitors all resources (EC2, RDS, S3), CPU utilization, network traffic, and generates alarms.",
    },
    {
      number: "8",
      title: "Automatic Scaling",
      description: "If traffic increases significantly, Auto Scaling automatically launches additional EC2 instances.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-4 z-50 w-full">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 rounded-2xl px-6 border border-blue-600/10 shadow-lg shadow-blue-600/5">
            <Link href="/" className="flex items-center space-x-2 hover:text-blue-600 transition-colors">
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm font-medium">Back to Portfolio</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Cloud className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold text-foreground hidden md:inline">Cloud-Based LMS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/3 via-transparent to-slate-600/5 pointer-events-none" />
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-600/8 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-slate-600/10 rounded-full blur-2xl animate-pulse delay-1000" />

        <div className="container max-w-6xl mx-auto relative z-10">
          <div className="space-y-6">
            <div>
              <Badge className="bg-blue-600 text-white mb-4">Featured Project</Badge>
              <h1 className="text-5xl font-bold mb-4">Cloud-Based Learning Management System</h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl">
                A scalable, highly available AWS-powered learning platform designed to handle dynamic student loads, deliver content efficiently, and maintain reliable performance through cloud infrastructure best practices.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["AWS", "EC2", "RDS", "S3", "CloudFront", "CloudWatch", "ALB", "Auto Scaling", "VPC"].map((tech) => (
                <Badge key={tech} variant="outline" className="text-sm py-1 px-3">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section id="overview" className="py-16 px-4 relative">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Project Overview</h2>
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              This project demonstrates a production-grade cloud architecture built on AWS to solve the challenge of hosting a scalable, reliable learning management system. The platform needed to handle concurrent student access, serve multimedia content efficiently, and maintain data integrity while operating within AWS Academy sandbox restrictions.
            </p>
            <p>
              The solution leverages AWS core services to create a multi-tier architecture that separates concerns, ensures high availability through load balancing and auto-scaling, and optimizes content delivery through a CDN. This approach provides a realistic foundation for educational platforms serving thousands of students.
            </p>
            <p>
              Throughout implementation, the project addressed critical challenges including IAM permission restrictions, load balancer health checks, security group configuration, and CloudFront propagation delays—demonstrating practical problem-solving skills in a constrained environment.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section id="problem" className="py-16 px-4 bg-gradient-to-b from-secondary/30 to-secondary/60 relative">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Problem Statement</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-foreground">Challenges</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Needed to host an educational platform supporting multiple concurrent users</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Required efficient storage and delivery of learning materials (videos, images, documents)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Needed reliable database for structured data (users, courses, enrollments)</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Required traffic distribution and automatic scaling capabilities</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span>Needed comprehensive monitoring and alerting for resource utilization</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4 text-foreground">System Requirements</h3>
              <div className="space-y-3">
                <Card className="bg-background/50 border-blue-600/15">
                  <CardContent className="p-4">
                    <div className="font-semibold text-blue-600 mb-1">High Availability</div>
                    <div className="text-sm text-muted-foreground">Auto Scaling + ALB ensures availability even during traffic spikes</div>
                  </CardContent>
                </Card>
                <Card className="bg-background/50 border-blue-600/15">
                  <CardContent className="p-4">
                    <div className="font-semibold text-blue-600 mb-1">Scalability</div>
                    <div className="text-sm text-muted-foreground">Auto Scaling handles traffic dynamically without manual intervention</div>
                  </CardContent>
                </Card>
                <Card className="bg-background/50 border-blue-600/15">
                  <CardContent className="p-4">
                    <div className="font-semibold text-blue-600 mb-1">Performance</div>
                    <div className="text-sm text-muted-foreground">CloudFront CDN delivers content globally with low latency</div>
                  </CardContent>
                </Card>
                <Card className="bg-background/50 border-blue-600/15">
                  <CardContent className="p-4">
                    <div className="font-semibold text-blue-600 mb-1">Cost Optimization</div>
                    <div className="text-sm text-muted-foreground">Pay-as-you-go AWS services aligned with actual usage</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AWS Services Used */}
      <section id="services" className="py-16 px-4 relative">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">AWS Services Architecture</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {awsServices.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card
                  key={index}
                  className="hover-neon transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 bg-gradient-to-br from-background to-background/80 backdrop-blur-sm border border-blue-600/15"
                >
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <IconComponent className="h-8 w-8 text-blue-600 flex-shrink-0 mt-1" />
                      <div>
                        <CardTitle className="text-lg">{service.name}</CardTitle>
                        <CardDescription className="text-base mt-1">{service.purpose}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.why}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* System Workflow */}
      <section id="workflow" className="py-16 px-4 bg-gradient-to-b from-secondary/30 to-secondary/60 relative">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">System Workflow</h2>
          <div className="space-y-4">
            {workflowSteps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-600 text-white font-bold text-lg flex-shrink-0">
                    {step.number}
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <div className="h-16 w-1 bg-blue-600/30 mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section id="architecture" className="py-16 px-4 relative">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Cloud Infrastructure Diagram</h2>
          <Card className="overflow-hidden border border-blue-600/15">
            <CardContent className="p-0">
              <img
                src="/projects/aws-lms-architecture.png"
                alt="AWS Cloud Architecture for Learning Management System"
                className="w-full h-auto"
              />
            </CardContent>
          </Card>
          <div className="mt-8 p-6 bg-gradient-to-br from-background to-background/80 border border-blue-600/15 rounded-lg">
            <h3 className="font-semibold text-foreground mb-4">Architecture Highlights</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-blue-600">✓</span>
                <span><strong>Request Flow:</strong> Users → CloudFront → ALB → EC2 instances</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✓</span>
                <span><strong>Content Flow:</strong> Static assets served from S3 through CloudFront CDN</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✓</span>
                <span><strong>Data Management:</strong> Structured data in RDS, unstructured media in S3</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✓</span>
                <span><strong>Monitoring:</strong> CloudWatch tracks all metrics and triggers auto-scaling</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-600">✓</span>
                <span><strong>Security:</strong> VPC isolation with public/private subnets and security groups</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section id="benefits" className="py-16 px-4 relative overflow-hidden">
        <div className="absolute top-10 right-20 w-20 h-20 bg-blue-600/8 rounded-full blur-2xl animate-pulse delay-500" />
        <div className="absolute bottom-10 left-20 w-16 h-16 bg-slate-600/10 rounded-full blur-xl animate-pulse delay-1500" />

        <div className="container max-w-4xl mx-auto relative z-10">
          <h2 className="text-3xl font-bold mb-12">Key Benefits Achieved</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">99.9%</div>
                <div className="font-semibold mb-2">High Availability</div>
                <p className="text-sm text-muted-foreground">Auto Scaling + ALB ensures platform uptime during traffic spikes</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">Global</div>
                <div className="font-semibold mb-2">Fast Content Delivery</div>
                <p className="text-sm text-muted-foreground">CloudFront CDN serves content from 200+ edge locations worldwide</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">Real-time</div>
                <div className="font-semibold mb-2">Monitoring & Alerts</div>
                <p className="text-sm text-muted-foreground">CloudWatch provides instant visibility into system health and metrics</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">Automatic</div>
                <div className="font-semibold mb-2">Scaling</div>
                <p className="text-sm text-muted-foreground">Dynamically adds/removes EC2 instances based on demand without manual intervention</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">Secure</div>
                <div className="font-semibold mb-2">Architecture</div>
                <p className="text-sm text-muted-foreground">VPC isolation, security groups, and IAM ensure data protection</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">Cost</div>
                <div className="font-semibold mb-2">Optimized</div>
                <p className="text-sm text-muted-foreground">Pay-as-you-go model ensures costs align with actual resource usage</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Challenges */}
      <section id="challenges" className="py-16 px-4 bg-gradient-to-b from-secondary/30 to-secondary/60 relative">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Challenges & Solutions</h2>
          <div className="space-y-6">
            <Card className="border border-blue-600/15">
              <CardHeader>
                <CardTitle className="text-lg">IAM Permission Restrictions</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p className="mb-2"><strong>Challenge:</strong> AWS Academy sandbox limited IAM permissions, preventing admin user creation with full resource access.</p>
                <p><strong>Solution:</strong> Worked within restricted permissions, leveraging pre-configured IAM roles to maintain security while achieving project objectives.</p>
              </CardContent>
            </Card>
            <Card className="border border-blue-600/15">
              <CardHeader>
                <CardTitle className="text-lg">Load Balancer Health Checks</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p className="mb-2"><strong>Challenge:</strong> EC2 instances were marked unhealthy, preventing traffic routing through the ALB.</p>
                <p><strong>Solution:</strong> Configured proper health check endpoints, verified security group rules allowing ALB to reach application ports, and ensured application responded correctly to health probes.</p>
              </CardContent>
            </Card>
            <Card className="border border-blue-600/15">
              <CardHeader>
                <CardTitle className="text-lg">Security Group Configuration</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p className="mb-2"><strong>Challenge:</strong> Network connectivity issues prevented communication between VPC components.</p>
                <p><strong>Solution:</strong> Configured inbound/outbound rules for ALB ↔ EC2 communication, ALB ↔ internet traffic, EC2 ↔ RDS database queries, and S3 access patterns.</p>
              </CardContent>
            </Card>
            <Card className="border border-blue-600/15">
              <CardHeader>
                <CardTitle className="text-lg">CloudFront Distribution Propagation</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                <p className="mb-2"><strong>Challenge:</strong> CloudFront distribution took time to propagate across edge locations.</p>
                <p><strong>Solution:</strong> Configured cache invalidation policies, understood propagation timelines, and tested distribution endpoints for content delivery validation.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-16 px-4 relative">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Results & Achievements</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6 space-y-3">
                <div className="text-blue-600 font-bold">✓ Successfully Deployed Scalable Architecture</div>
                <p className="text-sm text-muted-foreground">Multi-tier cloud infrastructure handling concurrent user loads with automatic scaling capabilities</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6 space-y-3">
                <div className="text-blue-600 font-bold">✓ Configured VPC Network Infrastructure</div>
                <p className="text-sm text-muted-foreground">Implemented public/private subnets with proper security groups and route tables</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6 space-y-3">
                <div className="text-blue-600 font-bold">✓ Implemented Load Balancing</div>
                <p className="text-sm text-muted-foreground">Application Load Balancer distributing traffic across EC2 instances with health checks</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6 space-y-3">
                <div className="text-blue-600 font-bold">✓ Added Auto Scaling Groups</div>
                <p className="text-sm text-muted-foreground">Automatically manages EC2 capacity based on CPU utilization and demand metrics</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6 space-y-3">
                <div className="text-blue-600 font-bold">✓ Enabled Centralized Monitoring</div>
                <p className="text-sm text-muted-foreground">CloudWatch dashboards with alarms for EC2, RDS, and application performance metrics</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-background to-background/80 border border-blue-600/15">
              <CardContent className="p-6 space-y-3">
                <div className="text-blue-600 font-bold">✓ Implemented Data Storage Strategy</div>
                <p className="text-sm text-muted-foreground">RDS for structured data, S3 for media files, enabling reliable and scalable data management</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 relative">
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in Cloud Architecture?</h2>
          <p className="text-muted-foreground mb-8 text-balance leading-relaxed">
            This project demonstrates practical cloud engineering skills and best practices for building scalable, reliable systems on AWS. Let's discuss how these patterns can be applied to your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              style={{ backgroundColor: "#2563eb", color: "#ffffff" }}
              className="font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              <a href="https://github.com/Aasa89048" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View GitHub
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-blue-600/20 hover:bg-blue-600/8 font-medium"
            >
              <a href="/#contact">
                <Mail className="mr-2 h-4 w-4" />
                Get in Touch
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Back to Portfolio */}
      <section className="py-8 px-4 border-t border-blue-600/10">
        <div className="container max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
        </div>
      </section>
    </div>
  )
}
