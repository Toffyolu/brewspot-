export default function CafeCard({ cafe }) {
  return (
    <div className="border rounded-lg p-4 mb-4 shadow-sm">
      <h2 className="text-xl font-semibold mb-2">{cafe.name}</h2>
      <p className="mb-1">Rating: ⭐ {cafe.rating}</p>
      <p className="mb-1">Noise Level: {cafe.noise}</p>
      <p className="mb-1">WiFi: {cafe.wifi ? "Yes" : "No"}</p>
      <p className="mb-3">Seating: {cafe.seating ? "Yes" : "No"}</p>

      <button className="border px-3 py-1 rounded">
        View Details
      </button>
    </div>
  );
}