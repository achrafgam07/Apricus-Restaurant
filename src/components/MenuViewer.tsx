import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { X, Download, Utensils, Wine, Coffee, Star, Clock, Search, Heart, Filter, SortAsc, SortDesc, ChefHat, TrendingUp } from 'lucide-react';
import menuPdf from '@/assets/menu.pdf';

interface MenuItem {
  name: string;
  description?: string;
  price: string;
  category: string;
  isPopular?: boolean;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
  isRecommended?: boolean;
}

interface MenuSection {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  items: MenuItem[];
  gradient: string;
  borderColor: string;
  iconBg: string;
  iconColor: string;
}

const MenuViewer = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { language } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'popular'>('name');
  const [priceFilter, setPriceFilter] = useState<{ min: number; max: number }>({ min: 0, max: 50 });
  const [dietaryFilter, setDietaryFilter] = useState<string[]>([]);

  const menuSections: MenuSection[] = [
    {
      id: 'tapas',
      title: language === 'es' ? 'TAPAS · ENTRADAS' : 'TAPAS · STARTERS',
      icon: Utensils,
      gradient: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      items: [
        { name: language === 'es' ? 'Pan y mantequilla' : 'Bread & butter', description: language === 'es' ? 'Pan recién horneado con mantequilla' : 'Fresh bread with butter', price: '2,00€', category: 'tapas', isVegetarian: true },
        { name: language === 'es' ? 'Pan sin gluten y mantequilla' : 'Gluten-free bread & butter', description: language === 'es' ? 'Opción sin gluten' : 'Gluten-free option', price: '2,75€', category: 'tapas', isVegetarian: true, isGlutenFree: true },
        { name: language === 'es' ? 'Patatas fritas caseras' : 'House fries', description: language === 'es' ? 'Patatas especiadas servidas con salsa barbacoa oriental' : 'Spiced fries with oriental BBQ sauce', price: '4,50€', category: 'tapas', isVegetarian: true },
        { name: language === 'es' ? 'Boniato frito al curry Madras' : 'Madras curry sweet potato', description: language === 'es' ? 'Con salsa de chilli dulce' : 'With sweet chilli sauce', price: '5,50€', category: 'tapas', isVegetarian: true, isSpicy: true },
        { name: language === 'es' ? 'Chorizo casero al Pedro Ximénez' : 'Homemade chorizo in PX wine', description: language === 'es' ? 'Con ajo y guindilla' : 'With garlic and chilli', price: '7,00€', category: 'tapas' },
        { name: language === 'es' ? 'Ensaladilla rusa con gambas' : 'Russian salad with prawns', description: language === 'es' ? 'Wakame, atún y mayo de soja y lima' : 'Wakame, tuna, soy–lime mayo', price: '7,50€', category: 'tapas' },
        { name: language === 'es' ? 'Pan bao con pulled pork' : 'Bao bun with pulled pork', description: language === 'es' ? 'Con pico de gallo' : 'With pico de gallo', price: '8,00€', category: 'tapas' },
        { name: language === 'es' ? 'Croquetas de jamón ibérico' : 'Iberian ham croquettes', description: language === 'es' ? 'Con salsa ali-oli' : 'With aioli', price: '8,50€', category: 'tapas' },
        { name: language === 'es' ? 'Guacamole con langostinos' : 'Guacamole with king prawns', description: language === 'es' ? 'Pico de gallo, brotes y totopos de maíz' : 'Pico de gallo, greens & corn chips', price: '9,00€', category: 'tapas' },
        { name: language === 'es' ? 'Samosas de pollo al curry' : 'Chicken curry samosas', description: language === 'es' ? 'Garam masala y salsa raita verde' : 'Garam masala, green raita', price: '9,50€', category: 'tapas', isSpicy: true },
        { name: language === 'es' ? 'Gyozas de pato Pekín' : 'Peking duck gyoza', description: language === 'es' ? 'Crujientes con salsa teriyaki casera' : 'Crispy, house teriyaki', price: '10,00€', category: 'tapas', isRecommended: true },
        { name: language === 'es' ? 'Gambas pil-pil' : 'Pil-pil prawns', description: language === 'es' ? 'Ajo, guindilla y pimentón de la Vera' : 'Garlic, chilli & smoked paprika', price: '14,00€', category: 'tapas', isPopular: true, isSpicy: true }
      ]
    },
    {
      id: 'salads',
      title: language === 'es' ? 'ENSALADAS · SALADS' : 'SALADS',
      icon: Utensils,
      gradient: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      items: [
        { name: language === 'es' ? 'Vegetal' : 'Garden', description: language === 'es' ? 'Mezclum, tomate, pepino, queso griego y crema de aguacate' : 'Mixed greens, tomato, cucumber, Greek cheese & avocado cream', price: '10,50€', category: 'salads', isVegetarian: true, isRecommended: true },
        { name: language === 'es' ? 'César' : 'Caesar', description: language === 'es' ? 'Lechuga romana, pollo crujiente, bacon, cherry, queso curado, picatostes y aderezo César' : 'Romaine, crispy chicken, bacon, cherry tomatoes, aged cheese, croutons & Caesar dressing', price: '13,50€', category: 'salads', isPopular: true },
        { name: language === 'es' ? 'Tailandesa' : 'Thai', description: language === 'es' ? 'Mezclum, gambas, mango, tomate, pepino, pimientos, cacahuetes y aderezo tailandés' : 'Greens, prawns, mango, veg, peanuts & Thai dressing', price: '14,00€', category: 'salads', isSpicy: true },
        { name: language === 'es' ? 'Queso de cabra' : 'Goat\'s cheese', description: language === 'es' ? 'Mezclum, tomate seco, nueces, fresas, manzana, salsa miel–mostaza' : 'Greens, sun-dried tomato, walnuts, strawberry, apple, honey–mustard', price: '14,50€', category: 'salads', isVegetarian: true }
      ]
    },
    {
      id: 'kids',
      title: language === 'es' ? 'MENÚ INFANTIL · KIDS' : 'KIDS MENU',
      icon: Star,
      gradient: 'from-yellow-50 to-orange-50',
      borderColor: 'border-yellow-200',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
      items: [
        { name: language === 'es' ? 'Nuggets de pollo' : 'Chicken nuggets', description: language === 'es' ? 'Con patatas fritas caseras' : 'With house fries', price: '8,00€', category: 'kids' },
        { name: language === 'es' ? 'Hamburguesa de ternera' : 'Beef burger', description: language === 'es' ? 'Con patatas fritas ( +1€ queso )' : 'With fries (+1€ cheese)', price: '9,00€', category: 'kids' },
        { name: language === 'es' ? 'Spaghetti boloñesa' : 'Spaghetti bolognese', description: language === 'es' ? 'Salsa boloñesa' : 'Bolognese sauce', price: '9,00€', category: 'kids' },
        { name: language === 'es' ? 'Lasaña boloñesa' : 'Beef lasagna', description: language === 'es' ? 'Receta clásica' : 'Classic recipe', price: '10,00€', category: 'kids' }
      ]
    },
    {
      id: 'burgers',
      title: language === 'es' ? 'HAMBURGUESAS · PASTAS' : 'BURGERS · PASTA',
      icon: Utensils,
      gradient: 'from-amber-50 to-orange-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      items: [
        { name: language === 'es' ? 'Hamburguesa vegetariana' : 'Vegetarian burger', description: language === 'es' ? 'Lechuga, tomate, brotes y patatas fritas caseras' : 'Lettuce, tomato, sprouts & house fries', price: '12,50€', category: 'burgers', isVegetarian: true },
        { name: language === 'es' ? 'Hamburguesa de ternera' : 'Beef burger', description: language === 'es' ? 'Cheddar, lechuga, tomate, cebolla caramelizada, BBQ aparte, con patatas' : 'Cheddar, lettuce, tomato, caramelized onion, BBQ on side, with fries', price: '14,00€', category: 'burgers', isPopular: true },
        { name: language === 'es' ? 'Hamburguesa de pollo crujiente' : 'Crispy chicken burger', description: language === 'es' ? 'Cheddar, lechuga, tomate, coleslaw, con patatas' : 'Cheddar, lettuce, tomato, slaw, with fries', price: '14,50€', category: 'burgers' },
        { name: language === 'es' ? 'Hamburguesa "Apricus"' : '"Apricus" burger', description: language === 'es' ? 'Cheddar, lechuga, tomate, pepinillos, bacon, huevo frito, con patatas' : 'Cheddar, pickles, bacon, fried egg, with fries', price: '15,95€', category: 'burgers', isRecommended: true },
        { name: language === 'es' ? 'Spaghetti boloñesa casera' : 'Homemade bolognese spaghetti', description: language === 'es' ? 'Salsa de tomate y ternera' : 'Tomato & minced beef sauce', price: '14,00€', category: 'burgers' },
        { name: language === 'es' ? 'Spaghetti pil-pil con langostinos' : 'Pil-pil prawn spaghetti', description: language === 'es' ? 'Ajo, guindilla y pimentón de la Vera' : 'Garlic, chilli & smoked paprika', price: '16,00€', category: 'burgers', isSpicy: true },
        { name: language === 'es' ? 'Lasaña de la casa' : 'House lasagna', description: language === 'es' ? 'Salsa boloñesa casera' : 'Homemade bolognese sauce', price: '14,50€', category: 'burgers' }
      ]
    },
    {
      id: 'mains',
      title: language === 'es' ? 'PLATOS PRINCIPALES · MAINS' : 'MAIN COURSES',
      icon: Utensils,
      gradient: 'from-amber-50 to-orange-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      items: [
        { name: language === 'es' ? 'Brocheta de pollo satay' : 'Chicken satay skewer', description: language === 'es' ? 'Marinada en coco, curry, jengibre & lemon grass; salsa cacahuete, verduras y patatas baby' : 'Coconut-curry marinade; peanut sauce, veg & baby potatoes', price: '17,00€', category: 'mains', isSpicy: true },
        { name: language === 'es' ? 'Panceta de cerdo asada' : 'Roasted crispy pork belly', description: language === 'es' ? 'Con puré de patata, verduras y salsa de vino tinto' : 'With mash, vegetables & red wine jus', price: '19,00€', category: 'mains', isRecommended: true },
        { name: language === 'es' ? 'Costilla de cerdo BBQ' : 'Slow-roasted BBQ pork ribs', description: language === 'es' ? 'Con patatas fritas caseras' : 'With house fries', price: '21,00€', category: 'mains', isPopular: true },
        { name: language === 'es' ? 'Salmón teriyaki' : 'Teriyaki glazed salmon', description: language === 'es' ? 'Con verduras y patatas baby al wok' : 'With wok veg & baby potatoes', price: '22,50€', category: 'mains', isRecommended: true },
        { name: language === 'es' ? 'Lomo de dorada asada' : 'Roasted gilthead sea bream', description: language === 'es' ? 'Verduras salteadas, patatas baby y salsa tártara casera' : 'Sautéed veg, baby potatoes & tartar sauce', price: '22,50€', category: 'mains', isRecommended: true },
        { name: language === 'es' ? 'Lomo de atún en costra de sésamo' : 'Sesame-crusted tuna loin', description: language === 'es' ? 'Verduras al wok en salsa teriyaki' : 'Wok veg in teriyaki sauce', price: '24,00€', category: 'mains', isRecommended: true }
      ]
    },
    {
      id: 'grilled',
      title: language === 'es' ? 'CARNES A LA PIEDRA · HOT STONE MEATS' : 'HOT STONE MEATS',
      icon: Star,
      gradient: 'from-red-50 to-rose-50',
      borderColor: 'border-red-200',
      iconBg: 'bg-red-100',
      iconColor: 'text-red-600',
      items: [
        { name: language === 'es' ? 'Chuletas de cordero' : 'Lamb chops', price: '23,00€', category: 'grilled', isRecommended: true },
        { name: language === 'es' ? 'Lomo alto argentino' : 'Argentinian ribeye', price: '24,00€', category: 'grilled', isPopular: true },
        { name: language === 'es' ? 'Lomo bajo argentino' : 'Argentinian sirloin', price: '24,50€', category: 'grilled' },
        { name: language === 'es' ? 'Solomillo de ternera argentino' : 'Argentinian beef tenderloin', price: '25,50€', category: 'grilled', isRecommended: true },
        { name: language === 'es' ? 'Chateaubriand (mín. 2 pers.)' : 'Chateaubriand (min 2)', price: '25,50€ pp', category: 'grilled', isRecommended: true }
      ]
    },
    {
      id: 'desserts',
      title: language === 'es' ? 'POSTRES · DESSERTS' : 'DESSERTS',
      icon: Coffee,
      gradient: 'from-rose-50 to-pink-50',
      borderColor: 'border-rose-200',
      iconBg: 'bg-rose-100',
      iconColor: 'text-rose-600',
      items: [
        { name: language === 'es' ? 'Tarta de queso y chocolate blanco' : 'White-chocolate cheesecake', description: language === 'es' ? 'Suave y cremosa, con salsa de frutos rojos y mango' : 'Smooth & creamy, with berry and mango sauces', price: '7,00€', category: 'desserts', isVegetarian: true, isPopular: true },
        { name: language === 'es' ? 'Tarta de manzana caliente' : 'Warm apple tart', description: language === 'es' ? 'Con salsa inglesa ( +1€ bola de vainilla )' : 'With custard (+1€ vanilla scoop)', price: '7,00€', category: 'desserts', isVegetarian: true },
        { name: language === 'es' ? 'Helado mixto vainilla y chocolate' : 'Vanilla & chocolate ice cream', description: language === 'es' ? 'Con frutos rojos' : 'With berries', price: '7,00€', category: 'desserts', isVegetarian: true },
        { name: language === 'es' ? 'Brownie de chocolate' : 'Warm chocolate brownie', description: language === 'es' ? 'Con helado de vainilla' : 'With vanilla ice cream', price: '7,00€', category: 'desserts', isVegetarian: true, isRecommended: true },
        { name: language === 'es' ? 'Pavlova' : 'Pavlova', description: language === 'es' ? 'Merengue crujiente con crema de mascarpone y frutos rojos' : 'Crispy meringue, mascarpone cream & berries', price: '7,50€', category: 'desserts', isVegetarian: true },
        { name: language === 'es' ? 'Crepes de pistacho' : 'Pistachio crepes', description: language === 'es' ? 'Con salsa de pistacho y de frutos rojos, helado de vainilla' : 'Pistachio & berry sauces, vanilla ice cream', price: '7,50€', category: 'desserts', isVegetarian: true, isRecommended: true }
      ]
    },
    {
      id: 'breakfast',
      title: language === 'es' ? 'DESAYUNOS · BREAKFAST · HUEVOS & MÁS' : 'BREAKFAST · EGGS & MORE',
      icon: Coffee,
      gradient: 'from-amber-50 to-yellow-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      items: [
        { name: language === 'es' ? 'Desayuno inglés' : 'Full English breakfast', description: language === 'es' ? 'Salchichas, bacon, huevos fritos, champiñón, alubias y pan tostado' : 'Sausages, bacon, fried eggs, mushroom, baked beans & toast', price: '10,00€', category: 'breakfast', isPopular: true },
        { name: language === 'es' ? 'Huevos fritos con bacon' : 'Fried eggs & bacon', description: language === 'es' ? 'Con pan tostado' : 'With toast', price: '9,00€', category: 'breakfast' },
        { name: language === 'es' ? 'Huevos revueltos con salmón' : 'Scrambled eggs with smoked salmon', description: language === 'es' ? 'Con ensalada y pan tostado' : 'With salad & toast', price: '11,00€', category: 'breakfast', isRecommended: true },
        { name: language === 'es' ? 'Tortilla jamón y queso' : 'Ham & cheese omelette', description: language === 'es' ? 'Con ensalada y pan tostado' : 'With salad & toast', price: '9,50€', category: 'breakfast' },
        { name: language === 'es' ? 'Huevos benedict' : 'Eggs Benedict', description: language === 'es' ? 'Muffin inglés, bacon, guacamole, holandesa & ensalada' : 'English muffin, bacon, guacamole, hollandaise & salad', price: '11,50€', category: 'breakfast', isRecommended: true },
        { name: language === 'es' ? 'Huevos royale' : 'Eggs Royale', description: language === 'es' ? 'Muffin inglés, salmón ahumado, guacamole, holandesa & ensalada' : 'English muffin, smoked salmon, guacamole, hollandaise & salad', price: '13,00€', category: 'breakfast', isRecommended: true },
        { name: language === 'es' ? 'Yogurt bowl' : 'Yoghurt bowl', description: language === 'es' ? 'Frutos rojos, plátano y granola casera' : 'Berries, banana & homemade granola', price: '8,50€', category: 'breakfast', isVegetarian: true },
        { name: language === 'es' ? 'Pancakes' : 'Pancakes', description: language === 'es' ? 'Yogur, sirope de arce, frutas y pistachos' : 'Yoghurt, maple syrup, fruit & pistachios', price: '9,00€', category: 'breakfast', isVegetarian: true, isPopular: true }
      ]
    },
    {
      id: 'sandwiches',
      title: language === 'es' ? 'TOSTADAS · SANDWICHES · CROISSANTS · BAGUETTES' : 'TOASTS · SANDWICHES · CROISSANTS · BAGUETTES',
      icon: Utensils,
      gradient: 'from-amber-50 to-yellow-50',
      borderColor: 'border-amber-200',
      iconBg: 'bg-amber-100',
      iconColor: 'text-amber-600',
      items: [
        { name: language === 'es' ? 'Tostada con tomate' : 'Toast with tomato', description: language === 'es' ? 'Baguette blanco o integral con AOVE y tomate triturado' : 'White or whole baguette, EVOO & crushed tomato', price: '4,00€', category: 'sandwiches', isVegetarian: true },
        { name: language === 'es' ? 'Tostada con mantequilla y mermelada' : 'Toast with butter & jam', description: language === 'es' ? 'Baguette blanco o integral' : 'White or whole baguette', price: '4,00€', category: 'sandwiches', isVegetarian: true },
        { name: language === 'es' ? 'Croissant con mantequilla y mermelada' : 'Croissant with butter & jam', description: language === 'es' ? 'Croissant clásico con mantequilla y mermelada' : 'Classic croissant with butter & jam', price: '4,50€', category: 'sandwiches', isVegetarian: true },
        { name: language === 'es' ? 'Croissant mixto' : 'Ham & cheese croissant', description: language === 'es' ? 'Croissant relleno con jamón york y queso' : 'Croissant filled with ham & cheese', price: '5,00€', category: 'sandwiches', isPopular: true },
        { name: language === 'es' ? 'Sándwich mixto' : 'Ham & cheese sandwich', description: language === 'es' ? 'Clásico jamón york y queso' : 'Classic ham & cheese', price: '5,00€', category: 'sandwiches' },
        { name: language === 'es' ? 'Baguette de pollo asado' : 'Roast chicken baguette', description: language === 'es' ? 'Queso manchego, lechuga y tomate' : 'Manchego, lettuce & tomato', price: '8,50€', category: 'sandwiches', isRecommended: true },
        { name: language === 'es' ? 'Baguette jamón serrano' : 'Serrano ham baguette', description: language === 'es' ? 'Con tomate y manchego' : 'With tomato & manchego', price: '8,50€', category: 'sandwiches', isRecommended: true },
        { name: language === 'es' ? 'Baguette bacon y cheddar' : 'Bacon & cheddar baguette', description: language === 'es' ? 'Con lechuga y tomate' : 'With lettuce & tomato', price: '8,50€', category: 'sandwiches' },
        { name: language === 'es' ? 'Tosta integral con huevos' : 'Wholegrain toast with eggs', description: language === 'es' ? 'Lechuga, tomate y guacamole, huevos revueltos' : 'Lettuce, tomato, guacamole & scrambled eggs', price: '8,50€', category: 'sandwiches', isVegetarian: true, isRecommended: true }
      ]
    }
  ];

  // Smart filtering and search
  const filteredSections = useMemo(() => {
    let sections = activeSection === 'all' 
      ? menuSections 
      : menuSections.filter(section => section.id === activeSection);

    // Apply search filter
    if (searchQuery) {
      sections = sections.map(section => ({
        ...section,
        items: section.items.filter(item => 
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description?.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(section => section.items.length > 0);
    }

    // Apply dietary filters
    if (dietaryFilter.length > 0) {
      sections = sections.map(section => ({
        ...section,
        items: section.items.filter(item => {
          if (dietaryFilter.includes('vegetarian') && !item.isVegetarian) return false;
          if (dietaryFilter.includes('gluten-free') && !item.isGlutenFree) return false;
          if (dietaryFilter.includes('spicy') && !item.isSpicy) return false;
          return true;
        })
      })).filter(section => section.items.length > 0);
    }

    // Apply price filter
    sections = sections.map(section => ({
      ...section,
      items: section.items.filter(item => {
        const price = parseFloat(item.price.replace('€', '').replace(',', '.'));
        return price >= priceFilter.min && price <= priceFilter.max;
      })
    })).filter(section => section.items.length > 0);

    // Apply sorting
    sections = sections.map(section => ({
      ...section,
      items: [...section.items].sort((a, b) => {
        if (sortBy === 'price') {
          const priceA = parseFloat(a.price.replace('€', '').replace(',', '.'));
          const priceB = parseFloat(b.price.replace('€', '').replace(',', '.'));
          return priceA - priceB;
        }
        if (sortBy === 'popular') {
          if (a.isPopular && !b.isPopular) return -1;
          if (!a.isPopular && b.isPopular) return 1;
          return 0;
        }
        return a.name.localeCompare(b.name);
      })
    }));

    return sections;
  }, [activeSection, searchQuery, dietaryFilter, priceFilter, sortBy]);

  // Smart recommendations
  const recommendations = useMemo(() => {
    const allItems = menuSections.flatMap(section => section.items);
    return allItems.filter(item => item.isRecommended || item.isPopular).slice(0, 6);
  }, []);

  const toggleFavorite = (itemName: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(itemName)) {
        newFavorites.delete(itemName);
      } else {
        newFavorites.add(itemName);
      }
      return newFavorites;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
      <div className="relative w-full h-full max-w-6xl max-h-[95vh] bg-white rounded-2xl overflow-hidden">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 z-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl md:text-3xl font-playfair font-bold text-foreground">
              {language === 'es' ? 'Menú Inteligente' : 'Smart Menu'}
            </h2>
            <div className="flex items-center space-x-4">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="flex items-center space-x-2"
              >
                <a 
                  href={menuPdf} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  download="Menu-Apricus-GastroBar.pdf"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'es' ? 'PDF' : 'PDF'}</span>
                </a>
              </Button>
              <Button
                onClick={onClose}
                variant="outline"
                size="sm"
                className="p-2"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Smart Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder={language === 'es' ? 'Buscar platos...' : 'Search dishes...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          {/* Smart Filters */}
          <div className="mb-4 space-y-3">
            {/* Dietary Filters */}
            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => setDietaryFilter(prev => 
                  prev.includes('vegetarian') 
                    ? prev.filter(f => f !== 'vegetarian')
                    : [...prev, 'vegetarian']
                )}
                variant={dietaryFilter.includes('vegetarian') ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                🌱 {language === 'es' ? 'Vegetariano' : 'Vegetarian'}
              </Button>
              <Button
                onClick={() => setDietaryFilter(prev => 
                  prev.includes('gluten-free') 
                    ? prev.filter(f => f !== 'gluten-free')
                    : [...prev, 'gluten-free']
                )}
                variant={dietaryFilter.includes('gluten-free') ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                🌾 {language === 'es' ? 'Sin Gluten' : 'Gluten-Free'}
              </Button>
              <Button
                onClick={() => setDietaryFilter(prev => 
                  prev.includes('spicy') 
                    ? prev.filter(f => f !== 'spicy')
                    : [...prev, 'spicy']
                )}
                variant={dietaryFilter.includes('spicy') ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                🌶️ {language === 'es' ? 'Picante' : 'Spicy'}
              </Button>
            </div>

            {/* Sort Options */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">{language === 'es' ? 'Ordenar:' : 'Sort:'}</span>
              <Button
                onClick={() => setSortBy('name')}
                variant={sortBy === 'name' ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                <SortAsc className="w-3 h-3 mr-1" />
                {language === 'es' ? 'Nombre' : 'Name'}
              </Button>
              <Button
                onClick={() => setSortBy('price')}
                variant={sortBy === 'price' ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                <SortDesc className="w-3 h-3 mr-1" />
                {language === 'es' ? 'Precio' : 'Price'}
              </Button>
              <Button
                onClick={() => setSortBy('popular')}
                variant={sortBy === 'popular' ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                <TrendingUp className="w-3 h-3 mr-1" />
                {language === 'es' ? 'Popular' : 'Popular'}
              </Button>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={() => setActiveSection('all')}
              variant={activeSection === 'all' ? 'default' : 'outline'}
              size="sm"
              className="text-xs"
            >
              {language === 'es' ? 'Todo' : 'All'}
            </Button>
            {menuSections.map((section) => (
              <Button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                variant={activeSection === section.id ? 'default' : 'outline'}
                size="sm"
                className="text-xs"
              >
                {section.title}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Content */}
        <div className="overflow-y-auto h-full p-6">
          {/* Smart Recommendations */}
          {activeSection === 'all' && recommendations.length > 0 && (
            <div className="mb-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <ChefHat className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  {language === 'es' ? 'Recomendaciones del Chef' : 'Chef\'s Recommendations'}
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recommendations.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-white/80 rounded-lg border border-white/50"
                  >
                    <div className="flex-1">
                      <div className="font-medium text-sm">{item.name}</div>
                      <div className="text-xs text-muted-foreground">{item.price}</div>
                    </div>
                    <button
                      onClick={() => toggleFavorite(item.name)}
                      className="ml-2"
                    >
                      <Heart 
                        className={`w-4 h-4 ${
                          favorites.has(item.name) 
                            ? 'text-red-500 fill-red-500' 
                            : 'text-gray-400 hover:text-red-500'
                        }`} 
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-8">
            {filteredSections.map((section) => (
              <div
                key={section.id}
                className={`rounded-2xl border-2 ${section.borderColor} bg-gradient-to-br ${section.gradient} p-6`}
              >
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 ${section.iconBg} rounded-xl flex items-center justify-center mr-4`}>
                    <section.icon className={`w-6 h-6 ${section.iconColor}`} />
                  </div>
                  <h3 className="text-xl md:text-2xl font-playfair font-bold text-foreground">
                    {section.title}
                  </h3>
                </div>

                <div className="grid gap-4">
                  {section.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-start py-4 px-4 rounded-xl bg-white/70 hover:bg-white/90 transition-all duration-300 border border-white/30 group"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="font-semibold text-foreground text-base">
                            {item.name}
                          </div>
                          <div className="flex items-center gap-1">
                            {item.isPopular && (
                              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                {language === 'es' ? 'Popular' : 'Popular'}
                              </span>
                            )}
                            {item.isRecommended && (
                              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                <ChefHat className="w-3 h-3" />
                                {language === 'es' ? 'Recomendado' : 'Recommended'}
                              </span>
                            )}
                            {item.isVegetarian && (
                              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                🌱
                              </span>
                            )}
                            {item.isGlutenFree && (
                              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                                🌾
                              </span>
                            )}
                            {item.isSpicy && (
                              <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                                🌶️
                              </span>
                            )}
                          </div>
                          <button
                            onClick={() => toggleFavorite(item.name)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-2"
                          >
                            <Heart 
                              className={`w-4 h-4 ${
                                favorites.has(item.name) 
                                  ? 'text-red-500 fill-red-500' 
                                  : 'text-gray-400 hover:text-red-500'
                              }`} 
                            />
                          </button>
                        </div>
                        {item.description && (
                          <div className="text-sm text-muted-foreground leading-relaxed">
                            {item.description}
                          </div>
                        )}
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        <span className="text-primary font-bold text-base bg-primary/10 px-3 py-1 rounded-full">
                          {item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuViewer;
