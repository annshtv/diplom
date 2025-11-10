export default function EventFilters({ categories, filter, setFilter }) {
  return (
    <div className="flex gap-3 flex-wrap mb-6">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => setFilter(cat.id)}
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
            filter === cat.id
              ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30"
              : "bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
