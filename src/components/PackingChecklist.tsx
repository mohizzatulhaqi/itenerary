import React, { useState, useEffect } from 'react';
import { Check, Plus, Trash2, PartyPopper } from 'lucide-react';

interface PackingItem {
  id: number;
  text: string;
  checked: boolean;
}

const PackingChecklist: React.FC = () => {
  const [items, setItems] = useState<PackingItem[]>([
    { id: 1, text: 'Pakaian ganti (3-4 set)', checked: false },
    { id: 2, text: 'Sunscreen & kacamata hitam', checked: false },
    { id: 3, text: 'Kamera / HP dengan storage lega', checked: false },
    { id: 4, text: 'Powerbank', checked: false },
    { id: 5, text: 'Botol minum pribadi', checked: false },
    { id: 6, text: 'Uang cash', checked: false },
    { id: 7, text: 'Obat-obatan pribadi', checked: false },
    { id: 8, text: 'Tisu / wet tissue', checked: false },
    { id: 9, text: 'Sandal / sepatu nyaman', checked: false },
    { id: 10, text: 'Tas ransel / tote bag', checked: false },
  ]);
  const [newItem, setNewItem] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const toggleItem = (id: number) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const addItem = () => {
    if (newItem.trim()) {
      const newId = Math.max(...items.map(i => i.id)) + 1;
      setItems([...items, { id: newId, text: newItem.trim(), checked: false }]);
      setNewItem('');
    }
  };

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const checkedCount = items.filter(item => item.checked).length;
  const progress = (checkedCount / items.length) * 100;

  useEffect(() => {
    if (progress === 100 && items.length > 0 && !isComplete) {
      setIsComplete(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    } else if (progress < 100) {
      setIsComplete(false);
    }
  }, [progress, items.length, isComplete]);

  return (
    <section id="packing" className="section-container bg-cream">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl text-dark-brown mb-4">Daftar Packing</h2>
        <p className="text-dark-brown/70 italic">Jangan sampai lupa bawa barang penting!</p>
      </div>

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="text-center animate-bounce">
            <PartyPopper className="w-20 h-20 text-brown mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-brown mb-2">Siap Berangkat! 🎉</h3>
            <p className="text-dark-brown/70">Semua barang packing sudah siap!</p>
          </div>
        </div>
      )}

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-brown">Progress Packing</span>
            <span className="text-sm font-bold text-brown">{checkedCount}/{items.length}</span>
          </div>
          <div className="w-full bg-white rounded-full h-3 overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ease-out ${progress === 100 ? 'bg-green-500' : 'bg-brown'}`}
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addItem()}
            placeholder="Tambah item baru..."
            className="flex-1 px-4 py-3 rounded-xl border border-brown/20 focus:border-brown focus:outline-none transition-colors"
          />
          <button
            onClick={addItem}
            className="px-4 py-3 bg-brown text-white rounded-xl hover:bg-dark-brown transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                item.checked 
                  ? 'bg-green-50 border border-green-200' 
                  : 'bg-white border border-brown/10 hover:border-brown/30'
              }`}
            >
              <button
                onClick={() => toggleItem(item.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  item.checked 
                    ? 'bg-green-500 border-green-500 text-white' 
                    : 'border-brown/30 hover:border-brown'
                }`}
              >
                {item.checked && <Check className="w-4 h-4" />}
              </button>
              <span
                className={`flex-1 ${
                  item.checked ? 'line-through text-dark-brown/50' : 'text-dark-brown'
                }`}
              >
                {item.text}
              </span>
              <button
                onClick={() => deleteItem(item.id)}
                className="p-2 text-dark-brown/40 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-12 text-dark-brown/50">
            <p>Belum ada item. Tambahkan item packing kamu!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PackingChecklist;
