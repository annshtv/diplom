import { useEffect, useState, useRef } from "react";
import Map, { Marker, Popup, Layer, Source } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Calendar, X, Locate, Navigation } from "lucide-react";

export default function EventsMap({
  viewState,
  setViewState,
  filteredEvents,
  selected,
  setSelected,
  categoryColors,
  categoryBgColors
}) {
  const [userLocation, setUserLocation] = useState(null);
  const [radiusKm, setRadiusKm] = useState(3);
  const [showRadiusFilter, setShowRadiusFilter] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [routeData, setRouteData] = useState(null);
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);
  const [showRadiusPanel, setShowRadiusPanel] = useState(false);

  useEffect(() => {
    console.log("🗺️ Map mounted with", filteredEvents.length, "events");
  }, [filteredEvents]);

  // Получить геолокацию пользователя
  const getUserLocation = () => {
    if (!navigator.geolocation) {
      alert("Геолокация не поддерживается вашим браузером");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        setViewState({
          ...viewState,
          latitude,
          longitude,
          zoom: 13
        });
        console.log("📍 User location:", latitude, longitude);
        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Не удалось получить ваше местоположение");
        setIsLocating(false);
      },
      { enableHighAccuracy: true }
    );
  };

  // Формула гаверсина для расчёта расстояния между координатами
  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // радиус Земли в км
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  // Фильтрация событий по радиусу
  const eventsInRadius = userLocation && showRadiusFilter
    ? filteredEvents.filter(event => {
        const distance = getDistance(
          userLocation.latitude,
          userLocation.longitude,
          event.lat,
          event.lon
        );
        console.log(`📏 Distance to ${event.title}: ${distance.toFixed(2)} km`);
        return distance <= radiusKm;
      })
    : filteredEvents;

  // GeoJSON для круга радиуса
  const radiusCircle = userLocation && showRadiusFilter ? {
    type: 'FeatureCollection',
    features: [{
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [userLocation.longitude, userLocation.latitude]
      },
      properties: {}
    }]
  } : null;

  // Получить маршрут до событияяя 
  const getRoute = async (event) => {
    if (!userLocation) {
      alert("Сначала определите ваше местоположение");
      return;
    }

    setIsLoadingRoute(true);
    try {
      const response = await fetch(
        `https://api.mapbox.com/directions/v5/mapbox/driving/${userLocation.longitude},${userLocation.latitude};${event.lon},${event.lat}?geometries=geojson&access_token=${import.meta.env.VITE_MAPBOX_TOKEN}`
      );
      
      const data = await response.json();
      
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        setRouteData({
          geometry: route.geometry,
          duration: route.duration,
          distance: route.distance,
          event: event
        });
        console.log("🛣️ Route found:", {
          distance: (route.distance / 1000).toFixed(2) + " km",
          duration: (route.duration / 60).toFixed(0) + " min"
        });
      } else {
        alert("Не удалось построить маршрут");
      }
    } catch (error) {
      console.error("Error fetching route:", error);
      alert("Ошибка при построении маршрута");
    } finally {
      setIsLoadingRoute(false);
    }
  };

  const clearRoute = () => {
    setRouteData(null);
  };

  const handleMarkerClick = (event) => {
    console.log("📍 Clicked:", event.title);
    setSelected(event);
    // Очищаем маршрут при выборе нового события))0)
    clearRoute();
    setViewState({
      ...viewState,
      latitude: event.lat,
      longitude: event.lon,
      zoom: 14
    });
  };

  return (
    <div className="w-2/5 relative">
    
      <button
        onClick={getUserLocation}
        disabled={isLocating}
        className={`absolute top-4 right-4 z-10 bg-white rounded-lg shadow-lg p-3 hover:bg-gray-50 transition-colors ${
          isLocating ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        title="Найти моё местоположение"
      >
        <Navigation 
          size={24} 
          className={`${userLocation ? 'text-blue-500' : 'text-gray-600'} ${isLocating ? 'animate-pulse' : ''}`}
        />
      </button>
      {userLocation && (
        <button
          onClick={() => setShowRadiusPanel(!showRadiusPanel)}
          className="absolute top-20 right-4 z-10 bg-white rounded-lg shadow-lg p-3 hover:bg-gray-50 transition-colors"
          title={showRadiusPanel ? "Скрыть фильтр" : "Показать фильтр"}
        >
          <Locate 
            size={24} 
            className={`${showRadiusFilter ? 'text-blue-500' : 'text-gray-600'}`}
          />
          {showRadiusFilter && (
            <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              {radiusKm}
            </span>
          )}
        </button>
      )}
      {userLocation && showRadiusPanel && (
        <div className="absolute top-36 right-4 z-10 bg-white rounded-lg shadow-lg p-4 max-w-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Locate size={20} className="text-blue-500" />
              <span className="font-semibold text-sm text-gray-900">Фильтр по радиусу</span>
            </div>
            <button
              onClick={() => setShowRadiusPanel(false)}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
            >
              <X size={16} />
            </button>
          </div>
          
          <label className="flex items-center gap-2 mb-3 cursor-pointer">
            <input
              type="checkbox"
              checked={showRadiusFilter}
              onChange={(e) => setShowRadiusFilter(e.target.checked)}
              className="w-4 h-4 accent-blue-500"
            />
            <span className="text-sm text-gray-900">Включить фильтр</span>
          </label>

          {showRadiusFilter && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900">
                Радиус: <span className="text-blue-500 font-bold">{radiusKm} км</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                step="0.5"
                value={radiusKm}
                onChange={(e) => setRadiusKm(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>1 км</span>
                <span>10 км</span>
              </div>
              <button
                onClick={() => setShowRadiusPanel(false)}
                className="w-full text-sm font-medium text-white mt-2 bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded transition-colors cursor-pointer"
              >
                Найдено: {eventsInRadius.length} событий
              </button>
            </div>
          )}
        </div>
      )}

      <Map
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        mapboxAccessToken={import.meta.env.VITE_MAPBOX_TOKEN}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/streets-v12"
      >
        {userLocation && (
          <Marker
            latitude={userLocation.latitude}
            longitude={userLocation.longitude}
            anchor="center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-blue-500 rounded-full w-4 h-4 animate-ping opacity-75"></div>
              <div className="relative bg-blue-500 rounded-full w-4 h-4 border-2 border-white shadow-lg"></div>
            </div>
          </Marker>
        )}
        {radiusCircle && (
          <Source id="radius" type="geojson" data={radiusCircle}>
            <Layer
              id="radius-circle"
              type="circle"
              paint={{
                'circle-radius': [
                  'interpolate',
                  ['exponential', 2],
                  ['zoom'],
                  0, 0,
                  10, radiusKm * 50,
                  15, radiusKm * 200,
                  20, radiusKm * 1000 / 0.075
                ],
                'circle-color': '#3b82f6',
                'circle-opacity': 0.15,
                'circle-stroke-width': 2,
                'circle-stroke-color': '#3b82f6',
                'circle-stroke-opacity': 0.8
              }}
            />
          </Source>
        )}
        {routeData && (
          <>
            <Source id="route" type="geojson" data={routeData.geometry}>
              <Layer
                id="route-line"
                type="line"
                paint={{
                  'line-color': '#3b82f6',
                  'line-width': 4,
                  'line-opacity': 0.8
                }}
              />
            </Source>
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 bg-white rounded-lg shadow-lg p-4 min-w-[300px]">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-gray-900">Маршрут до события</h4>
                <button
                  onClick={clearRoute}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="text-sm text-gray-600 mb-2">{routeData.event.title}</p>
              <div className="flex gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Расстояние:</span>
                  <span className="ml-2 font-semibold text-gray-900">
                    {(routeData.distance / 1000).toFixed(2)} км
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Время:</span>
                  <span className="ml-2 font-semibold text-gray-900">
                    {Math.round(routeData.duration / 60)} мин
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
        {eventsInRadius.map((event) => (
          <Marker
            key={event.id}
            latitude={event.lat}
            longitude={event.lon}
            anchor="bottom"
            onClick={(e) => {
              e.originalEvent.stopPropagation();
              handleMarkerClick(event);
            }}
          >
            <div className="cursor-pointer hover:scale-110 transition-transform drop-shadow-lg">
              <svg width="36" height="36" viewBox="0 0 24 24" fill={categoryBgColors[event.type] || '#ef4444'}>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
            </div>
          </Marker>
        ))}
        {selected && (
          <Popup
            latitude={selected.lat}
            longitude={selected.lon}
            onClose={() => setSelected(null)}
            closeButton={false}
            offset={25}
            maxWidth="400px"
          >
            <div className="bg-white rounded-lg p-4 w-[350px]">
              <button
                onClick={() => setSelected(null)}
                className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded transition-colors z-10"
              >
                <X size={16} />
              </button>

              <div className="mb-3">
                <span
                  className="px-2 py-1 rounded text-xs font-semibold text-white"
                  style={{ backgroundColor: categoryBgColors[selected.type] }}
                >
                  {selected.type}
                </span>
              </div>

              <h3 className="text-lg font-bold mb-2 text-gray-900 pr-6">{selected.title}</h3>
              <p className="text-gray-600 text-sm mb-3">{selected.description}</p>

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <Calendar size={16} />
                <span>{selected.date}</span>
              </div>

              <div className="mb-3">
                <span className="text-lg font-bold text-gray-900">{selected.price}</span>
              </div>

              <div className="flex gap-2 w-full">
                {userLocation && (
                  <button
                    onClick={() => getRoute(selected)}
                    disabled={isLoadingRoute}
                    className={`flex-1 px-3 py-2 rounded text-white text-sm font-semibold transition-opacity flex items-center justify-center gap-2 ${
                      isLoadingRoute ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90'
                    }`}
                    style={{ backgroundColor: '#3b82f6' }}
                  >
                    <Navigation size={16} />
                    {isLoadingRoute ? 'Загрузка...' : 'Маршрут'}
                  </button>
                )}
                <button
                  className="flex-1 px-4 py-2 rounded text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: categoryBgColors[selected.type] }}
                >
                  Купить
                </button>
              </div>
            </div>
          </Popup>
        )}
      </Map>
    </div>
  );
}