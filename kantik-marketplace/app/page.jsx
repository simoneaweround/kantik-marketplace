'use client';

import React, { useState, useEffect } from 'react';
import { Search, MapPin, Bed, Bath, Square, Heart, Filter, X, Phone, Mail } from 'lucide-react';

export default function KantikMarketplace() {
  const [properties, setProperties] = useState([
    {
      id: 1,
      title: 'Villa de Lujo en Temozón Norte',
      location: 'Temozón Norte, Mérida',
      price: 8500000,
      type: 'Venta',
      bedrooms: 4,
      bathrooms: 4.5,
      area: 450,
      image: 'https://placehold.co/800x600/e8f4f8/1a5f7a?text=Villa+Lujo',
      featured: true,
      description: 'Espectacular villa con acabados de primera calidad, alberca y jardín amplio.'
    },
    {
      id: 2,
      title: 'Departamento Amueblado Centro',
      location: 'Centro Histórico, Mérida',
      price: 18000,
      type: 'Renta',
      bedrooms: 2,
      bathrooms: 2,
      area: 120,
      image: 'https://placehold.co/800x600/f0e8d8/8b6f47?text=Depto+Centro',
      featured: false,
      description: 'Departamento completamente amueblado, listo para mudarse, ubicación privilegiada.'
    },
    {
      id: 3,
      title: 'Casa con Jardín Amplio',
      location: 'García Ginerés, Mérida',
      price: 4200000,
      type: 'Venta',
      bedrooms: 3,
      bathrooms: 3,
      area: 280,
      image: 'https://placehold.co/800x600/d4e8d4/2d5a2d?text=Casa+Jardin',
      featured: true,
      description: 'Hermosa casa con gran jardín, perfecta para familias que buscan espacio y tranquilidad.'
    },
    {
      id: 4,
      title: 'Penthouse Vista al Mar',
      location: 'Progreso, Yucatán',
      price: 6800000,
      type: 'Venta',
      bedrooms: 3,
      bathrooms: 3,
      area: 220,
      image: 'https://placehold.co/800x600/e0f0ff/2a5a8a?text=Penthouse+Mar',
      featured: false,
      description: 'Increíble penthouse con vista panorámica al mar, terraza privada y amenidades de lujo.'
    },
    {
      id: 5,
      title: 'Casa Amueblada Montes de Amé',
      location: 'Montes de Amé, Mérida',
      price: 25000,
      type: 'Renta',
      bedrooms: 3,
      bathrooms: 2.5,
      area: 200,
      image: 'https://placehold.co/800x600/fff0e0/a07040?text=Casa+Ame',
      featured: false,
      description: 'Casa completamente amueblada en privada con seguridad 24/7, lista para habitar.'
    },
    {
      id: 6,
      title: 'Loft Moderno Altabrisa',
      location: 'Altabrisa, Mérida',
      price: 3200000,
      type: 'Venta',
      bedrooms: 1,
      bathrooms: 1,
      area: 85,
      image: 'https://placehold.co/800x600/f5f5f5/404040?text=Loft+Moderno',
      featured: true,
      description: 'Loft de diseño contemporáneo con acabados minimalistas y excelente ubicación.'
    }
  ]);

  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('Todos');
  const [priceRange, setPriceRange] = useState([0, 20000000]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    filterProperties();
  }, [searchTerm, selectedType, priceRange]);

  const filterProperties = () => {
    let filtered = properties;

    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedType !== 'Todos') {
      filtered = filtered.filter(p => p.type === selectedType);
    }

    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    setFilteredProperties(filtered);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
    );
  };

  if (selectedProperty) {
    return <PropertyDetails property={selectedProperty} onClose={() => setSelectedProperty(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">K</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Kantik Real Estate</h1>
                <p className="text-sm text-slate-600">Tu hogar ideal en Yucatán</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center">
                <Phone className="w-4 h-4 mr-2" />
                Contactar
              </button>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por ubicación o nombre..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 h-12 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none px-4"
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="h-12 px-6 bg-slate-700 hover:bg-slate-800 text-white rounded-lg flex items-center"
            >
              <Filter className="w-5 h-5 mr-2" />
              Filtros
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-slate-50 rounded-lg border-2 border-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Tipo de Operación</label>
                  <select 
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="w-full h-10 px-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  >
                    <option>Todos</option>
                    <option>Venta</option>
                    <option>Renta</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Precio Mínimo</label>
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full h-10 px-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Precio Máximo</label>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-10 px-3 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Propiedades Disponibles</h2>
          <p className="text-slate-600">{filteredProperties.length} propiedades encontradas</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map(property => (
            <div key={property.id} className="bg-white rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer shadow-md">
              <div className="relative">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-56 object-cover"
                  onClick={() => setSelectedProperty(property)}
                />
                <button
                  onClick={() => toggleFavorite(property.id)}
                  className="absolute top-3 right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
                >
                  <Heart 
                    className={`w-5 h-5 ${favorites.includes(property.id) ? 'fill-red-500 text-red-500' : 'text-slate-400'}`}
                  />
                </button>
                {property.featured && (
                  <span className="absolute top-3 left-3 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Destacada</span>
                )}
                <span className={`absolute bottom-3 left-3 ${property.type === 'Venta' ? 'bg-green-600' : 'bg-blue-600'} text-white px-3 py-1 rounded-full text-sm font-semibold`}>
                  {property.type}
                </span>
              </div>
              
              <div className="p-5" onClick={() => setSelectedProperty(property)}>
                <h3 className="font-bold text-lg text-slate-800 mb-2">{property.title}</h3>
                <div className="flex items-center text-slate-600 text-sm mb-3">
                  <MapPin className="w-4 h-4 mr-1" />
                  {property.location}
                </div>
                
                <div className="flex items-center justify-between mb-4 text-sm text-slate-600">
                  <div className="flex items-center">
                    <Bed className="w-4 h-4 mr-1" />
                    {property.bedrooms}
                  </div>
                  <div className="flex items-center">
                    <Bath className="w-4 h-4 mr-1" />
                    {property.bathrooms}
                  </div>
                  <div className="flex items-center">
                    <Square className="w-4 h-4 mr-1" />
                    {property.area}m²
                  </div>
                </div>

                <div className="border-t pt-3">
                  <p className="text-2xl font-bold text-blue-600">
                    {formatPrice(property.price)}
                    {property.type === 'Renta' && <span className="text-sm text-slate-600">/mes</span>}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="bg-slate-900 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="mb-2">© 2025 Kantik Real Estate - Mérida, Yucatán</p>
          <p className="text-slate-400 text-sm">Tu socio de confianza en bienes raíces de lujo</p>
        </div>
      </footer>
    </div>
  );
}

function PropertyDetails({ property, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('¡Gracias! Un asesor de Kantik se pondrá en contacto contigo pronto.');
    onClose();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 bg-white shadow-md z-50 px-4 py-4">
        <button onClick={onClose} className="bg-slate-700 hover:bg-slate-800 text-white px-4 py-2 rounded-lg flex items-center">
          <X className="w-5 h-5 mr-2" />
          Volver
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <img 
              src={property.image} 
              alt={property.title}
              className="w-full h-96 object-cover rounded-lg shadow-lg mb-6"
            />

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-bold text-slate-800">{property.title}</h1>
                <span className={`${property.type === 'Venta' ? 'bg-green-600' : 'bg-blue-600'} text-white text-lg px-4 py-2 rounded-lg font-semibold`}>
                  {property.type}
                </span>
              </div>

              <div className="flex items-center text-slate-600 mb-6">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-lg">{property.location}</span>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-slate-50 rounded-lg">
                <div className="text-center">
                  <Bed className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-2xl font-bold text-slate-800">{property.bedrooms}</p>
                  <p className="text-sm text-slate-600">Recámaras</p>
                </div>
                <div className="text-center">
                  <Bath className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-2xl font-bold text-slate-800">{property.bathrooms}</p>
                  <p className="text-sm text-slate-600">Baños</p>
                </div>
                <div className="text-center">
                  <Square className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                  <p className="text-2xl font-bold text-slate-800">{property.area}</p>
                  <p className="text-sm text-slate-600">m² construidos</p>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800 mb-3">Descripción</h2>
                <p className="text-slate-600 leading-relaxed">{property.description}</p>
              </div>

              <div className="border-t pt-6">
                <p className="text-4xl font-bold text-blue-600">
                  {formatPrice(property.price)}
                  {property.type === 'Renta' && <span className="text-lg text-slate-600">/mes</span>}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Solicita Información</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Teléfono</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Mensaje</label>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-3 py-2 border-2 border-slate-200 rounded-lg focus:border-blue-500 focus:outline-none"
                    placeholder="Cuéntanos qué te interesa de esta propiedad..."
                  />
                </div>
                <button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-lg font-semibold">
                  Enviar Solicitud
                </button>
              </form>

              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-slate-600 mb-3 font-semibold">¿Prefieres contactarnos directamente?</p>
                <div className="space-y-2">
                  <a href="tel:+529999999999" className="flex items-center text-slate-700 hover:text-blue-600">
                    <Phone className="w-4 h-4 mr-2" />
                    <span className="text-sm">+52 999 999 9999</span>
                  </a>
                  <a href="mailto:simone@kantikrealestate.com" className="flex items-center text-slate-700 hover:text-blue-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="text-sm">simone@kantikrealestate.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
