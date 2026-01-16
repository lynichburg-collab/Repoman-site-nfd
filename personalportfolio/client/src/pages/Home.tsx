/**
 * Swiss Modernism Meets Digital Brutalism Portfolio
 * 
 * Design Philosophy:
 * - Asymmetric grid with mathematical precision
 * - Black, white, gray with sapphire blue accents
 * - Sharp, mechanical animations (150-200ms, cubic-bezier(0.4, 0, 0.2, 1))
 * - Oversized numerals as section markers
 * - Space Grotesk for display, IBM Plex Mono for body
 */

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, Github, Linkedin, Mail, Instagram } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background border-b-2 border-foreground">
        <div className="container flex items-center justify-between h-16">
          <div className="text-display text-xl font-bold tracking-tight">PORTFOLIO</div>
          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm font-mono hover:text-accent transition-sharp">ABOUT</a>
            <a href="#projects" className="text-sm font-mono hover:text-accent transition-sharp">PROJECTS</a>
            <a href="#contact" className="text-sm font-mono hover:text-accent transition-sharp">CONTACT</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="/images/hero-abstract-blue.png" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container relative">
          <div className="grid grid-cols-12 gap-8 items-start">
            {/* Main Content - Asymmetric Layout */}
            <div className="col-span-12 lg:col-span-6">
              <div className="space-y-8">
                <div>
                  <div className="text-display text-6xl lg:text-7xl font-black leading-tight tracking-tighter">
                    Hi, my name is
                  </div>
                  <div className="text-display text-8xl lg:text-9xl font-black leading-none tracking-tighter text-accent mt-2">
                    NOAH
                  </div>
                </div>

                <div className="border-l-4 border-accent pl-6 py-4">
                  <p className="text-body text-lg leading-relaxed mb-6">
                    Aerospace Engineering student passionate about flight, propulsion systems, and aircraft design. Combining computation with hands-on engineering to solve complex system-focused challenges.
                  </p>
                </div>

                <div className="border-2 border-foreground p-6 bg-card">
                  <div className="text-display text-4xl font-black text-accent mb-2">5<span className="text-accent">+</span></div>
                  <div className="text-body text-sm">Certificates and Projects</div>
                </div>

                <div className="flex gap-4">
                  <Button
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border-2 border-foreground transition-sharp"
                    asChild
                  >
                    <a href="/resume.pdf" download>
                      <Download className="mr-2 h-5 w-5" />
                      DOWNLOAD RESUME
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="font-mono font-bold border-2 border-foreground transition-sharp hover:bg-accent hover:text-accent-foreground"
                    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    VIEW PROJECTS
                  </Button>
                </div>
              </div>
            </div>

            {/* Side Photo */}
            <div className="col-span-12 lg:col-span-6 flex flex-col gap-8">
              <div className="hidden lg:block w-48 mx-auto">
                <img 
                  src="/images/noah-profile.png" 
                  alt="Noah" 
                  className="w-full h-auto object-cover border-2 border-foreground aspect-[3/4]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 border-t-2 border-foreground">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-display text-5xl font-black mb-4">ABOUT ME</h2>
            <div className="w-24 h-1 bg-accent"></div>
          </div>
          
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-6">
              <p className="text-body text-base leading-relaxed mb-6">
                I'm a student majoring in Aerospace Engineering at the University of Colorado Boulder. I was born and raised in Cape Town, South Africa, and have always been passionate about aircraft and the design of space systems. Through my coursework, I have had the opportunity to engage in laboratory and project work in aerodynamics, propulsion, structural analysis, and control systems. Therefore, it has equipped me with the ability to think of engineering problems from a systems level perspective.
              </p>
              <p className="text-body text-base leading-relaxed mb-6">
                It is really those challenging technical problems that you need to dig into that get me most excited, especially when I can rely on computational methods and thorough analysis. CFD simulations, propulsion concept evaluation, or the application of structural and safety principles; I have a detail-oriented approach and am committed to delivering reliable, high-quality engineering results.
              </p>
            </div>
            
            <div className="col-span-12 lg:col-span-6">
              <div className="border-2 border-foreground p-8 bg-card">
                <h3 className="text-display text-2xl font-bold mb-6">MY TECHNICAL SKILLS</h3>
                <div className="space-y-3 text-body">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">MATLAB/Simulink</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Python</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Excel</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Structures</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Propulsion</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Project Management</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Team Collaboration</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent"></div>
                    <span className="text-lg font-mono">Problem Solving</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 border-t-2 border-foreground bg-card">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-display text-5xl font-black mb-4">PROJECTS & CERTIFICATES</h2>
            <div className="w-24 h-1 bg-accent"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            
            {/* Certificate Card - IAEA Nuclear Security */}
            <Card 
              className="border-2 border-foreground overflow-hidden group hover:shadow-[8px_8px_0px_0px_rgba(15,58,125,1)] transition-sharp"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#0066FF] to-[#0052CC] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-display text-5xl font-black text-white opacity-80 mb-2">IAEA</div>
                  <div className="text-white text-xs font-mono font-bold">Nuclear Security</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-display text-2xl font-bold mb-3 group-hover:text-accent transition-sharp">
                  Nuclear Security Culture
                </h3>
                <p className="text-body text-sm leading-relaxed mb-4">
                  Completed an online e-learning course on Introduction to Nuclear Security Culture through the IAEA's Learning Management System. Gained comprehensive understanding of nuclear security principles and human factors.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Nuclear Security
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Safety
                  </span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border border-foreground transition-sharp"
                  asChild
                >
                  <a href="/certificates/IAEANuclearSecurityCulture.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    DOWNLOAD CERTIFICATE
                  </a>
                </Button>
              </div>
            </Card>

            {/* Certificate Card - IAEA Safeguards */}
            <Card 
              className="border-2 border-foreground overflow-hidden group hover:shadow-[8px_8px_0px_0px_rgba(15,58,125,1)] transition-sharp"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#0066FF] to-[#0052CC] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-display text-5xl font-black text-white opacity-80 mb-2">IAEA</div>
                  <div className="text-white text-xs font-mono font-bold">Safeguards</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-display text-2xl font-bold mb-3 group-hover:text-accent transition-sharp">
                  Safeguards Basic Training
                </h3>
                <p className="text-body text-sm leading-relaxed mb-4">
                  Successfully completed the Basic Training Course on IAEA Safeguards. Developed expertise in international safeguards systems, verification procedures, and nuclear non-proliferation principles.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Safeguards
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Non-Proliferation
                  </span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border border-foreground transition-sharp"
                  asChild
                >
                  <a href="/certificates/IAEASafeguardsBasicTraining.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    DOWNLOAD CERTIFICATE
                  </a>
                </Button>
              </div>
            </Card>

            {/* Project Card - Orbital Collision Detection */}
            <Card 
              className="border-2 border-foreground overflow-hidden group hover:shadow-[8px_8px_0px_0px_rgba(15,58,125,1)] transition-sharp"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#16213e] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-display text-4xl font-black text-white opacity-80 mb-2">MATLAB</div>
                  <div className="text-white text-xs font-mono font-bold">Project</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-display text-2xl font-bold mb-3 group-hover:text-accent transition-sharp">
                  Orbital Collision Detection
                </h3>
                <p className="text-body text-sm leading-relaxed mb-4">
                  A MATLAB-based physics application designed to forecast potential satellite proximity events. Implements numerical two-body orbital mechanics with 3D trajectory visualization and collision detection algorithms.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    MATLAB
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Physics
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Orbital Mechanics
                  </span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border border-foreground transition-sharp"
                  asChild
                >
                  <a href="/projects/OrbitalCollisionDetectionSimulator.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    VIEW PROJECT
                  </a>
                </Button>
              </div>
            </Card>

            {/* Certificate Card - ALA */}
            <Card 
              className="border-2 border-foreground overflow-hidden group hover:shadow-[8px_8px_0px_0px_rgba(15,58,125,1)] transition-sharp"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#8B4545] to-[#5C2E2E] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-display text-6xl font-black text-white opacity-80 mb-2">ALA</div>
                  <div className="text-white text-xs font-mono font-bold">Leadership Accelerator</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-display text-2xl font-bold mb-3 group-hover:text-accent transition-sharp">
                  African Leadership Academy
                </h3>
                <p className="text-body text-sm leading-relaxed mb-4">
                  Completed the ALA Leadership Accelerator Program by the African Leadership Academy and PMI Educational Foundation. Developed advanced leadership and project management skills.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Leadership
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Project Management
                  </span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border border-foreground transition-sharp"
                  asChild
                >
                  <a href="/certificates/AfricanLeadershipAccelerator.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    DOWNLOAD CERTIFICATE
                  </a>
                </Button>
              </div>
            </Card>

            {/* Certificate Card - EDX */}
            <Card 
              className="border-2 border-foreground overflow-hidden group hover:shadow-[8px_8px_0px_0px_rgba(15,58,125,1)] transition-sharp"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#0066CC] to-[#004499] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-display text-5xl font-black text-white opacity-80 mb-2">edX</div>
                  <div className="text-white text-xs font-mono font-bold">Verified Certificate</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-display text-2xl font-bold mb-3 group-hover:text-accent transition-sharp">
                  Aerospace Structures & Design
                </h3>
                <p className="text-body text-sm leading-relaxed mb-4">
                  Completed a comprehensive course of study offered by DelftX, an initiative of Delft University of Technology. Mastered aerospace materials and structures design principles.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Structures
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Materials
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Design
                  </span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border border-foreground transition-sharp"
                  asChild
                >
                  <a href="/certificates/EDXVerifiedAerospaceStructuresandDesignCertificate.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    DOWNLOAD CERTIFICATE
                  </a>
                </Button>
              </div>
            </Card>

            {/* Certificate Card - AWS */}
            <Card 
              className="border-2 border-foreground overflow-hidden group hover:shadow-[8px_8px_0px_0px_rgba(15,58,125,1)] transition-sharp"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#FF9900] to-[#FF8C00] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-display text-5xl font-black text-white opacity-80 mb-2">AWS</div>
                  <div className="text-white text-xs font-mono font-bold">Skill Builder</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-display text-2xl font-bold mb-3 group-hover:text-accent transition-sharp">
                  Cloud Security Essentials
                </h3>
                <p className="text-body text-sm leading-relaxed mb-4">
                  Completed the Cloud Security Essentials for Executives course through AWS Skill Builder. Gained comprehensive understanding of cloud security principles, best practices, and executive-level security considerations.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Cloud Security
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    AWS
                  </span>
                  <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-mono font-bold border border-foreground">
                    Security
                  </span>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border border-foreground transition-sharp"
                  asChild
                >
                  <a href="/certificates/AWSCloudSecurityEssentials.pdf" download>
                    <Download className="mr-2 h-4 w-4" />
                    DOWNLOAD CERTIFICATE
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t-2 border-foreground">
        <div className="container">
          <div className="mb-12">
            <h2 className="text-display text-5xl font-black mb-4">GET IN TOUCH</h2>
            <div className="w-24 h-1 bg-accent"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-body text-lg leading-relaxed mb-8">
                I'm always open to answer and discuss any question you have. Feel free to reach out if you want to know more or if you are interested in a collaboration.
              </p>
              
              <div className="space-y-4">
                <a 
                  href="mailto:noah.dobbin@gmail.com"
                  className="flex items-center gap-4 p-4 border-2 border-foreground hover:bg-accent hover:text-accent-foreground transition-sharp group"
                >
                  <Mail className="h-6 w-6" />
                  <span className="font-mono font-bold">noah.dobbin@gmail.com</span>
                </a>
                
                <a 
                  href="https://instagram.com/noah_dobbin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border-2 border-foreground hover:bg-accent hover:text-accent-foreground transition-sharp group"
                >
                  <Instagram className="h-6 w-6" />
                  <span className="font-mono font-bold">instagram.com/noah_dobbin</span>
                </a>
                
                <a 
                  href="https://linkedin.com/in/noah-f-dobbin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 border-2 border-foreground hover:bg-accent hover:text-accent-foreground transition-sharp group"
                >
                  <Linkedin className="h-6 w-6" />
                  <span className="font-mono font-bold">linkedin.com/in/noah-f-dobbin</span>
                </a>
              </div>
            </div>

            <div className="border-2 border-foreground p-8 bg-card">
              <h3 className="text-display text-2xl font-bold mb-6">DOWNLOAD RESUME</h3>
              <p className="text-body text-sm leading-relaxed mb-6">
                You can find a more in-depth breakdown of my skills and experience here, feel free to check it out!
              </p>
              <Button 
                size="lg" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-mono font-bold border-2 border-foreground transition-sharp"
                asChild
              >
                <a href="/resume.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  DOWNLOAD PDF
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t-2 border-foreground bg-foreground text-background">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-display font-bold">NOAH'S PORTFOLIO © 2026</div>
            <div className="text-body text-sm">
              AEROSPACE ENGINEERING STUDENT
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
