import React, { memo } from 'react';
import { motion } from 'framer-motion';
export const About = () => {
  return <div className="w-full bg-[#f8f5f2] min-h-screen pt-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-64 md:h-96 mb-16">
        <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1559329007-40df8a9345d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80')"
      }} />
        <div className="absolute inset-0 bg-black bg-opacity-40" />
        <div className="container mx-auto px-4 h-full flex items-center justify-center relative z-10">
          <motion.h1 className="text-4xl md:text-5xl font-serif text-white text-center" initial={{
          opacity: 0,
          y: -20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }}>
            Our Story
          </motion.h1>
        </div>
      </section>
      <div className="container mx-auto px-4">
        {/* Our Story */}
        <section className="mb-20">
          <div className="max-w-4xl mx-auto">
            <motion.div className="bg-white p-8 rounded-lg shadow-md" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} viewport={{
            once: true
          }}>
              <h2 className="text-3xl font-serif mb-6 text-[#333f2b] text-center">
                About Krog
              </h2>
              <div className="space-y-6 text-gray-700">
                <p>
                  Krog was born from a passion for creating memorable dining
                  experiences that combine exceptional food with a warm,
                  inviting atmosphere. Established in 2018 in the heart of
                  Pristina, our restaurant lounge has quickly become a favorite
                  destination for locals and visitors alike.
                </p>
                <p>
                  The name "Krog" draws inspiration from Scandinavian design
                  philosophy, representing our commitment to creating a space
                  that is both functional and beautiful, where every detail is
                  carefully considered.
                </p>
                <p>
                  Our team of talented chefs crafts each dish with precision and
                  creativity, using only the finest locally sourced ingredients.
                  We believe that food should not only taste extraordinary but
                  also tell a story and create a mood.
                </p>
                <p>
                  At Krog, we strive to create more than just a place to eat—we
                  aim to provide an experience that engages all the senses and
                  leaves a lasting impression on our guests.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Our Space */}
        <section className="mb-20">
          <motion.div className="text-center mb-12" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }}>
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-[#333f2b]">
              Our Space
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Designed to create a cozy yet sophisticated atmosphere where you
              can relax and enjoy exceptional food
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {['https://images.unsplash.com/photo-1428515613728-6b4607e44363?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', 'https://images.unsplash.com/photo-1484659619207-9165d119dafe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80', 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'].map((image, index) => <motion.div key={index} className="rounded-lg overflow-hidden shadow-md" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: index * 0.2
          }} viewport={{
            once: true
          }}>
                <img src={image} alt={`Krog interior ${index + 1}`} className="w-full h-64 object-cover" />
              </motion.div>)}
          </div>
        </section>
        {/* Our Team */}
        <section className="mb-20">
          <motion.div className="text-center mb-12" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }}>
            <h2 className="text-3xl md:text-4xl font-serif mb-4 text-[#333f2b]">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              The talented individuals who bring Krog to life every day
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
            name: 'Arben Hoxha',
            role: 'Executive Chef',
            bio: 'With over 15 years of culinary experience, Chef Arben brings creativity and passion to every dish.',
            image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80'
          }, {
            name: 'Elena Berisha',
            role: 'Restaurant Manager',
            bio: 'Elena ensures that every guest receives exceptional service and leaves with a memorable experience.',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1961&q=80'
          }, {
            name: 'Driton Krasniqi',
            role: 'Head Sommelier',
            bio: "Driton's expertise in wines and spirits helps create the perfect pairing for your meal.",
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
          }].map((member, index) => <motion.div key={index} className="bg-white rounded-lg overflow-hidden shadow-md text-center" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: index * 0.2
          }} viewport={{
            once: true
          }}>
                <img src={member.image} alt={member.name} className="w-full h-80 object-cover object-center" />
                <div className="p-6">
                  <h3 className="text-xl font-serif mb-1 text-[#333f2b]">
                    {member.name}
                  </h3>
                  <p className="text-[#5f7351] font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </motion.div>)}
          </div>
        </section>
        {/* Our Values */}
        <section>
          <motion.div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} viewport={{
          once: true
        }}>
            <h2 className="text-3xl font-serif mb-6 text-[#333f2b] text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[{
              title: 'Quality',
              description: 'We never compromise on the quality of our ingredients or service.'
            }, {
              title: 'Creativity',
              description: 'We constantly innovate to create unique and memorable dining experiences.'
            }, {
              title: 'Sustainability',
              description: 'We are committed to environmentally responsible practices.'
            }, {
              title: 'Community',
              description: 'We support local producers and actively engage with our community.'
            }].map((value, index) => <div key={index} className="mb-4">
                  <h3 className="text-xl font-serif mb-2 text-[#5f7351]">
                    {value.title}
                  </h3>
                  <p className="text-gray-700">{value.description}</p>
                </div>)}
            </div>
          </motion.div>
        </section>
      </div>
    </div>;
};