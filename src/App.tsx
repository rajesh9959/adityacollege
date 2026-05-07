import { motion } from "motion/react";
import { 
  GraduationCap, 
  MapPin, 
  Phone, 
  Mail, 
  BookOpen, 
  Users, 
  Award, 
  ChevronRight, 
  Menu, 
  X,
  ExternalLink,
  Search,
  Globe
} from "lucide-react";
import { useState } from "react";

const NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Courses", href: "#courses" },
  { name: "Placements", href: "#placements" },
  { name: "Admissions", href: "#admissions" },
  { name: "Contact", href: "#contact" },
];

const COURSES = [
  {
    title: "B.Sc. Forensic Science",
    description: "Explore the world of criminal investigation and scientific analysis.",
    icon: <Search className="w-6 h-6" />,
  },
  {
    title: "B.Sc. Data Science",
    description: "Master the art of data analysis and machine learning.",
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: "B.BA Digital Marketing",
    description: "Learn modern business strategies in the digital world.",
    icon: <Award className="w-6 h-6" />,
  },
  {
    title: "B.Com Professional",
    description: "Advanced commerce education with industry focus.",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    title: "B.CA Artificial Intelligence",
    description: "Lead the future with AI and software engineering.",
    icon: <Users className="w-6 h-6" />,
  },
];

const STATS = [
  { label: "Placements", value: "3500+", sub: "Students Placed yearly" },
  { label: "Excellence", value: "35+", sub: "Years of Legacy" },
  { label: "Campuses", value: "10+", sub: "Across East Godavari" },
  { label: "Courses", value: "25+", sub: "UG & PG Programs" },
];

const RECRUITERS = [
  "TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Amazon", "Deloitte", "HCL"
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="bg-primary p-2 rounded-lg">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-primary block leading-none">ADITYA</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Degree College</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-primary text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/20">
                Apply Now
              </button>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-slate-100 px-4 py-6"
          >
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-slate-600"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-primary text-white px-6 py-3 rounded-xl text-center">
                Apply Now
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-bold uppercase tracking-wider mb-6">
                Accredited by NAAC with 'A+' Grade
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold mb-6 text-primary leading-[1.1]">
                Empowering the <span className="text-accent italic font-serif">Future</span> Leaders.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl">
                Experience excellence in education with industry-ready courses, modern facilities, and a track record of world-class placements at Aditya Degree College, Kakinada.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-primary text-white px-8 py-4 rounded-full font-bold flex items-center justify-center group">
                  Explore Courses
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-bold flex items-center justify-center hover:bg-slate-50 transition-colors">
                  Virtual Tour
                </button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
                <img 
                  src="college_campus_hero.jpg" 
                  alt="College Campus" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl z-20 max-w-[240px]">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="bg-green-100 p-2 rounded-full">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <span className="font-bold text-slate-800">Top Ranking</span>
                </div>
                <p className="text-sm text-slate-500">Top 5 Degree Colleges in Andhra Pradesh for 2024.</p>
              </div>
              <div className="absolute top-10 -right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-accent text-sm font-semibold uppercase tracking-widest mb-1">{stat.label}</div>
                <p className="text-slate-400 text-xs">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-lg translate-y-8">
                    <img src="stduents_lab.jpg" alt="Lab" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-accent/20 flex items-center justify-center">
                     <p className="text-accent font-display text-4xl p-6 text-center font-bold">Inspiration Starts Here.</p>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-[3/4] bg-primary rounded-2xl p-6 text-white flex flex-col justify-end">
                    <Users className="w-12 h-12 mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Student Focus</h3>
                    <p className="text-slate-300 text-sm">Individual attention and holistic development approach.</p>
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                    <img src="https://images.unsplash.com/photo-1523050853063-913a3eab4bc6?auto=format&fit=crop&q=80" alt="Graduation" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-base font-bold text-accent uppercase tracking-[0.2em] mb-4">The Legacy of Aditya</h2>
              <h3 className="text-4xl font-bold text-primary mb-6 leading-tight">
                Shaping the Next Generation of Industry Ready Professionals.
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Aditya Degree College, Kakinada is the premier institution of Aditya Group of Educational Institutions. Founded with a vision to provide specialized and high-quality higher education, we have consistently delivered excellence in academics and career placements.
              </p>
              <ul className="space-y-4 mb-8">
                {["Industry-aligned curriculum", "High-tech computer & science labs", "Expert Faculty from Premier Institutions", "100% Placement Assistance"].map((item) => (
                  <li key={item} className="flex items-center text-slate-700 font-medium">
                    <div className="bg-green-100 p-1 rounded-full mr-3">
                      <ChevronRight className="w-4 h-4 text-green-600" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="border-b-2 border-primary pb-1 text-primary font-bold hover:text-accent hover:border-accent transition-all">
                Learn more about our vision
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-accent font-bold uppercase tracking-widest mb-4">Academic Programs</h2>
            <h3 className="text-4xl font-bold text-primary">Discover Your Potential</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map((course) => (
              <motion.div
                key={course.title}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all"
              >
                <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center text-primary mb-6">
                  {course.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{course.title}</h4>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                  {course.description}
                </p>
                <button className="flex items-center text-sm font-bold text-primary group">
                  View Syllabus
                  <ExternalLink className="ml-2 w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Placements Section */}
      <section id="placements" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h2 className="text-accent font-bold uppercase tracking-widest mb-4">Career Connect</h2>
                <h3 className="text-4xl font-bold text-primary leading-tight">
                  Our Students Work with <br /> Global Leaders.
                </h3>
              </div>
              <div className="bg-accent/10 p-6 rounded-2xl border border-accent/20 text-center md:text-left">
                 <p className="text-4xl font-bold text-accent mb-1">3500+</p>
                 <p className="text-xs uppercase font-bold text-accent tracking-tighter">Offers in 2023-24</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {RECRUITERS.map((name) => (
              <div key={name} className="h-32 rounded-2xl bg-slate-50 flex items-center justify-center p-8 grayscale hover:grayscale-0 transition-all cursor-pointer">
                 <span className="text-2xl font-bold text-slate-300 hover:text-primary">{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="grid lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center space-x-2 mb-8">
                <div className="bg-white p-2 rounded-lg">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <span className="text-xl font-bold block leading-none">ADITYA</span>
                  <span className="text-xs text-white/60 uppercase tracking-widest">Degree College</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                Pioneering education in East Godavari for over 3 decades. We lead the way in technical and professional degree programs.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-accent">Navigation</h4>
              <ul className="space-y-4 text-slate-400">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="hover:text-white transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-accent">Contact Us</h4>
              <ul className="space-y-6 text-slate-400">
                <li className="flex gap-4">
                  <MapPin className="w-5 h-5 text-accent shrink-0" />
                  <span className="text-sm">Sambamurthy Nagar, Kakinada, Andhra Pradesh 533001</span>
                </li>
                <li className="flex gap-4">
                   <Phone className="w-5 h-5 text-accent shrink-0" />
                   <span className="text-sm">+91 99631 76662</span>
                </li>
                <li className="flex gap-4">
                   <Mail className="w-5 h-5 text-accent shrink-0" />
                   <span className="text-sm">adckkd@aditya.ac.in</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 uppercase tracking-widest text-accent">Location</h4>
              <div className="aspect-square rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                 <MapPin className="w-12 h-12 text-white/20" />
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm">
              &copy; 2024 Aditya Degree College, Kakinada. All rights reserved.
            </p>
            <div className="flex gap-6 text-slate-500 text-sm">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
