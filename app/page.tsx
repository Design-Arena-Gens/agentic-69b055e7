'use client';

import { useState, useEffect } from 'react';

interface WeightEntry {
  id: number;
  plateNumber: string;
  yukBilan: number;
  yuksiz: number;
  sofVazin: number;
  date: string;
  summa: number;
}

export default function Home() {
  const [entries, setEntries] = useState<WeightEntry[]>([]);
  const [plateNumber, setPlateNumber] = useState('');
  const [yukBilan, setYukBilan] = useState('');
  const [yuksiz, setYuksiz] = useState('');
  const [summa, setSumma] = useState('30000');
  const [searchTerm, setSearchTerm] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [checkNumber, setCheckNumber] = useState(1);
  const [showAlarm, setShowAlarm] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('camelWeightEntries');
    if (stored) {
      setEntries(JSON.parse(stored));
    }
    const storedCheck = localStorage.getItem('checkNumber');
    if (storedCheck) {
      setCheckNumber(parseInt(storedCheck));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('camelWeightEntries', JSON.stringify(entries));
  }, [entries]);

  useEffect(() => {
    localStorage.setItem('checkNumber', checkNumber.toString());
  }, [checkNumber]);

  const sofVazin = yukBilan && yuksiz ? parseFloat(yukBilan) - parseFloat(yuksiz) : 0;

  const handleAdd = () => {
    if (!plateNumber || !yukBilan || !yuksiz || !summa) {
      setShowAlarm(true);
      setTimeout(() => setShowAlarm(false), 2000);
      return;
    }

    const newEntry: WeightEntry = {
      id: editingId || Date.now(),
      plateNumber,
      yukBilan: parseFloat(yukBilan),
      yuksiz: parseFloat(yuksiz),
      sofVazin: parseFloat(yukBilan) - parseFloat(yuksiz),
      date: new Date().toLocaleDateString('en-GB'),
      summa: parseFloat(summa),
    };

    if (editingId) {
      setEntries(entries.map(e => e.id === editingId ? newEntry : e));
      setEditingId(null);
    } else {
      setEntries([newEntry, ...entries]);
      setCheckNumber(checkNumber + 1);
    }

    setPlateNumber('');
    setYukBilan('');
    setYuksiz('');
    setSumma('30000');
  };

  const handleEdit = (entry: WeightEntry) => {
    setPlateNumber(entry.plateNumber);
    setYukBilan(entry.yukBilan.toString());
    setYuksiz(entry.yuksiz.toString());
    setSumma(entry.summa.toString());
    setEditingId(entry.id);
  };

  const handleDelete = (id: number) => {
    setEntries(entries.filter(e => e.id !== id));
  };

  const handleReload = () => {
    window.location.reload();
  };

  const handlePrint = () => {
    window.print();
  };

  const filteredEntries = entries.filter(entry =>
    entry.plateNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const highlightText = (text: string) => {
    if (!searchTerm) return text;
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <span key={i} className="bg-red-500 text-white px-1 rounded">
          {part}
        </span>
      ) : (
        part
      )
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} relative overflow-hidden`}>
      {/* Background camel caravan image */}
      <div
        className="fixed inset-0 z-0 opacity-20"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1602424208486-6c1747f88e61?w=1600)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Alarm notification */}
        {showAlarm && (
          <div className="fixed top-4 right-4 bg-red-500 text-white px-6 py-4 rounded-lg shadow-lg pulse-red z-50">
            <p className="font-bold text-lg">⚠️ Iltimos, barcha maydonlarni to'ldiring!</p>
          </div>
        )}

        {/* Top Area - Logo with Camels */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6 mb-6`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-6xl">🐪🐪🐪</div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  Camel Caravan Weighing System
                </h1>
                <p className="text-sm text-gray-500 mt-1">Check #{checkNumber}</p>
              </div>
            </div>

            {/* Moon icon and controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={handleReload}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                🔄 Reload
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors print:hidden"
              >
                🖨️ Print
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="text-4xl cursor-pointer hover:scale-110 transition-transform"
              >
                {darkMode ? '🌙' : '☀️'}
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6 mb-6`}>
          <div className="flex items-center space-x-4">
            <input
              type="text"
              placeholder="🔍 Search by Plate Number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`flex-1 px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'
              }`}
            />
          </div>
        </div>

        {/* Data Entry Fields */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6 mb-6`}>
          <h2 className="text-2xl font-bold mb-4 text-amber-600">
            {editingId ? 'Edit Entry' : 'Add New Entry'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Plate Number</label>
              <input
                type="text"
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value)}
                placeholder="Enter plate number"
                className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'
                }`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Yuk bilan (Kg)</label>
              <input
                type="number"
                value={yukBilan}
                onChange={(e) => setYukBilan(e.target.value)}
                placeholder="Weight with load"
                className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'
                }`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Yuksiz (Kg)</label>
              <input
                type="number"
                value={yuksiz}
                onChange={(e) => setYuksiz(e.target.value)}
                placeholder="Weight without load"
                className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'
                }`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Sof Vazin (Kg) - Auto Calculated</label>
              <input
                type="number"
                value={sofVazin.toFixed(2)}
                readOnly
                className={`w-full px-4 py-2 border-2 rounded-lg bg-gray-200 ${
                  darkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-200 border-gray-300'
                }`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Date - Auto</label>
              <input
                type="text"
                value={new Date().toLocaleDateString('en-GB')}
                readOnly
                className={`w-full px-4 py-2 border-2 rounded-lg ${
                  darkMode ? 'bg-gray-600 border-gray-500' : 'bg-gray-200 border-gray-300'
                }`}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Summa</label>
              <select
                value={summa}
                onChange={(e) => setSumma(e.target.value)}
                className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300'
                }`}
              >
                <option value="30000">30,000</option>
                <option value="40000">40,000</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex space-x-4">
            <button
              onClick={handleAdd}
              className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-semibold"
            >
              {editingId ? '✏️ Update' : '➕ Add'}
            </button>
            {editingId && (
              <button
                onClick={() => {
                  setEditingId(null);
                  setPlateNumber('');
                  setYukBilan('');
                  setYuksiz('');
                  setSumma('30000');
                }}
                className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-semibold"
              >
                ❌ Cancel
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-amber-600 text-white">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Check #</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Plate Number</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Yuk bilan (Kg)</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Yuksiz (Kg)</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Sof Vazin (Kg)</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Sana (Date)</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Price</th>
                  <th className="px-6 py-3 text-left text-sm font-bold uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className={`divide-y ${darkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                {filteredEntries.map((entry, index) => (
                  <tr
                    key={entry.id}
                    className={`${
                      darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'
                    } transition-colors`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {checkNumber - index - 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      {highlightText(entry.plateNumber)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {entry.yukBilan.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {entry.yuksiz.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-green-600">
                      {entry.sofVazin.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {entry.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold">
                      {entry.summa.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                      <button
                        onClick={() => handleEdit(entry)}
                        className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredEntries.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No entries found. Add your first entry above!
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx global>{`
        @media print {
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
