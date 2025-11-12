"use client";

import { useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-slate-800">Dr. Jonathan Mitchell, MD</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Specializations", "Publications", "Education", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                    activeSection === item.toLowerCase() ? "text-blue-600" : "text-slate-600"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
                Harvard Medical School Faculty
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Dr. Jonathan Mitchell
              </h1>
              <p className="text-2xl text-slate-600 mb-4">MD, PhD, FACC</p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Distinguished Professor of Cardiology & Internal Medicine at Harvard Medical School. 
                Pioneering research in cardiovascular disease prevention and innovative treatment methodologies.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
                >
                  Schedule Consultation
                </button>
                <button
                  onClick={() => scrollToSection("publications")}
                  className="px-8 py-3 bg-white text-slate-700 rounded-lg font-semibold hover:bg-slate-50 transition-colors border-2 border-slate-200"
                >
                  View Publications
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 shadow-2xl flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-8xl mb-4">👨‍⚕️</div>
                  <p className="text-sm opacity-90">Professional Photo</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6 max-w-xs">
                <p className="text-3xl font-bold text-blue-600 mb-1">25+</p>
                <p className="text-slate-600 text-sm">Years of Excellence in Medicine</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">About Dr. Mitchell</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Clinical Excellence</h3>
              <p className="text-slate-600 leading-relaxed">
                Over 25 years of clinical practice with a focus on patient-centered care and innovative treatment approaches.
              </p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🔬</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Research Pioneer</h3>
              <p className="text-slate-600 leading-relaxed">
                Published over 150 peer-reviewed articles in leading medical journals, advancing cardiovascular medicine.
              </p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 shadow-lg">
              <div className="text-4xl mb-4">🎓</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Academic Leadership</h3>
              <p className="text-slate-600 leading-relaxed">
                Mentoring the next generation of physicians and researchers at Harvard Medical School.
              </p>
            </div>
          </div>
          <div className="bg-slate-50 rounded-xl p-8 md:p-12">
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Dr. Jonathan Mitchell is a board-certified cardiologist and internist with an exceptional track record 
              in both clinical practice and medical research. His groundbreaking work in preventive cardiology has 
              transformed treatment protocols worldwide, saving countless lives.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              As a Professor at Harvard Medical School and attending physician at Massachusetts General Hospital, 
              Dr. Mitchell combines cutting-edge research with compassionate patient care. His dedication to medical 
              education and innovation has earned him numerous accolades and the respect of colleagues globally.
            </p>
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section id="specializations" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Medical Specializations</h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            Expertise across multiple domains of cardiovascular and internal medicine
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Interventional Cardiology", desc: "Advanced catheter-based treatments for heart disease" },
              { title: "Preventive Cardiology", desc: "Risk assessment and prevention strategies" },
              { title: "Heart Failure Management", desc: "Comprehensive care for chronic heart conditions" },
              { title: "Cardiac Imaging", desc: "Expert interpretation of echocardiography and cardiac MRI" },
              { title: "Clinical Research", desc: "Leading clinical trials for novel therapies" },
              { title: "Internal Medicine", desc: "Holistic approach to adult healthcare" }
            ].map((spec, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-slate-100">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl">❤️</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{spec.title}</h3>
                <p className="text-slate-600">{spec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Research & Publications</h2>
          <p className="text-lg text-slate-600 mb-12 text-center max-w-3xl mx-auto">
            Contributing to medical science through rigorous research and scholarly publications
          </p>
          <div className="grid gap-6 mb-8">
            {[
              {
                title: "Novel Biomarkers in Acute Coronary Syndrome: A Prospective Study",
                journal: "New England Journal of Medicine",
                year: "2024",
                citations: "342"
              },
              {
                title: "Long-term Outcomes of Preventive Cardiology Interventions",
                journal: "The Lancet",
                year: "2023",
                citations: "567"
              },
              {
                title: "Machine Learning Applications in Cardiovascular Risk Prediction",
                journal: "JAMA Cardiology",
                year: "2023",
                citations: "428"
              },
              {
                title: "Comparative Effectiveness of Heart Failure Treatment Protocols",
                journal: "Circulation",
                year: "2022",
                citations: "691"
              }
            ].map((pub, index) => (
              <div key={index} className="bg-slate-50 rounded-xl p-6 hover:bg-slate-100 transition-colors border border-slate-200">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{pub.title}</h3>
                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                  <span className="font-semibold">{pub.journal}</span>
                  <span>•</span>
                  <span>{pub.year}</span>
                  <span>•</span>
                  <span>{pub.citations} citations</span>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white text-center">
            <p className="text-3xl font-bold mb-2">150+</p>
            <p className="text-lg">Peer-Reviewed Publications</p>
            <p className="text-sm opacity-90 mt-2">H-index: 68 | Total Citations: 12,500+</p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Education & Credentials</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Academic Background</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-600 pl-6">
                  <p className="text-sm text-slate-500 mb-1">2010 - Present</p>
                  <h4 className="text-lg font-bold text-slate-900">Professor of Medicine</h4>
                  <p className="text-slate-600">Harvard Medical School</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-6">
                  <p className="text-sm text-slate-500 mb-1">1998 - 2002</p>
                  <h4 className="text-lg font-bold text-slate-900">Fellowship in Cardiology</h4>
                  <p className="text-slate-600">Massachusetts General Hospital</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-6">
                  <p className="text-sm text-slate-500 mb-1">1995 - 1998</p>
                  <h4 className="text-lg font-bold text-slate-900">Residency in Internal Medicine</h4>
                  <p className="text-slate-600">Johns Hopkins Hospital</p>
                </div>
                <div className="border-l-4 border-blue-600 pl-6">
                  <p className="text-sm text-slate-500 mb-1">1991 - 1995</p>
                  <h4 className="text-lg font-bold text-slate-900">MD, PhD</h4>
                  <p className="text-slate-600">Stanford University School of Medicine</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Awards & Recognition</h3>
              <div className="space-y-4">
                {[
                  { year: "2023", award: "Distinguished Scientist Award", org: "American Heart Association" },
                  { year: "2021", award: "Excellence in Medical Education", org: "Harvard Medical School" },
                  { year: "2019", award: "Lifetime Achievement Award", org: "American College of Cardiology" },
                  { year: "2017", award: "Top Doctor in Cardiology", org: "Boston Magazine" },
                  { year: "2015", award: "Research Innovation Award", org: "National Institutes of Health" }
                ].map((award, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
                    <div className="flex-shrink-0 w-16 text-center">
                      <p className="text-sm font-bold text-blue-600">{award.year}</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{award.award}</h4>
                      <p className="text-sm text-slate-600">{award.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { label: "Board Certifications", value: "3" },
              { label: "Years Teaching", value: "20+" },
              { label: "Residents Trained", value: "200+" },
              { label: "Speaking Engagements", value: "150+" }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg">
                <p className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</p>
                <p className="text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-4 text-center">Get in Touch</h2>
          <p className="text-lg text-slate-600 mb-12 text-center">
            For consultations, speaking engagements, or research collaborations
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-slate-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📍</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Office Location</p>
                    <p className="text-slate-600">Harvard Medical School<br />25 Shattuck Street<br />Boston, MA 02115</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📧</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="text-slate-600">jmitchell@hms.harvard.edu</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <p className="text-slate-600">(617) 555-0123</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Office Hours</h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-slate-200">
                  <span className="text-slate-600">Monday - Thursday</span>
                  <span className="font-semibold text-slate-900">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200">
                  <span className="text-slate-600">Friday</span>
                  <span className="font-semibold text-slate-900">9:00 AM - 3:00 PM</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-600">Weekend</span>
                  <span className="font-semibold text-slate-900">By Appointment</span>
                </div>
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-slate-700">
                  <strong>Note:</strong> For medical emergencies, please call 911 or visit your nearest emergency room.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-center text-white">
            <h3 className="text-2xl font-bold mb-4">Schedule a Consultation</h3>
            <p className="mb-6 opacity-90">
              New patient appointments and second opinions available
            </p>
            <button className="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-slate-100 transition-colors">
              Request Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Dr. Jonathan Mitchell, MD, PhD, FACC</h3>
          <p className="text-slate-400 mb-6">
            Professor of Medicine, Harvard Medical School | Attending Physician, Massachusetts General Hospital
          </p>
          <div className="flex justify-center gap-6 mb-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">ResearchGate</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">Google Scholar</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">PubMed</a>
          </div>
          <p className="text-sm text-slate-500">
            © 2024 Dr. Jonathan Mitchell. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
