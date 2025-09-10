import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Button } from './Button';
import { SectionTitle } from './SectionTitle';
import { ChevronLeft, ChevronRight } from 'lucide-react';
interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
}
interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}
interface MenuPageProps {
  categories: MenuCategory[];
}
export const MenuPage = ({
  categories
}: MenuPageProps) => {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [activePage, setActivePage] = useState(0);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const currentCategory = categories.find(cat => cat.id === activeCategory) || categories[0];
  const itemsPerPage = 2;
  const totalPages = Math.ceil(currentCategory.items.length / itemsPerPage);
  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    setActivePage(0);
    setDirection(0);
  };
  const nextPage = () => {
    if (activePage < totalPages - 1) {
      setDirection(1);
      setActivePage(activePage + 1);
    }
  };
  const prevPage = () => {
    if (activePage > 0) {
      setDirection(-1);
      setActivePage(activePage - 1);
    }
  };
  const pageVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0
    })
  };
  const pageTransition = {
    type: 'tween',
    ease: 'easeInOut',
    duration: 0.5
  };
  const currentItems = currentCategory.items.slice(activePage * itemsPerPage, (activePage + 1) * itemsPerPage);
  return <div className="w-full bg-[#f8f5f2] min-h-screen pt-24 pb-20">
      <div className="container mx-auto px-4">
        <SectionTitle title="Our Menu" subtitle="Discover our carefully crafted dishes made with fresh, locally sourced ingredients" className="mb-12" />
        {/* Menu Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(category => <motion.button key={category.id} className={`px-6 py-3 rounded-sm transition-all ${activeCategory === category.id ? 'bg-[#c87145] text-white' : 'bg-white text-[#1c1814] hover:bg-[#e3d3ba]'}`} onClick={() => handleCategoryChange(category.id)} whileHover={{
          y: -2
        }} whileTap={{
          scale: 0.98
        }}>
              <span className="font-cormorant text-lg tracking-wide">
                {category.name}
              </span>
            </motion.button>)}
        </div>
        {/* Menu Brochure */}
        <div className="relative overflow-hidden" ref={containerRef} style={{
        minHeight: '500px'
      }}>
          <AnimatePresence initial={false} custom={direction}>
            <motion.div key={activePage} custom={direction} variants={pageVariants} initial="enter" animate="center" exit="exit" transition={pageTransition} className="absolute w-full" style={{
            x
          }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {currentItems.map((item, index) => <motion.div key={index} className="bg-white rounded-sm overflow-hidden shadow-md flex flex-col" initial={{
                opacity: 0,
                y: 20
              }} animate={{
                opacity: 1,
                y: 0
              }} transition={{
                duration: 0.5,
                delay: index * 0.2
              }}>
                    <div className="relative h-64 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                      <div className="absolute top-4 right-4 bg-[#1c1814] text-[#e3d3ba] px-4 py-2 font-cormorant font-semibold">
                        {item.price}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl font-cormorant font-semibold mb-2 text-[#1c1814]">
                        {item.name}
                      </h3>
                      <div className="w-16 h-0.5 bg-[#c87145] mb-4"></div>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </motion.div>)}
              </div>
            </motion.div>
          </AnimatePresence>
          {/* Navigation Controls */}
          <div className="flex justify-between mt-8">
            <Button variant="secondary" onClick={prevPage} className={`flex items-center gap-2 ${activePage === 0 ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={activePage === 0}>
              <ChevronLeft size={18} />
              Previous
            </Button>
            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => <button key={i} className={`w-3 h-3 rounded-full transition-all ${i === activePage ? 'bg-[#c87145]' : 'bg-gray-300'}`} onClick={() => {
              setDirection(i > activePage ? 1 : -1);
              setActivePage(i);
            }} />)}
            </div>
            <Button variant="secondary" onClick={nextPage} className={`flex items-center gap-2 ${activePage === totalPages - 1 ? 'opacity-50 cursor-not-allowed' : ''}`} disabled={activePage === totalPages - 1}>
              Next
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>
      </div>
    </div>;
};