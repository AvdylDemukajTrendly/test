import React, { useEffect, useState, useRef, lazy, memo } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ScrollIndicator } from '../components/ScrollIndicator';
import { ParallaxImage } from '../components/ParallaxImage';
import { SectionTitle } from '../components/SectionTitle';
import { MapPin, Phone, Mail, Clock, Utensils, Wine, Users, Music } from 'lucide-react';
export const Home = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroSectionRef = useRef(null);
  const {
    scrollYProgress
  } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start']
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  const heroImages = ['https://images.unsplash.com/photo-1514933651103-005eec06c04b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80', 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80', 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'];
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prevIndex => (prevIndex + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroImages.length]);
  return <div className="w-full bg-[#f8f5f2]">
      {/* Hero Section with Parallax */}
      <section ref={heroSectionRef} className="relative h-screen overflow-hidden">
        {heroImages.map((image, index) => <motion.div key={index} className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: `url(${image})`,
        opacity: currentImageIndex === index ? 1 : 0,
        scale: heroScale
      }} initial={{
        opacity: 0
      }} animate={{
        opacity: currentImageIndex === index ? 1 : 0,
        transition: {
          duration: 2
        }
      }} />)}
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        <motion.div className="container mx-auto px-4 h-full flex flex-col justify-center items-center relative z-10 text-center" style={{
        opacity: heroOpacity
      }}>
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.5,
          duration: 1
        }} className="mb-6 text-[#c87145]">
            <span className="font-cormorant text-xl md:text-2xl tracking-widest">
              SINCE 2018
            </span>
          </motion.div>
          <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-cormorant mb-6 text-white font-semibold" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.7,
          duration: 1
        }}>
            KROG
          </motion.h1>
          <motion.div className="w-24 h-0.5 bg-[#c87145] mb-6" initial={{
          width: 0
        }} animate={{
          width: '6rem'
        }} transition={{
          delay: 0.9,
          duration: 1
        }} />
          <motion.p className="text-xl md:text-2xl mb-10 max-w-2xl text-[#e3d3ba] font-light" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1.1,
          duration: 1
        }}>
            An exclusive dining experience in the heart of Pristina
          </motion.p>
          <motion.div className="flex flex-col sm:flex-row gap-4" initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 1.3,
          duration: 1
        }}>
            <Link to="/menu">
              <Button variant="primary" size="lg" className="font-cormorant text-xl tracking-wider">
                Explore Our Menu
              </Button>
            </Link>
            <Link to="#about">
              <Button variant="outline" size="lg" className="font-cormorant text-xl tracking-wider">
                Our Story
              </Button>
            </Link>
          </motion.div>
        </motion.div>
        <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10">
          <ScrollIndicator color="#e3d3ba" />
        </div>
      </section>

      {/* About Section with Vintage Aesthetic */}
      <section id="about" className="py-20 bg-[#1c1814] text-[#e3d3ba]">
        <div className="container mx-auto px-4">
          <SectionTitle title="Our Story" subtitle="A journey of passion, tradition, and culinary excellence" light={true} className="mb-16" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{
            opacity: 0,
            x: -50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }} viewport={{
            once: true
          }}>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1428515613728-6b4607e44363?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Krog interior" className="w-full h-auto rounded-sm z-10 relative" />
                <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-[#c87145] rounded-sm -z-10"></div>
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            x: 50
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} viewport={{
            once: true
          }} className="space-y-6">
              <p className="text-lg font-light leading-relaxed text-[#a09283]">
                Krog was born from a passion for creating memorable dining
                experiences that combine exceptional food with a warm, inviting
                atmosphere. Established in 2018 in the heart of Pristina, our
                restaurant lounge has quickly become a favorite destination for
                locals and visitors alike.
              </p>
              <p className="text-lg font-light leading-relaxed text-[#a09283]">
                The name "Krog" draws inspiration from Scandinavian design
                philosophy, representing our commitment to creating a space that
                is both functional and beautiful, where every detail is
                carefully considered.
              </p>
              <p className="text-lg font-light leading-relaxed text-[#a09283]">
                Our team of talented chefs crafts each dish with precision and
                creativity, using only the finest locally sourced ingredients.
                We believe that food should not only taste extraordinary but
                also tell a story and create a mood.
              </p>
              <div className="pt-6">
                <Link to="/menu">
                  <Button variant="primary" className="font-cormorant text-lg tracking-wider">
                    Discover Our Menu
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section with Parallax */}
      <section className="py-20 bg-[#f8f5f2] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <SectionTitle title="The Krog Experience" subtitle="Immerse yourself in an atmosphere of elegance and comfort" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
            icon: <Utensils size={32} className="text-[#c87145]" />,
            title: 'Exquisite Cuisine',
            description: 'Fresh ingredients transformed into mood-inspired dishes that delight the senses'
          }, {
            icon: <Wine size={32} className="text-[#c87145]" />,
            title: 'Curated Drinks',
            description: 'An extensive selection of wines, craft cocktails, and premium spirits'
          }, {
            icon: <Users size={32} className="text-[#c87145]" />,
            title: 'Private Events',
            description: 'Bespoke experiences for special occasions and intimate gatherings'
          }, {
            icon: <Music size={32} className="text-[#c87145]" />,
            title: 'Ambient Atmosphere',
            description: 'Carefully selected music and lighting to enhance your dining experience'
          }].map((feature, index) => <motion.div key={index} className="bg-white p-8 rounded-sm shadow-md border-b-2 border-[#c87145]" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: index * 0.1
          }} viewport={{
            once: true,
            margin: '-50px'
          }} whileHover={{
            y: -5,
            transition: {
              duration: 0.2
            }
          }}>
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-xl font-cormorant font-semibold mb-3 text-center text-[#1c1814]">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-center">
                  {feature.description}
                </p>
              </motion.div>)}
          </div>
        </div>
        <ParallaxImage src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Background texture" speed={0.2} className="absolute inset-0 opacity-10 z-0" />
      </section>

      {/* Gallery Section with 3D Effects */}
      <section className="py-20 bg-[#1c1814]">
        <div className="container mx-auto px-4">
          <SectionTitle title="Our Gallery" subtitle="A glimpse into the Krog experience" light={true} className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[{
            src: 'https://images.unsplash.com/photo-1484659619207-9165d119dafe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            alt: 'Krog interior',
            delay: 0
          }, {
            src: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1925&q=80',
            alt: 'Signature dish',
            delay: 0.1
          }, {
            src: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1972&q=80',
            alt: 'Craft cocktail',
            delay: 0.2
          }, {
            src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
            alt: 'Beef tenderloin',
            delay: 0.3
          }, {
            src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
            alt: 'Special event',
            delay: 0.4
          }, {
            src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1854&q=80',
            alt: 'Chocolate dessert',
            delay: 0.5
          }].map((image, index) => <motion.div key={index} className="overflow-hidden cursor-pointer relative group" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: image.delay
          }} viewport={{
            once: true,
            margin: '-50px'
          }} whileHover={{
            scale: 1.02
          }}>
                <img src={image.src} alt={image.alt} className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
                  <p className="text-white text-lg font-cormorant tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {image.alt}
                  </p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Testimonials with 3D Cards */}
      <section className="py-20 bg-[#f8f5f2] relative overflow-hidden">
        <ParallaxImage src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Background texture" speed={0.2} className="absolute inset-0 opacity-5 z-0" />
        <div className="container mx-auto px-4 relative z-10">
          <SectionTitle title="What Our Guests Say" subtitle="The experiences of those who've dined with us" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
            text: 'The ambiance at Krog is unmatched. The food was exquisite and the service impeccable. Every detail has been thoughtfully considered, creating an experience that goes beyond mere dining.',
            author: 'Maria K.',
            delay: 0
          }, {
            text: "Found this gem on a trip to Pristina. The truffle risotto was the best I've ever had, and the cocktails were creative and delicious. The vintage atmosphere transported me to another era.",
            author: 'James L.',
            delay: 0.2
          }, {
            text: 'Perfect place for a special occasion. The staff went above and beyond to make our anniversary dinner memorable. The wine selection is impressive and perfectly complements their menu.',
            author: 'Ana D.',
            delay: 0.4
          }].map((testimonial, index) => <motion.div key={index} className="bg-white p-8 rounded-sm shadow-lg border-l-2 border-[#c87145]" initial={{
            opacity: 0,
            y: 30,
            rotateY: 30
          }} whileInView={{
            opacity: 1,
            y: 0,
            rotateY: 0
          }} transition={{
            duration: 0.8,
            delay: testimonial.delay,
            type: 'spring',
            stiffness: 100
          }} viewport={{
            once: true,
            margin: '-50px'
          }}>
                <div className="text-4xl text-[#c87145] font-serif mb-4">"</div>
                <p className="text-gray-700 mb-6 italic font-light">
                  {testimonial.text}
                </p>
                <div className="flex items-center">
                  <div className="w-10 h-0.5 bg-[#c87145] mr-4"></div>
                  <p className="text-[#1c1814] font-medium">
                    {testimonial.author}
                  </p>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionTitle title="Meet Our Team" subtitle="The talented individuals who bring Krog to life every day" className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{
            name: 'Arben Hoxha',
            role: 'Executive Chef',
            bio: 'With over 15 years of culinary experience, Chef Arben brings creativity and passion to every dish.',
            image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2080&q=80',
            delay: 0
          }, {
            name: 'Elena Berisha',
            role: 'Restaurant Manager',
            bio: 'Elena ensures that every guest receives exceptional service and leaves with a memorable experience.',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1961&q=80',
            delay: 0.2
          }, {
            name: 'Driton Krasniqi',
            role: 'Head Sommelier',
            bio: "Driton's expertise in wines and spirits helps create the perfect pairing for your meal.",
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
            delay: 0.4
          }].map((member, index) => <motion.div key={index} className="overflow-hidden group" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8,
            delay: member.delay
          }} viewport={{
            once: true,
            margin: '-50px'
          }}>
                <div className="relative overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-80 object-cover object-center transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-xl font-cormorant font-semibold mb-1">
                      {member.name}
                    </h3>
                    <p className="text-[#c87145] font-medium mb-2">
                      {member.role}
                    </p>
                    <p className="text-sm text-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-[#1c1814] text-[#e3d3ba]">
        <div className="container mx-auto px-4">
          <SectionTitle title="Our Values" subtitle="The principles that guide everything we do" light={true} className="mb-16" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[{
            title: 'Quality',
            description: 'We never compromise on the quality of our ingredients or service.',
            delay: 0
          }, {
            title: 'Creativity',
            description: 'We constantly innovate to create unique and memorable dining experiences.',
            delay: 0.2
          }, {
            title: 'Sustainability',
            description: 'We are committed to environmentally responsible practices.',
            delay: 0.4
          }, {
            title: 'Community',
            description: 'We support local producers and actively engage with our community.',
            delay: 0.6
          }].map((value, index) => <motion.div key={index} className="p-6 border border-[#2c2520] rounded-sm" initial={{
            opacity: 0,
            y: 30
          }} whileInView={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: value.delay
          }} viewport={{
            once: true,
            margin: '-50px'
          }} whileHover={{
            y: -5,
            transition: {
              duration: 0.2
            }
          }}>
                <h3 className="text-xl font-cormorant font-semibold mb-3 text-[#c87145]">
                  {value.title}
                </h3>
                <p className="text-[#a09283]">{value.description}</p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-[#f8f5f2]">
        <div className="container mx-auto px-4">
          <SectionTitle title="Contact Us" subtitle="We'd love to hear from you" className="mb-16" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div initial={{
            opacity: 0,
            x: -30
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8
          }} viewport={{
            once: true
          }}>
              <div className="bg-white p-8 rounded-sm shadow-md h-full border-l-2 border-[#c87145]">
                <h3 className="text-2xl font-cormorant font-semibold mb-6 text-[#1c1814]">
                  Get In Touch
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f1f5ee] p-3 rounded-full">
                      <MapPin className="text-[#c87145]" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1 text-[#1c1814]">
                        Address
                      </h4>
                      <p className="text-gray-600">
                        Rr. Jakov Xoxa, Pristina, Kosovo
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f1f5ee] p-3 rounded-full">
                      <Phone className="text-[#c87145]" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1 text-[#1c1814]">Phone</h4>
                      <p className="text-gray-600">+383 44 123 456</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f1f5ee] p-3 rounded-full">
                      <Mail className="text-[#c87145]" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1 text-[#1c1814]">Email</h4>
                      <p className="text-gray-600">info@krog-lounge.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-[#f1f5ee] p-3 rounded-full">
                      <Clock className="text-[#c87145]" />
                    </div>
                    <div>
                      <h4 className="font-medium mb-1 text-[#1c1814]">
                        Opening Hours
                      </h4>
                      <p className="text-gray-600">
                        Monday - Sunday: 9:00 AM - 11:00 PM
                      </p>
                    </div>
                  </div>
                </div>
                {/* Map */}
                <div className="mt-8">
                  <h4 className="font-medium mb-4 text-[#1c1814]">Find Us</h4>
                  <div className="rounded-sm overflow-hidden h-64 border border-[#e3d3ba]">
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
          }} whileInView={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} viewport={{
            once: true
          }}>
              <div className="bg-white p-8 rounded-sm shadow-md border-r-2 border-[#c87145]">
                <h3 className="text-2xl font-cormorant font-semibold mb-6 text-[#1c1814]">
                  Make a Reservation
                </h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 mb-2">
                        Name
                      </label>
                      <input type="text" id="name" name="name" className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent" required />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-gray-700 mb-2">
                        Email
                      </label>
                      <input type="email" id="email" name="email" className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 mb-2">
                        Phone
                      </label>
                      <input type="tel" id="phone" name="phone" className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent" />
                    </div>
                    <div>
                      <label htmlFor="guests" className="block text-gray-700 mb-2">
                        Number of Guests
                      </label>
                      <select id="guests" name="guests" className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent">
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
                      <input type="date" id="date" name="date" className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent" required />
                    </div>
                    <div>
                      <label htmlFor="time" className="block text-gray-700 mb-2">
                        Time
                      </label>
                      <input type="time" id="time" name="time" className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent" required />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-700 mb-2">
                      Special Requests
                    </label>
                    <textarea id="message" name="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-[#c87145] focus:border-transparent"></textarea>
                  </div>
                  <div>
                    <Button type="submit" variant="primary" className="w-full font-cormorant text-lg tracking-wider">
                      Request Reservation
                    </Button>
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#1c1814] text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{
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
            <h2 className="text-3xl md:text-4xl font-cormorant font-semibold mb-6 text-[#e3d3ba]">
              Ready to Experience Krog?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-[#a09283]">
              Make a reservation today and enjoy a memorable dining experience
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#contact">
                <Button variant="primary" size="lg" className="font-cormorant text-xl tracking-wider">
                  Make a Reservation
                </Button>
              </a>
              <Link to="/menu">
                <Button variant="outline" size="lg" className="font-cormorant text-xl tracking-wider">
                  Explore Menu
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>;
};