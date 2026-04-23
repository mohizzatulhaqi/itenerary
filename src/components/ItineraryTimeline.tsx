import React, { useState } from 'react';
import { itineraryData } from '../data/itinerary';
import DayCard from './DayCard';

const ItineraryTimeline: React.FC = () => {
  const [activeDay, setActiveDay] = useState(1);

  return (
    <section id="itinerary" className="section-container bg-cream">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl text-dark-brown mb-4">Itinerary</h2>
        <p className="text-dark-brown/70 italic">Rundown Kita</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {itineraryData.map((day) => (
          <button
            key={day.day}
            onClick={() => setActiveDay(day.day)}
            className={`px-6 py-3 rounded-full font-bold transition-all ${
              activeDay === day.day
                ? 'bg-brown text-white shadow-lg scale-110'
                : 'bg-white text-brown border border-brown/20 hover:bg-brown/5'
            }`}
          >
            Hari {day.day}
          </button>
        ))}
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="glass-card p-6 md:p-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center gap-4 mb-8 border-b border-brown/10 pb-6">
            <div className="w-16 h-16 rounded-2xl bg-brown text-white flex items-center justify-center text-2xl font-bold">
              0{activeDay}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-dark-brown">
                {itineraryData[activeDay - 1].title}
              </h3>
              <p className="text-brown font-medium">Jadwal Hari {activeDay}</p>
            </div>
          </div>

          <div className="space-y-2">
            {itineraryData[activeDay - 1].items.map((item, index) => (
              <DayCard key={index} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItineraryTimeline;
