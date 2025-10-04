import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import './my_data.css'
export default function Portfolio() {
  return (
    <div className="mstart">
      {/* Header */}
      <header className="text-center py-10 bg-white shadow-md">
        <h1 className="text-4xl font-bold text-blue-700">N. Rajesh</h1>
        <p className="text-lg text-gray-600 mt-2">
          Former Bank Employee | RBL Bank | Customer Relations & Gold Loan Expert
        </p>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center mt-10 px-4 text-center">
        <motion.img
          src="/img1.jpeg" // 👈 your photo (place it in public folder)
          alt="Rajesh"
          className="w-40 h-40 rounded-full shadow-xl border-4 border-blue-600 object-cover"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6 }}
        />
        <h2 className="text-2xl font-semibold mt-4 text-blue-700">
          Welcome to My Portfolio
        </h2>
        <p className="max-w-xl mt-2 text-gray-600">
          I am Rajesh, a professional with over 1 year of experience at RBL Bank,
          specializing in customer service, loan processing, and financial assistance.
          My goal is to provide efficient and trustworthy financial solutions to clients.
        </p>
      </section>

      {/* Experience Section */}
      <section className="max-w-4xl mx-auto mt-16 px-4">
        <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          Experience
        </h2>
        <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">
          <h3 className="text-xl font-semibold text-gray-800">
            RBL Bank (Ratnakar Bank Limited)
          </h3>
          <p className="text-sm text-gray-500">Customer Service Executive | 1+ Year</p>
          <ul className="mt-3 space-y-2 text-gray-700">
            <li>✔ Assisted customers in gold loan processing and account management.</li>
            <li>✔ Ensured smooth documentation and secure handling of gold assets.</li>
            <li>✔ Provided financial solutions tailored to customer needs.</li>
            <li>✔ Worked efficiently with branch teams to meet performance targets.</li>
          </ul>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-4xl mx-auto mt-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            "Customer Service",
            "Gold Loan Processing",
            "Documentation",
            "Team Collaboration",
            "Financial Advisory",
            "Communication",
          ].map((skill) => (
            <motion.div
              key={skill}
              className="p-4 bg-white shadow-md rounded-xl hover:shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <p className="font-medium text-gray-700">{skill}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto mt-16 mb-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-blue-700 mb-6">Contact Me</h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <div className="flex items-center gap-2">
            <Phone className="text-blue-600" /> <span>+91 96666 90450</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="text-blue-600" /> <span>rajesh@example.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="text-blue-600" /> <span>India</span>
          </div>
        </div>

        <button className="mt-6 px-6 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-xl shadow-md transition">
          Connect with Me
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white text-center py-4">
        <p>© 2025 Rajesh</p>
      </footer>
    </div>
  );
}
