import React from 'react';
import { Train, Utensils, Bed, Camera, Users, Coffee, Sparkles } from 'lucide-react';
import type { ItineraryItem } from '../data/itinerary';

interface DayCardProps {
  item: ItineraryItem;
}

const getIcon = (type: ItineraryItem['type']) => {
  switch (type) {
    case 'transport': return Train;
    case 'food': return Utensils;
    case 'rest': return Bed;
    case 'explore': return Camera;
    case 'bonding': return Users;
    case 'chill': return Coffee;
    default: return Sparkles;
  }
};

const DayCard: React.FC<DayCardProps> = ({ item }) => {
  return (
    <div className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-white/50 border border-transparent hover:border-brown/10 ${item.highlight ? 'bg-sky/20 border-sky/30' : ''}`}>
      <div className="flex flex-col items-center shrink-0 w-20">
        <span className="text-xs font-bold text-brown bg-brown/10 px-2 py-1 rounded">
          {item.time.split(' – ')[0]}
        </span>
        <div className="w-[2px] h-full bg-brown/20 my-2"></div>
      </div>
      
      <div className="flex-1 pb-4">
        <div className="flex items-center gap-2 mb-1">
          {React.createElement(getIcon(item.type), { className: "w-5 h-5 text-brown" })}
          <h4 className={`font-semibold ${item.highlight ? 'text-ocean' : 'text-dark-brown'}`}>
            {item.activity}
          </h4>
          {item.highlight && (
            <span className="text-[10px] uppercase font-bold tracking-widest bg-ocean text-white px-2 py-0.5 rounded-full animate-pulse">
              Momen Terbaik
            </span>
          )}
        </div>
        <p className="text-sm text-dark-brown/60">
          {item.time}
        </p>
      </div>
    </div>
  );
};

export default DayCard;
