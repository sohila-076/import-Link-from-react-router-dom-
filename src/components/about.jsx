import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const About = () => {
  
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.3,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="min-h-screen bg-green-50 flex items-center justify-center px-4 py-16">
      <motion.div
        className="max-w-4xl text-center space-y-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl font-bold text-green-800 font-Lobster"
          variants={itemVariants}
        >
          About Us
        </motion.h1>
        <motion.p className="text-lg text-gray-700 leading-relaxed" variants={itemVariants}>
          Welcome to Herbal Shop — where nature's beauty meets your doorstep. We craft our oils, herbs, and skin care products
          with love, purity, and passion. Every ingredient is ethically sourced, ensuring both trust and quality in every drop.
        </motion.p>
        <motion.div className="grid md:grid-cols-2 gap-6 text-left" variants={itemVariants}>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-green-800">Our Mission</h2>
            <p className="text-gray-700">
              To empower you to embrace natural wellness through pure, sustainable botanical products that nourish body and soul.
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-green-800">Our Values</h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Purity & Quality</li>
              <li>Sustainability</li>
              <li>Ethical Sourcing</li>
              <li>Transparency & Trust</li>
            </ul>
          </div>
        </motion.div>
        <motion.div variants={itemVariants}>
         
         <Link to="/contactus">
          <button
            className="mt-8 px-8 py-3 bg-green-700 text-white rounded-full text-lg hover:bg-green-800 transition duration-300 font-Lobster"
          > 
            Learn More
          </button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;

