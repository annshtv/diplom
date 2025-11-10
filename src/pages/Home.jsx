import { useState, useEffect } from "react";
import Header from "../components/layout/Header";
import EventSearch from "../components/events/EventSearch";
import EventFilters from "../components/events/EventFilters";
import EventCard from "../components/events/EventCard";
import EventsMap from "../components/map/EventsMap";
import {events} from "../data/events";
import '../styles/index.css'
import { categories, categoryColors, categoryBgColors } from "../data/categories";

// Компонент загрузки в стиле приложения
function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Логотип GoRoute */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">GoRoute</h1>
          <div className="h-1 w-32 bg-gradient-to-r from-orange-500 to-orange-600 mx-auto rounded-full"></div>
        </div>

        {/* Анимированная иконка маршрута */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* Пульсирующий круг */}
          <div className="absolute inset-0 bg-orange-500 rounded-full opacity-20 animate-ping"></div>
          
          {/* Основной круг */}
          <div className="absolute inset-4 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-white animate-bounce-slow" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
          </div>

          {/* Вращающееся кольцо */}
          <div className="absolute inset-0 border-4 border-orange-500/30 rounded-full border-t-orange-500 animate-spin"></div>
        </div>

        {/* Текст загрузки */}
        <h2 className="text-2xl font-bold text-white mb-2">
          Загружаем события
        </h2>
        
        {/* Анимированные точки */}
        <div className="flex justify-center items-center gap-1 mb-6">
          <span className="text-orange-500 text-2xl animate-bounce" style={{ animationDelay: '0s' }}>.</span>
          <span className="text-orange-500 text-2xl animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
          <span className="text-orange-500 text-2xl animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
        </div>

        {/* Прогресс бар */}
        <div className="w-64 h-1.5 bg-gray-700 rounded-full overflow-hidden mx-auto">
          <div className="h-full bg-gradient-to-r from-orange-500 to-orange-600 animate-loading-bar rounded-full"></div>
        </div>

        {/* Подзаголовок */}
        <p className="text-gray-400 mt-6 text-sm">
          Ищем лучшие мероприятия рядом с вами
        </p>
      </div>

      <style>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(400%); }
        }
        @keyframes bounce-slow {
          0%, 100% { 
            transform: translateY(0);
          }
          50% { 
            transform: translateY(-10px);
          }
        }
        .animate-loading-bar {
          animation: loading-bar 1.5s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewState, setViewState] = useState({
    latitude: 43.2389,
    longitude: 76.8897,
    zoom: 12,
  });

  // Имитация загрузки данных (замените на реальную загрузку из Firebase)
  useEffect(() => {
    const loadData = async () => {
      try {
        // Симуляция задержки загрузки (минимум 1.5 секунды для показа анимации)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Здесь будет ваш код загрузки из Firebase:
        // const eventsData = await fetchEventsFromFirebase();
        // setEvents(eventsData);
        
        setLoading(false);
      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const filteredEvents = events.filter((e) => {
    const matchesFilter = filter === "All" || e.type === filter;
    const matchesSearch =
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  console.log("🔍 Total events:", events.length);
  console.log("🔍 Filtered events:", filteredEvents.length);
  console.log("🔍 First event:", filteredEvents[0]);
  console.log("🔍 Mapbox token:", import.meta.env.VITE_MAPBOX_TOKEN ? "✅ Есть" : "❌ Нет");

  // Показываем загрузку
  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <Header />

      <div className="flex flex-1 overflow-hidden">
        <div className="w-3/5 p-8 overflow-y-auto">
          <h2 className="text-3xl font-bold mb-6">{filteredEvents.length} мест рядом</h2>
          <EventSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <EventFilters categories={categories} filter={filter} setFilter={setFilter} />

          <div className="grid grid-cols-2 gap-6">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                selected={selected}
                onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        <EventsMap
          viewState={viewState}
          setViewState={setViewState}
          filteredEvents={filteredEvents}
          selected={selected}
          setSelected={setSelected}
          categoryColors={categoryColors}
          categoryBgColors={categoryBgColors}
        />
      </div>
    </div>
  );
}