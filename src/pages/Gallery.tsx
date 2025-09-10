import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Masonry from 'react-masonry-css';
export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const categories = [{
    id: 'all',
    name: 'All'
  }, {
    id: 'space',
    name: 'Our Space'
  }, {
    id: 'food',
    name: 'Our Food'
  }, {
    id: 'events',
    name: 'Events'
  }];
  const galleryImages = [{
    id: 1,
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'space',
    alt: 'Restaurant interior with ambient lighting'
  }, {
    id: 2,
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'space',
    alt: 'Cozy dining area'
  }, {
    id: 3,
    src: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1925&q=80',
    category: 'food',
    alt: 'Truffle risotto dish'
  }, {
    id: 4,
    src: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
    category: 'food',
    alt: 'Bruschetta appetizer'
  }, {
    id: 5,
    src: 'https://images.unsplash.com/photo-1525610553991-2bede1a236e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'space',
    alt: 'Bar area with mood lighting'
  }, {
    id: 6,
    src: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'food',
    alt: 'Beef tenderloin dish'
  }, {
    id: 7,
    src: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'events',
    alt: 'Private dining event'
  }, {
    id: 8,
    src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1854&q=80',
    category: 'food',
    alt: 'Chocolate fondant dessert'
  }, {
    id: 9,
    src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80',
    category: 'events',
    alt: 'Special celebration event'
  }, {
    id: 10,
    src: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1972&q=80',
    category: 'food',
    alt: 'Signature cocktail'
  }, {
    id: 11,
    src: 'https://images.unsplash.com/photo-1484659619207-9165d119dafe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    category: 'space',
    alt: 'Outdoor seating area'
  }, {
    id: 12,
    src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80',
    category: 'events',
    alt: 'Wine tasting event'
  }];
  const filteredImages = activeCategory === 'all' ? galleryImages : galleryImages.filter(img => img.category === activeCategory);
  const breakpointColumnsObj = {
    default: 3,
    1100: 3,
    700: 2,
    500: 1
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
            Gallery
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            Explore our space, dishes, and special moments at Krog
          </p>
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => <button key={category.id} className={`px-6 py-2 rounded-full transition-colors ${activeCategory === category.id ? 'bg-[#5f7351] text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`} onClick={() => setActiveCategory(category.id)}>
                {category.name}
              </button>)}
          </div>
        </motion.div>
        {/* Gallery Grid */}
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        duration: 0.5
      }}>
          <Masonry breakpointCols={breakpointColumnsObj} className="flex w-auto -ml-4" columnClassName="pl-4 bg-clip-padding">
            {filteredImages.map((image, index) => <motion.div key={image.id} className="mb-4 cursor-pointer overflow-hidden rounded-lg" initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            delay: index * 0.1
          }} whileHover={{
            scale: 1.02
          }} onClick={() => setSelectedImage(image)}>
                <img src={image.src} alt={image.alt} className="w-full h-auto" />
              </motion.div>)}
          </Masonry>
        </motion.div>
        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
              <button className="absolute top-6 right-6 text-white hover:text-gray-300 transition-colors" onClick={() => setSelectedImage(null)}>
                <X size={32} />
              </button>
              <motion.div initial={{
            scale: 0.8,
            opacity: 0
          }} animate={{
            scale: 1,
            opacity: 1
          }} exit={{
            scale: 0.8,
            opacity: 0
          }} transition={{
            duration: 0.3
          }} className="max-w-4xl max-h-[80vh] relative" onClick={e => e.stopPropagation()}>
                <img src={selectedImage.src} alt={selectedImage.alt} className="max-w-full max-h-[80vh] object-contain" />
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 text-white p-4">
                  <p>{selectedImage.alt}</p>
                </div>
              </motion.div>
            </motion.div>}
        </AnimatePresence>
      </div>
    </div>;
};