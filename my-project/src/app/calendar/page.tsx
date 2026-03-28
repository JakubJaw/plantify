import GoBackButton from "@/components/GoBackButton";
import BottomNav from "@/components/BottomNav";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/dist/ssr";

const daysInJune = 30;
const firstDayOfJune = 6; // Saturday (0=Sun, so Saturday=6 → shift for Mon-start grid)

const events: Record<number, string[]> = {
  11: ["Water Monstera", "Water Zamioculcas"],
  17: ["Replant Monkey Mask"],
  19: ["Water Ficus"],
  30: ["Water Monstera"],
  31: ["Water Ficus"],
};

// Today mock: 19
const today = 19;
const highlightedDays = [30, 31];

export default function CalendarPage() {
  // Build calendar grid (Mon-start)
  const blanks = (firstDayOfJune + 1) % 7; // offset for Mon-first-day
  const days = Array.from({ length: daysInJune }, (_, i) => i + 1);

  const upcomingEvents = [
    { date: "June 11", tasks: ["Water Monstera", "Water Zamioculcas"] },
    { date: "June 17", tasks: ["Replant Monkey Mask", "Water Ficus"] },
  ];

  return (
    <div className="min-h-screen bg-[#e8f0e8] px-4 pt-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <GoBackButton />
        <div className="w-12 h-6 rounded-full bg-gray-200 relative">
          <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 left-0.5 shadow" />
        </div>
      </div>

      {/* Calendar card */}
      <div className="bg-white rounded-3xl p-5 mb-6 shadow-sm">
        {/* Month nav */}
        <div className="flex items-center justify-between mb-5">
          <button className="w-9 h-9 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white">
            <ArrowLeft size={18} weight="bold" />
          </button>
          <h2 className="text-xl font-black text-gray-900">June</h2>
          <button className="w-9 h-9 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white">
            <ArrowRight size={18} weight="bold" />
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 mb-2">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <div key={i} className="text-center text-xs text-gray-400 font-medium py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {/* Empty cells */}
          {Array.from({ length: blanks }).map((_, i) => (
            <div key={`blank-${i}`} />
          ))}

          {days.map((day) => {
            const hasEvent = !!events[day];
            const isToday = day === today;
            const isHighlighted = highlightedDays.includes(day);

            return (
              <div key={day} className="flex flex-col items-center py-0.5 relative">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold relative
                    ${isToday || isHighlighted ? "bg-[#dde9dd] text-[#3a8a3a]" : "bg-[#f0f5f0] text-gray-800"}
                  `}
                >
                  {day}
                  {hasEvent && (
                    <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-500" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming events */}
      <h2 className="font-bold text-gray-900 text-lg mb-3">Upcoming events</h2>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {upcomingEvents.map(({ date, tasks }) => (
          <div
            key={date}
            className="min-w-[160px] bg-[#f0f5f0] rounded-2xl p-4 shrink-0"
          >
            <p className="font-black text-gray-900 text-xl mb-2">{date}</p>
            <ul className="space-y-1">
              {tasks.map((task) => (
                <li key={task} className="flex items-center gap-1.5 text-xs text-gray-700">
                  <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                  {task}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
