import React, { useState } from 'react';
import { Heart, Calendar, Settings, LogOut, Bell, User } from 'lucide-react';

// Данные событий (позже будут из Firebase)
const initialEvents = [
  {
    id: 1,
    title: "Imagine Dragons Live",
    type: "Concert",
    description: "Грандиозный концерт на открытой площадке с потрясающей атмосферой",
    price: "от 7000 ₸",
    date: "15 ноября",
    lat: 43.2389,
    lon: 76.8897,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Art & Culture Expo",
    type: "Exhibition",
    description: "Современное искусство Казахстана и международные художники",
    price: "вход свободный",
    date: "20-25 ноября",
    lat: 43.2421,
    lon: 76.9035,
    image: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Almaty Marathon",
    type: "Sports",
    description: "Международный марафон по улицам Алматы",
    price: "регистрация 5000 ₸",
    date: "10 декабря",
    lat: 43.2567,
    lon: 76.9286,
    image: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    title: "Food Festival",
    type: "Food",
    description: "Лучшие рестораны города в одном месте",
    price: "от 3000 ₸",
    date: "18-19 ноября",
    lat: 43.2320,
    lon: 76.8950,
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop"
  },
  {
    id: 5,
    title: "Tech Conference 2024",
    type: "Conference",
    description: "Технологии будущего и инновации в IT",
    price: "от 15000 ₸",
    date: "5 декабря",
    lat: 43.2450,
    lon: 76.8800,
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop"
  },
  {
    id: 6,
    title: "Jazz Evening",
    type: "Concert",
    description: "Вечер джазовой музыки под звездами",
    price: "от 4000 ₸",
    date: "22 ноября",
    lat: 43.2280,
    lon: 76.9100,
    image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?w=400&h=300&fit=crop"
  }
];

export default function GoRouteFavorites() {
  const [activeTab, setActiveTab] = useState('favorites');
  const [favoriteIds, setFavoriteIds] = useState([1, 2]); // ID избранных событий

  const toggleFavorite = (eventId) => {
    if (favoriteIds.includes(eventId)) {
      setFavoriteIds(favoriteIds.filter(id => id !== eventId));
    } else {
      setFavoriteIds([...favoriteIds, eventId]);
    }
  };

  const favoriteEvents = initialEvents.filter(event => favoriteIds.includes(event.id));
  const allEvents = initialEvents;

  const EventCard = ({ event }) => {
    const isFavorite = favoriteIds.includes(event.id);
    
    return (
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
          <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-orange-400 text-xs font-semibold">{event.type}</span>
          </div>
        </div>
        <div className="p-5">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-white font-bold text-lg leading-tight flex-1">{event.title}</h3>
            <button 
              onClick={() => toggleFavorite(event.id)}
              className="ml-2 transition-transform hover:scale-110"
            >
              <Heart 
                className={`w-6 h-6 ${isFavorite ? 'fill-orange-500 text-orange-500' : 'text-slate-400 hover:text-orange-500'}`}
              />
            </button>
          </div>
          <p className="text-slate-400 text-sm mb-2 line-clamp-2">{event.description}</p>
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-300 text-sm font-semibold">{event.date}</span>
            <span className="text-orange-400 text-sm font-bold">{event.price}</span>
          </div>
          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition-colors duration-200">
            View Details
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-80 bg-slate-950 min-h-screen p-8 flex flex-col">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-orange-500 tracking-wide">GoRoute</h1>
          </div>

          <div className="flex flex-col items-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-slate-700 to-slate-600 rounded-lg mb-4 flex items-center justify-center shadow-lg">
              <User className="w-16 h-16 text-slate-300" />
            </div>
            <h2 className="text-xl font-bold mb-2">John Doe</h2>
            <p className="text-slate-400 text-sm">Member since May 2025</p>
          </div>

          <nav className="flex-1">
            <button 
              onClick={() => setActiveTab('favorites')}
              className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg mb-2 font-semibold transition-all ${
                activeTab === 'favorites' 
                  ? 'bg-orange-500 text-white shadow-lg' 
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Heart className="w-5 h-5" />
              My Favorites
            </button>
            <button 
              onClick={() => setActiveTab('events')}
              className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg mb-2 font-semibold transition-all ${
                activeTab === 'events' 
                  ? 'bg-orange-500 text-white shadow-lg' 
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Calendar className="w-5 h-5" />
              My Events
            </button>
            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg mb-2 font-semibold transition-all ${
                activeTab === 'settings' 
                  ? 'bg-orange-500 text-white shadow-lg' 
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Settings className="w-5 h-5" />
              Settings
            </button>
          </nav>

          <button className="w-full flex items-center justify-center gap-3 px-6 py-4 rounded-lg text-slate-300 hover:bg-slate-800 font-semibold transition-all">
            <LogOut className="w-5 h-5" />
            Log out
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">
              {activeTab === 'favorites' ? 'Saved Events' : activeTab === 'events' ? 'My Events' : 'Settings'}
            </h2>
            <div className="flex gap-4">
              <button className="p-3 rounded-full hover:bg-slate-800 transition-colors">
                <Heart className="w-6 h-6 text-slate-300" />
              </button>
              <button className="p-3 rounded-full hover:bg-slate-800 transition-colors">
                <Bell className="w-6 h-6 text-slate-300" />
              </button>
              <button className="p-3 rounded-full bg-orange-500 hover:bg-orange-600 transition-colors">
                <User className="w-6 h-6 text-white" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {activeTab === 'favorites' ? (
              favoriteEvents.length > 0 ? (
                favoriteEvents.map(event => (
                  <EventCard key={event.id} event={event} />
                ))
              ) : (
                <div className="col-span-2 text-center py-16">
                  <Heart className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">Нет избранных событий</p>
                  <p className="text-slate-500 text-sm mt-2">Добавьте события в избранное, чтобы увидеть их здесь</p>
                </div>
              )
            ) : activeTab === 'events' ? (
              allEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))
            ) : (
              <div className="col-span-2 text-center py-16">
                <Settings className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400 text-lg">Настройки</p>
                <p className="text-slate-500 text-sm mt-2">Раздел в разработке</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}