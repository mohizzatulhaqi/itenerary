export interface ItineraryItem {
  time: string;
  activity: string;
  highlight?: boolean;
  type: 'transport' | 'food' | 'rest' | 'explore' | 'bonding' | 'chill';
}

export interface DayData {
  day: number;
  title: string;
  items: ItineraryItem[];
}

export const itineraryData: DayData[] = [
  {
    day: 1,
    title: "Perjalanan & Santai",
    items: [
      { time: "08.00 – 08.20", activity: "Kumpul di stasiun", type: "transport" },
      { time: "08.21 – 12.35", activity: "Kereta Berangkat", type: "transport", highlight: true },
      { time: "12.35 – 13.15", activity: "Tiba & ke rumah", type: "transport" },
      { time: "13.15 – 14.30", activity: "Makan siang", type: "food" },
      { time: "14.30 – 16.30", activity: "Istirahat", type: "rest" },
      { time: "16.30 – 18.00", activity: "Jalan santai", type: "explore" },
      { time: "18.00 – 19.30", activity: "Makan malam", type: "food" },
      { time: "19.30 – 22.00", activity: "Sesi Malam", type: "bonding", highlight: true }
    ]
  },
  {
    day: 2,
    title: "Hari Pantai",
    items: [
      { time: "05.30 – 06.00", activity: "Bangun", type: "chill" },
      { time: "06.00 – 07.00", activity: "Sarapan", type: "food" },
      { time: "07.00 – 08.30", activity: "Perjalanan ke Pantai Sine", type: "transport" },
      { time: "08.30 – 11.30", activity: "Main pantai", type: "explore", highlight: true },
      { time: "11.30 – 12.30", activity: "Makan", type: "food" },
      { time: "12.30 – 14.00", activity: "Istirahat", type: "rest" },
      { time: "14.00 – 15.30", activity: "Ke cafe Sine View", type: "explore" },
      { time: "15.30 – 17.30", activity: "Nongkrong + sunset", type: "chill", highlight: true },
      { time: "17.30 – 19.00", activity: "Pulang", type: "transport" }
    ]
  },
  {
    day: 3,
    title: "Jelajah Kediri",
    items: [
      { time: "08.00 – 10.00", activity: "Santai", type: "chill" },
      { time: "10.00 – 12.00", activity: "Waktu bebas", type: "explore" },
      { time: "12.00 – 13.00", activity: "Makan siang", type: "food" },
      { time: "13.00 – 15.30", activity: "Istirahat", type: "rest" },
      { time: "15.30 – 16.30", activity: "Ke SLG", type: "explore" },
      { time: "16.30 – 18.30", activity: "Foto sore", type: "explore", highlight: true },
      { time: "18.30 – 20.30", activity: "Kuliner malam", type: "food", highlight: true },
      { time: "20.30 – 22.00", activity: "Pulang", type: "transport" }
    ]
  },
  {
    day: 4,
    title: "Pulang",
    items: [
      { time: "08.00 – 09.00", activity: "Santai", type: "chill" },
      { time: "09.00 – 10.00", activity: "Sarapan", type: "food" },
      { time: "10.00 – 12.00", activity: "Packing", type: "chill" },
      { time: "12.00 – 13.00", activity: "Makan", type: "food" },
      { time: "13.00 – 16.00", activity: "Waktu Bebas", type: "bonding", highlight: true },
      { time: "17.30 – 18.30", activity: "Ke stasiun", type: "transport" },
      { time: "19.20 – 23.06", activity: "Kereta pulang", type: "transport", highlight: true }
    ]
  }
];
