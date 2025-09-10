import React from 'react';
import { MenuBook } from '../components/MenuBook';
import { motion } from 'framer-motion';
export const Menu = () => {
  const menuData = [{
    id: 'starters',
    name: 'Starters',
    items: [{
      name: 'Bruschetta',
      description: 'Toasted artisanal bread topped with heirloom tomatoes, fresh basil, garlic, and extra virgin olive oil from local producers',
      price: '€6.50',
      image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    }, {
      name: 'Caprese Salad',
      description: 'Buffalo mozzarella, organic tomatoes, and sweet basil, drizzled with aged balsamic vinegar and premium olive oil',
      price: '€8.00',
      image: 'https://thumbs.dreamstime.com/b/salad-caprese-tomato-mozzarella-basil-top-view-generative-ai-318380938.jpg'
    }, {
      name: 'Mushroom Arancini',
      description: 'Crispy risotto balls filled with wild forest mushrooms, mozzarella, and truffle essence, served with roasted garlic aioli',
      price: '€7.50',
      image: 'https://images.unsplash.com/photo-1599789197514-47270cd526b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    }, {
      name: 'Beef Carpaccio',
      description: 'Thinly sliced prime beef tenderloin with arugula, shaved parmesan, capers, and truffle oil',
      price: '€9.50',
      image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80'
    }, {
      name: 'Prawn Cocktail',
      description: 'Succulent prawns served with a tangy cocktail sauce, avocado, and crisp lettuce',
      price: '€9.00',
      image: 'https://images.unsplash.com/photo-1565895405138-6c3a1555da6a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Smoked Salmon Tartare',
      description: 'House-smoked salmon with capers, shallots, and dill, served with toasted brioche',
      price: '€10.50',
      image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80'
    }]
  }, {
    id: 'mains',
    name: 'Main Courses',
    items: [{
      name: 'Truffle Risotto',
      description: 'Creamy arborio rice with seasonal wild mushrooms, white truffle oil, and aged parmesan, finished with fresh herbs',
      price: '€16.00',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1925&q=80'
    }, {
      name: 'Grilled Sea Bass',
      description: 'Line-caught Mediterranean sea bass with lemon herb butter, served with roasted seasonal vegetables and potato puree',
      price: '€22.00',
      image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Beef Tenderloin',
      description: 'Grass-fed beef tenderloin with red wine reduction, accompanied by truffle mashed potatoes and glazed heirloom carrots',
      price: '€26.00',
      image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Pappardelle Pasta',
      description: 'Handcrafted pappardelle with slow-cooked lamb ragù, fresh herbs, and aged pecorino cheese',
      price: '€18.00',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2032&q=80'
    }, {
      name: 'Duck Breast',
      description: 'Pan-seared duck breast with cherry port reduction, served with wild rice and braised fennel',
      price: '€24.00',
      image: 'https://images.unsplash.com/photo-1518492104633-130d0cc84637?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    }, {
      name: 'Rack of Lamb',
      description: 'Herb-crusted rack of lamb with rosemary jus, served with garlic mashed potatoes and grilled asparagus',
      price: '€28.00',
      image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2076&q=80'
    }, {
      name: 'Lobster Linguine',
      description: 'Fresh linguine pasta tossed with tender lobster meat, cherry tomatoes, and a light white wine sauce',
      price: '€32.00',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80'
    }, {
      name: 'Vegetable Wellington',
      description: 'Roasted seasonal vegetables and mushroom duxelles wrapped in puff pastry, served with truffle cream sauce',
      price: '€19.00',
      image: 'https://plantbasedrdblog.com/wp-content/uploads/2023/12/vegetable-wellington-filling-683x1024.jpg'
    }]
  }, {
    id: 'desserts',
    name: 'Desserts',
    items: [{
      name: 'Chocolate Fondant',
      description: 'Warm chocolate cake with a molten center, served with Tahitian vanilla bean ice cream and fresh berries',
      price: '€8.50',
      image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1854&q=80'
    }, {
      name: 'Panna Cotta',
      description: 'Silky vanilla bean panna cotta with seasonal berry compote and almond tuile',
      price: '€7.00',
      image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    }, {
      name: 'Tiramisu',
      description: 'Traditional Italian dessert with layers of espresso-soaked ladyfingers and mascarpone cream, dusted with premium cocoa',
      price: '€7.50',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    }, {
      name: 'Crème Brûlée',
      description: 'Classic vanilla bean custard with caramelized sugar crust, served with fresh seasonal berries',
      price: '€8.00',
      image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Lemon Tart',
      description: 'Tangy lemon curd in a buttery shortcrust pastry, topped with Italian meringue and candied lemon zest',
      price: '€7.50',
      image: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Cheese Selection',
      description: 'Curated selection of artisanal cheeses served with fig jam, honey, nuts, and artisanal crackers',
      price: '€12.00',
      image: 'https://images.unsplash.com/photo-1452195100486-9cc805987862?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80'
    }]
  }, {
    id: 'drinks',
    name: 'Drinks',
    items: [{
      name: 'Signature Cocktail',
      description: 'Our house special with premium gin, St. Germain elderflower liqueur, cucumber, lime, and a hint of rosemary',
      price: '€9.00',
      image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1972&q=80'
    }, {
      name: 'Wine Selection',
      description: 'Curated selection of wines from local vineyards and internationally acclaimed wine regions',
      price: '€7.00 - €12.00',
      image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Craft Beer',
      description: 'Rotating selection of local craft beers and imported specialty brews',
      price: '€5.50',
      image: 'https://images.unsplash.com/photo-1566633806327-68e152aaf26d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Artisanal Coffee',
      description: 'Specialty coffee prepared using beans from sustainable farms, available in various brewing methods',
      price: '€3.50 - €5.00',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    }, {
      name: 'Aged Whiskey',
      description: 'Premium selection of aged whiskeys from Scotland, Ireland, and Japan',
      price: '€12.00 - €25.00',
      image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80'
    }, {
      name: 'Sparkling Water',
      description: 'Premium sparkling mineral water sourced from natural springs',
      price: '€3.00',
      image: 'https://cdn.shopify.com/s/files/1/0262/9258/4497/files/Sparkling_Water_-_Soda_Sense_480x480.png?v=1709224283'
    }, {
      name: 'Champagne',
      description: 'Finest selection of champagnes from renowned French houses',
      price: '€15.00 - €120.00',
      image: 'https://media.istockphoto.com/id/824942448/photo/serving-champagne-on-party.webp?a=1&b=1&s=612x612&w=0&k=20&c=ZmQF8HdOj0VfERugyf8GmLcXea-foCO2jC6R65E_XkQ='
    }]
  }];
  return <div className="w-full min-h-screen bg-[#1c1814] pt-24 pb-16 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1560780552-ba54683cb263?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')] bg-fixed bg-cover"></div>
      </div>
      {/* Menu Header */}
      <motion.div initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      duration: 0.8
    }} className="container mx-auto px-4 text-center mb-12 relative z-10">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-cormorant font-bold text-[#e3d3ba] mb-4">
          Our Menu
        </h1>
        <div className="w-24 h-0.5 bg-[#c87145] mx-auto mb-6"></div>
        <p className="text-[#a09283] text-lg max-w-2xl mx-auto">
          Discover our carefully crafted selection of dishes made with the
          finest ingredients, prepared with passion and presented with elegance
        </p>
      </motion.div>
      {/* Menu Content */}
      <div className="relative z-10">
        <MenuBook categories={menuData} />
      </div>
      {/* Decorative Elements */}
      <div className="hidden md:block">
        <div className="absolute top-40 left-8 w-20 h-20 border border-[#c87145] opacity-20"></div>
        <div className="absolute bottom-40 right-8 w-20 h-20 border border-[#c87145] opacity-20"></div>
      </div>
    </div>;
};