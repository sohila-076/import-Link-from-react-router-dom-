import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = () => {
  return (
    <main className='min-h-screen bg-black py-16 px-4 mt-30'>
      <div className='max-w-5xl mx-auto bg-black p-10 rounded-xl shadow-lg'>
        <h1 className="text-4xl font-bold text-center text-green-500 mb-10 font-Lobster">
          Contact Us
        </h1>
        <div className='grid md:grid-cols-2 gap-10'>
          <form className='space-y-5'>
            <div>
              <label className='block text-sm font-medium text-gray-200'>Name</label>
              <input
                type='text'
                className='w-full mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-white bg-black'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-200'>Email</label>
              <input
                type='email'
                className='w-full mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-white bg-black'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-200'>Message</label>
              <textarea
                rows={5}
                className='w-full mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 text-white bg-black'
              />
            </div>
            <button
              type='submit'
              className='bg-green-700 text-white py-2 px-6 rounded-md hover:bg-green-900 transition duration-300 font-Lobster'
            >
              Send Message
            </button>
          </form>

          <div className='flex flex-col justify-center space-y-6 text-gray-200'>
            <div className='flex items-center gap-4'>
              <FaPhone className='text-green-700' />
              <span>+20 100 123 4567</span>
            </div>
            <div className='flex items-center gap-4'>
              <FaEnvelope className='text-green-700' />
              <span>info@</span>
            </div>
            <div className='flex items-center gap-4'>
              <FaMapMarkerAlt className='text-green-700' />
              <span>Cairo, Egypt</span>
            </div>
            <p className='text-sm mt-6 text-gray-400'>
              We usually respond within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;
