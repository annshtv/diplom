import { Heart, Calendar } from "lucide-react";

export default function EventCard({
  event,
  selected,
  onSelect,
  onDetailsClick = () => {},
}) {
  return (
    <div
      onClick={() => onSelect(event)}
      className={`bg-gray-800/40 backdrop-blur-sm rounded-2xl overflow-hidden hover:scale-[1.02] transition-all cursor-pointer border ${
        selected?.id === event.id
          ? "border-orange-500 shadow-lg shadow-orange-500/20"
          : "border-gray-700/50 hover:border-gray-600"
      }`}
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-full p-2 hover:bg-black/80 transition">
          <Heart className="w-4 h-4" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold mb-2">{event.title}</h3>

        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {event.description}
        </p>

        <div className="flex items-center gap-1 text-sm text-gray-400 mb-3">
          <Calendar className="w-4 h-4" />
          <span>{event.date}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-orange-400 font-semibold">{event.price}</span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDetailsClick?.(event);
            }}
            className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-orange-500/30 transition"
          >
            Подробнее
          </button>
        </div>
      </div>
    </div>
  );
}
