import React, { useState, lazy } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    guests: '1',
    date: '',
    time: ''
  });
  const handleChange = e => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = e => {
    e.preventDefault();
    // In a real implementation, this would send the form data to a server
    alert('Form submission functionality would be implemented here.');
    console.log(formData);
  };
  return <div className="w-full bg-[#f8f5f2] min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-12" initial={{
        opacity: 0,
        y: 30
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.8
      }}>
          <h1 className="text-4xl md:text-5xl font-serif mb-6 text-[#333f2b]">
            Contact Us
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            We'd love to hear from you. Make a reservation, ask a question, or
            just say hello.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.2
        }}>
            <div className="bg-white p-8 rounded-lg shadow-md h-full">
              <h2 className="text-2xl font-serif mb-6 text-[#333f2b]">
                Get In Touch
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#f1f5ee] p-3 rounded-full">
                    <MapPin className="text-[#5f7351]" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Address</h3>
                    <p className="text-gray-600">
                      Rr. Jakov Xoxa, Pristina, Kosovo
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#f1f5ee] p-3 rounded-full">
                    <Phone className="text-[#5f7351]" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Phone</h3>
                    <p className="text-gray-600">+383 44 123 456</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#f1f5ee] p-3 rounded-full">
                    <Mail className="text-[#5f7351]" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <p className="text-gray-600">info@krog-lounge.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#f1f5ee] p-3 rounded-full">
                    <Clock className="text-[#5f7351]" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Opening Hours</h3>
                    <p className="text-gray-600">
                      Monday - Sunday: 9:00 AM - 11:00 PM
                    </p>
                  </div>
                </div>
              </div>
              {/* Map */}
              <div className="mt-8">
                <h3 className="font-medium mb-4">Find Us</h3>
                <div className="rounded-lg overflow-hidden h-64">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2934.3476990561564!2d21.158657776499252!3d42.66110971620883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13549ee115f3444d%3A0x22df5d68349f95e7!2sRruga%20Fehmi%20Agani%2C%20Prishtin%C3%AB!5e0!3m2!1sen!2s!4v1689319987037!5m2!1sen!2s" width="100%" height="100%" style={{
                  border: 0
                }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                </div>
              </div>
            </div>
          </motion.div>
          {/* Reservation Form */}
          <motion.div initial={{
          opacity: 0,
          x: 30
        }} animate={{
          opacity: 1,
          x: 0
        }} transition={{
          duration: 0.8,
          delay: 0.4
        }}>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-2xl font-serif mb-6 text-[#333f2b]">
                Make a Reservation
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">
                      Name
                    </label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent" required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      Email
                    </label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
                      Phone
                    </label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent" />
                  </div>
                  <div>
                    <label htmlFor="guests" className="block text-gray-700 mb-2">
                      Number of Guests
                    </label>
                    <select id="guests" name="guests" value={formData.guests} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent">
                      {[1, 2, 3, 4, 5, 6, 7, 8].map(num => <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>)}
                      <option value="9+">9+ Guests</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="date" className="block text-gray-700 mb-2">
                      Date
                    </label>
                    <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent" required />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-gray-700 mb-2">
                      Time
                    </label>
                    <input type="time" id="time" name="time" value={formData.time} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#5f7351] focus:border-transparent"></textarea>
                </div>
                <div>
                  <Button type="submit" variant="primary" className="w-full">
                    Request Reservation
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>;
};