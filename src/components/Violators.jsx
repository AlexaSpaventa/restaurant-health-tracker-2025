import data from "../data/severity_by_facility.json";

export default function Violators() {
  const top10 = [...data]
    .sort((a, b) => {
      if (b.severity_score !== a.severity_score) {
        return b.severity_score - a.severity_score;
      }
      return b.total_violations - a.total_violations;
    })
    .slice(0, 10);

  return (
    <div
      className="min-h-screen bg-rose-50 text-slate-900 px-4 py-10"
      style={{ fontFamily: "'Quicksand', sans-serif" }}
    >
      <h1 className="text-3xl font-extrabold mb-2 text-rose-700 flex items-center gap-2 justify-center">
        ✨ Top 10 Restaurants for Getting Food Poisoning ✨
      </h1>

      <p className="text-sm text-rose-500 mb-6 text-center">
        Based on 2025 inspection data.
      </p>

      <div className="space-y-4">
        {top10.map((row, index) => (
          <div
            key={row.facility_id ?? row.facility_name}
            className="flex items-start justify-between rounded-2xl border border-rose-300 bg-slate-100 px-5 py-4 shadow-sm"
          >
            <div>
              <div className="text-sm text-rose-400 font-semibold text-left">
                #{index + 1}
              </div>
              <div className="font-bold text-rose-800 text-lg">
                {row.facility_name}
              </div>
              <div className="mt-1 text-xs flex gap-3">
                <span className="text-emerald-600">
                  Low: {row.low_count}
                </span>
                <span className="text-amber-600">
                  Med: {row.medium_count}
                </span>
                <span className="text-red-600">
                  High: {row.high_count}
                </span>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xs uppercase tracking-wide text-rose-400">
                Severity Score
              </div>
              <div className="text-2xl font-extrabold text-red-500">
                {row.severity_score}
              </div>
              <div className="text-xs text-rose-500">
                {row.total_violations} Total Violations
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
