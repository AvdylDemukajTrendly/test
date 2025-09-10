import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';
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
interface MenuBookProps {
  categories: MenuCategory[];
}
export const MenuBook = ({
  categories
}: MenuBookProps) => {
  const [activeCategory, setActiveCategory] = useState(categories[0].id);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [showSearch, setShowSearch] = useState(false);
  // Get current category data
  const currentCategory = categories.find(cat => cat.id === activeCategory) || categories[0];
  // Handle search and filtering
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredItems(currentCategory.items);
      return;
    }
    const lowercasedSearch = searchTerm.toLowerCase();
    const filtered = currentCategory.items.filter(item => item.name.toLowerCase().includes(lowercasedSearch) || item.description.toLowerCase().includes(lowercasedSearch));
    setFilteredItems(filtered);
  }, [searchTerm, currentCategory]);
  // Reset search when category changes
  useEffect(() => {
    setSearchTerm('');
    setFilteredItems(currentCategory.items);
  }, [activeCategory, currentCategory]);
  const handleCategoryChange = (categoryId: string) => {
    if (categoryId !== activeCategory) {
      setActiveCategory(categoryId);
    }
  };
  return <div className="w-full max-w-7xl mx-auto px-4 py-8">
      {/* Menu Header */}
      <div className="mb-12">
        {/* Category Navigation */}
        <div className="flex flex-wrap items-center justify-center mb-8 relative">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {categories.map(category => <motion.button key={category.id} onClick={() => handleCategoryChange(category.id)} className={`relative px-5 py-2 md:px-8 md:py-3 font-cormorant text-lg md:text-xl tracking-wider 
                  ${activeCategory === category.id ? 'text-[#e3d3ba] bg-[#1c1814]' : 'text-[#1c1814] hover:bg-[#f1f1f1]'} 
                  transition-all duration-300 border border-transparent hover:border-[#c87145]`} whileHover={{
            y: -2
          }} whileTap={{
            y: 0
          }}>
                {category.name}
              </motion.button>)}
          </div>
          <motion.button className="absolute right-0 top-0 md:top-2 p-2 text-[#1c1814] hover:text-[#c87145] transition-colors" onClick={() => setShowSearch(!showSearch)} whileHover={{
          scale: 1.1
        }} whileTap={{
          scale: 0.95
        }}>
            <Search size={22} />
          </motion.button>
        </div>
        {/* Search Bar */}
        <AnimatePresence>
          {showSearch && <motion.div initial={{
          height: 0,
          opacity: 0
        }} animate={{
          height: 'auto',
          opacity: 1
        }} exit={{
          height: 0,
          opacity: 0
        }} transition={{
          duration: 0.3
        }} className="overflow-hidden mb-8">
              <div className="relative">
                <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search menu items..." className="w-full px-4 py-3 pr-10 border border-[#c87145] rounded-none focus:outline-none focus:ring-1 focus:ring-[#c87145] bg-transparent" />
                <Search className="absolute right-3 top-3 text-[#c87145]" size={20} />
              </div>
            </motion.div>}
        </AnimatePresence>
        {/* Category Title */}
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-cormorant font-bold text-[#e3d3ba] mb-2">
            {currentCategory.name}
          </h2>
          <div className="w-24 h-0.5 bg-[#c87145] mx-auto mb-2"></div>
        </div>
      </div>
      {/* Menu Content */}
      <div className="grid grid-cols-1 gap-12">
        {filteredItems.length > 0 ? <AnimatePresence mode="wait">
            <motion.div key={activeCategory} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} exit={{
          opacity: 0,
          y: -20
        }} transition={{
          duration: 0.5
        }}>
              {/* Menu Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                {filteredItems.map((item, index) => <motion.div key={`${activeCategory}-${index}`} className="flex flex-col md:flex-row gap-6" initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0,
              transition: {
                delay: index * 0.1,
                duration: 0.4
              }
            }}>
                    {/* Item Image */}
                    <div className="w-full md:w-1/3 aspect-square overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                    </div>
                    {/* Item Details */}
                    <div className="w-full md:w-2/3 flex flex-col justify-center">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-2xl font-cormorant font-semibold text-[#e3d3ba]">
                          {item.name}
                        </h3>
                        <span className="text-xl font-cormorant font-medium text-[#c87145] ml-2">
                          {item.price}
                        </span>
                      </div>
                      <div className="w-12 h-0.5 bg-[#c87145] mb-3"></div>
                      <p className="text-[#a09283] text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>)}
              </div>
            </motion.div>
          </AnimatePresence> : <div className="text-center py-12">
            <p className="text-[#e3d3ba] text-xl">
              No items found matching your search.
            </p>
            <button className="mt-4 text-[#c87145] hover:underline" onClick={() => setSearchTerm('')}>
              Clear search
            </button>
          </div>}
      </div>
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-12 left-12 w-32 h-32 border border-[#c87145] opacity-20"></div>
        <div className="absolute bottom-12 right-12 w-32 h-32 border border-[#c87145] opacity-20"></div>
      </div>
    </div>;
};