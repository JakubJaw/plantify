"use client";

export const dynamic = "force-dynamic";

import { useState, useEffect, useCallback } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  X,
  Drop,
  Plant,
  Flower,
  Checks,
} from "@phosphor-icons/react";
import GoBackButton from "@/components/GoBackButton";
import BottomNav from "@/components/BottomNav";

type CareEvent = {
  id: string;
  plant_name: string;
  event_type: "water" | "fertilize" | "replant" | "other";
  scheduled_date: string;
  completed: boolean;
};

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const EVENT_TYPES = [
  { value: "water", label: "Water", icon: Drop, color: "text-blue-500" },
  { value: "fertilize", label: "Fertilize", icon: Flower, color: "text-yellow-500" },
  { value: "replant", label: "Replant", icon: Plant, color: "text-green-600" },
  { value: "other", label: "Other", icon: Checks, color: "text-gray-500" },
] as const;

function getFirstDayOffset(year: number, month: number) {
  const day = new Date(year, month, 1).getDay();
  return (day + 6) % 7; // Mon = 0
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function toDateStr(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export default function CalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [events, setEvents] = useState<CareEvent[]>([]);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [plantName, setPlantName] = useState("");
  const [eventType, setEventType] = useState<CareEvent["event_type"]>("water");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/user/events?month=${monthKey}`);
    if (res.ok) setEvents(await res.json());
    setLoading(false);
  }, [monthKey]);

  useEffect(() => { fetchEvents(); }, [fetchEvents]);

  function prevMonth() {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  }

  function openModal(day: number) {
    setSelectedDay(day);
    setPlantName("");
    setEventType("water");
    setShowModal(true);
  }

  async function saveEvent() {
    if (!selectedDay || !plantName.trim()) return;
    setSaving(true);
    await fetch("/api/user/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        plant_name: plantName,
        event_type: eventType,
        scheduled_date: toDateStr(year, month, selectedDay),
      }),
    });
    await fetchEvents();
    setSaving(false);
    setShowModal(false);
  }

  async function toggleComplete(event: CareEvent) {
    await fetch(`/api/user/events/${event.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !event.completed }),
    });
    setEvents(prev =>
      prev.map(e => e.id === event.id ? { ...e, completed: !e.completed } : e)
    );
  }

  async function deleteEvent(id: string) {
    await fetch(`/api/user/events/${id}`, { method: "DELETE" });
    setEvents(prev => prev.filter(e => e.id !== id));
  }

  const offset = getFirstDayOffset(year, month);
  const daysCount = getDaysInMonth(year, month);

  const eventsByDay: Record<number, CareEvent[]> = {};
  events.forEach(ev => {
    const d = parseInt(ev.scheduled_date.split("-")[2]);
    if (!eventsByDay[d]) eventsByDay[d] = [];
    eventsByDay[d].push(ev);
  });

  const selectedDateStr = selectedDay ? toDateStr(year, month, selectedDay) : null;
  const selectedEvents = events.filter(e => e.scheduled_date === selectedDateStr);

  const upcomingEvents = events
    .filter(e => !e.completed && e.scheduled_date >= today.toISOString().split("T")[0])
    .slice(0, 6);

  return (
    <div className="min-h-screen bg-[#e8f0e8] px-4 pt-8 pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <GoBackButton />
      </div>

      {/* Calendar card */}
      <div className="bg-white rounded-3xl p-5 mb-5 shadow-sm">
        {/* Month nav */}
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={prevMonth}
            className="w-9 h-9 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <ArrowLeft size={18} weight="bold" />
          </button>
          <h2 className="text-xl font-black text-gray-900">
            {MONTHS[month]} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="w-9 h-9 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white active:scale-95 transition-transform"
          >
            <ArrowRight size={18} weight="bold" />
          </button>
        </div>

        {/* Day names */}
        <div className="grid grid-cols-7 mb-1">
          {DAYS.map(d => (
            <div key={d} className="text-center text-xs text-gray-400 font-medium py-1">
              {d[0]}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {Array.from({ length: offset }).map((_, i) => <div key={`b${i}`} />)}

          {Array.from({ length: daysCount }, (_, i) => i + 1).map(day => {
            const dateStr = toDateStr(year, month, day);
            const isToday = dateStr === today.toISOString().split("T")[0];
            const isSelected = day === selectedDay;
            const dayEvents = eventsByDay[day] || [];
            const hasEvent = dayEvents.length > 0;
            const allDone = hasEvent && dayEvents.every(e => e.completed);

            return (
              <button
                key={day}
                onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                className={`flex flex-col items-center py-0.5 relative group`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold relative transition-colors
                  ${isSelected
                    ? "bg-[#3a8a3a] text-white"
                    : isToday
                    ? "bg-[#3a8a3a]/20 text-[#3a8a3a] font-black"
                    : "bg-[#f0f5f0] text-gray-800 hover:bg-[#dde9dd]"}
                `}>
                  {day}
                  {hasEvent && (
                    <span className={`absolute top-0.5 right-0.5 w-2 h-2 rounded-full ${allDone ? "bg-[#3a8a3a]" : "bg-red-400"}`} />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected day panel */}
      {selectedDay && (
        <div className="bg-white rounded-3xl p-4 mb-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-900">
              {MONTHS[month]} {selectedDay}
            </h3>
            <button
              onClick={() => openModal(selectedDay)}
              className="w-8 h-8 rounded-full bg-[#3a8a3a] flex items-center justify-center text-white"
            >
              <Plus size={16} weight="bold" />
            </button>
          </div>

          {selectedEvents.length === 0 ? (
            <p className="text-sm text-gray-400 py-2">No events. Tap + to add one.</p>
          ) : (
            <ul className="space-y-2">
              {selectedEvents.map(ev => {
                const type = EVENT_TYPES.find(t => t.value === ev.event_type);
                const Icon = type?.icon ?? Checks;
                return (
                  <li key={ev.id} className="flex items-center gap-3 group">
                    <button onClick={() => toggleComplete(ev)}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${ev.completed ? "bg-[#3a8a3a]" : "bg-[#f0f5f0]"}`}>
                        <Icon size={16} weight="fill" className={ev.completed ? "text-white" : type?.color} />
                      </div>
                    </button>
                    <span className={`flex-1 text-sm ${ev.completed ? "line-through text-gray-400" : "text-gray-800"}`}>
                      {type?.label} · {ev.plant_name}
                    </span>
                    <button onClick={() => deleteEvent(ev.id)} className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <X size={14} className="text-gray-400" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}

      {/* Upcoming events */}
      <h2 className="font-bold text-gray-900 text-lg mb-3">Upcoming events</h2>
      {loading ? (
        <div className="text-sm text-gray-400">Loading...</div>
      ) : upcomingEvents.length === 0 ? (
        <div className="bg-white rounded-2xl p-4 text-sm text-gray-400 text-center">
          No upcoming events. Tap a day to add one.
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 snap-x">
          {/* Group by date */}
          {Object.entries(
            upcomingEvents.reduce<Record<string, CareEvent[]>>((acc, ev) => {
              if (!acc[ev.scheduled_date]) acc[ev.scheduled_date] = [];
              acc[ev.scheduled_date].push(ev);
              return acc;
            }, {})
          ).map(([date, evs]) => {
            const d = new Date(date + "T00:00:00");
            const label = d.toLocaleDateString("en-US", { month: "long", day: "numeric" });
            return (
              <div key={date} className="min-w-[160px] bg-white rounded-2xl p-4 shrink-0 snap-start shadow-sm">
                <p className="font-black text-gray-900 text-lg mb-2">{label}</p>
                <ul className="space-y-1.5">
                  {evs.map(ev => (
                    <li key={ev.id} className="flex items-center gap-1.5 text-xs text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-red-400 shrink-0" />
                      {ev.event_type === "water" ? "Water" : ev.event_type === "fertilize" ? "Fertilize" : ev.event_type === "replant" ? "Replant" : "Task"} {ev.plant_name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {/* Add event modal */}
      {showModal && selectedDay && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end" onClick={() => setShowModal(false)}>
          <div
            className="w-full bg-white rounded-t-3xl p-6 pb-10"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-gray-900 text-lg">
                Add event · {MONTHS[month]} {selectedDay}
              </h3>
              <button onClick={() => setShowModal(false)}>
                <X size={20} className="text-gray-400" />
              </button>
            </div>

            {/* Event type */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {EVENT_TYPES.map(({ value, label, icon: Icon, color }) => (
                <button
                  key={value}
                  onClick={() => setEventType(value)}
                  className={`flex flex-col items-center gap-1 p-2 rounded-2xl border-2 transition-colors ${eventType === value ? "border-[#3a8a3a] bg-[#e8f0e8]" : "border-gray-100 bg-gray-50"}`}
                >
                  <Icon size={20} weight="fill" className={color} />
                  <span className="text-xs font-medium text-gray-700">{label}</span>
                </button>
              ))}
            </div>

            {/* Plant name */}
            <label className="block text-sm font-medium text-gray-700 mb-1 ml-1">
              Plant name
            </label>
            <input
              type="text"
              placeholder="e.g. Monstera..."
              value={plantName}
              onChange={e => setPlantName(e.target.value)}
              className="w-full bg-gray-50 rounded-full px-5 py-3.5 text-sm outline-none text-gray-800 placeholder:text-gray-400 border border-gray-100 mb-4"
              autoFocus
            />

            <button
              onClick={saveEvent}
              disabled={saving || !plantName.trim()}
              className="w-full bg-[#3a8a3a] text-white rounded-full py-4 font-bold text-base disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save event"}
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </div>
  );
}
