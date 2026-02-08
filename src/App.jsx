import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Package, 
  ClipboardList, 
  Wrench, 
  FileText, 
  Plus, 
  Search, 
  CheckCircle, 
  XCircle, 
  Clock,
  Download,
  Printer,
  ChevronRight,
  LogOut,
  LayoutDashboard
} from 'lucide-react';

// --- Mock Initial Data ---
const INITIAL_STAFF = [
  { id: 'S001', name: 'Budi Santoso', position: 'Koordinator IT', status: 'Hadir' },
  { id: 'S002', name: 'Siti Aminah', position: 'Teknisi Lab', status: 'Izin' },
];

const INITIAL_INVENTORY = [
  { id: 'INV001', name: 'Laptop ASUS ExpertBook', category: 'Laptop', stock: 10, condition: 'Baik' },
  { id: 'INV002', name: 'Projector Epson EB-X400', category: 'Multimedia', stock: 5, condition: 'Baik' },
];

const INITIAL_LOANS = [
  { id: 'L001', itemName: 'Laptop ASUS ExpertBook', borrower: 'Bpk. Ahmad', date: '2023-10-25', status: 'Dipinjam' },
];

const INITIAL_REPAIRS = [
  { id: 'R001', device: 'PC Lab 1 - PC05', issue: 'Mati Total', receiver: 'Budi Santoso', status: 'Proses', result: '' },
];

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [loans, setLoans] = useState(INITIAL_LOANS);
  const [repairs, setRepairs] = useState(INITIAL_REPAIRS);
  const [searchQuery, setSearchQuery] = useState('');

  // --- Functions ---
  const addStaff = (name, position) => {
    const newStaff = { id: `S00${staff.length + 1}`, name, position, status: 'Belum Absen' };
    setStaff([...staff, newStaff]);
  };

  const updateStaffStatus = (id, status) => {
    setStaff(staff.map(s => s.id === id ? { ...s, status } : s));
  };

  const exportToCSV = (data, filename) => {
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => Object.values(obj).join(',')).join('\n');
    const csvContent = "data:text/csv;charset=utf-8," + headers + "\n" + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = () => {
    window.print();
  };

  // --- Components ---
  const SidebarItem = ({ icon: Icon, label, id }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        activeTab === id ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const StatCard = ({ title, value, color }) => (
    <div className={`p-6 rounded-xl bg-white border border-gray-100 shadow-sm`}>
      <p className="text-sm text-gray-500 mb-1">{title}</p>
      <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Hidden on print */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col print:hidden">
        <div className="p-6">
          <h1 className="text-xl font-bold flex items-center space-x-2 text-blue-400">
            <LayoutDashboard />
            <span>IT SMK SYSTEM</span>
          </h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" id="dashboard" />
          <SidebarItem icon={Users} label="Absensi Staf" id="absensi" />
          <SidebarItem icon={Package} label="Inventaris" id="inventaris" />
          <SidebarItem icon={ClipboardList} label="Peminjaman" id="peminjaman" />
          <SidebarItem icon={Wrench} label="Perbaikan/Repair" id="repair" />
          <SidebarItem icon={FileText} label="Laporan" id="laporan" />
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button className="flex items-center space-x-3 text-red-400 hover:text-red-300 w-full px-4 py-2">
            <LogOut size={18} />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-8 print:hidden">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 capitalize">{activeTab.replace('-', ' ')}</h2>
            <p className="text-gray-500">Sistem Manajemen Divisi IT SMK</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Cari data..." 
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </header>

        {/* Dashboard View */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <StatCard title="Total Staf" value={staff.length} color="text-blue-600" />
              <StatCard title="Item Inventaris" value={inventory.length} color="text-green-600" />
              <StatCard title="Sedang Dipinjam" value={loans.filter(l => l.status === 'Dipinjam').length} color="text-orange-600" />
              <StatCard title="Perbaikan Aktif" value={repairs.filter(r => r.status === 'Proses').length} color="text-red-600" />
            </div>
            
            <div className="bg-white p-6 rounded-xl border shadow-sm">
              <h3 className="text-lg font-semibold mb-4">Aktivitas Terakhir</h3>
              <div className="space-y-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-full">
                        <Clock size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Peminjaman Baru: Laptop ASUS</p>
                        <p className="text-xs text-gray-500">Oleh Bpk. Ahmad • 2 jam yang lalu</p>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-gray-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Staff / Absensi View */}
        {activeTab === 'absensi' && (
          <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold">Daftar Kehadiran Staf IT</h3>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2">
                <Plus size={16} /> <span>Tambah Staf</span>
              </button>
            </div>
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">ID</th>
                  <th className="px-6 py-4">Nama Staf</th>
                  <th className="px-6 py-4">Posisi</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {staff.map(s => (
                  <tr key={s.id}>
                    <td className="px-6 py-4 font-mono text-gray-500">{s.id}</td>
                    <td className="px-6 py-4 font-medium">{s.name}</td>
                    <td className="px-6 py-4">{s.position}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        s.status === 'Hadir' ? 'bg-green-100 text-green-700' : 
                        s.status === 'Izin' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {s.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 flex space-x-2">
                      <button onClick={() => updateStaffStatus(s.id, 'Hadir')} className="p-1 hover:text-green-600"><CheckCircle size={18}/></button>
                      <button onClick={() => updateStaffStatus(s.id, 'Izin')} className="p-1 hover:text-orange-600"><Clock size={18}/></button>
                      <button onClick={() => updateStaffStatus(s.id, 'Absen')} className="p-1 hover:text-red-600"><XCircle size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Inventaris View */}
        {activeTab === 'inventaris' && (
          <div className="bg-white rounded-xl border shadow-sm">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold">Manajemen Aset & Barang</h3>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2">
                <Plus size={16} /> <span>Barang Baru</span>
              </button>
            </div>
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">ID Barang</th>
                  <th className="px-6 py-4">Nama Barang</th>
                  <th className="px-6 py-4">Kategori</th>
                  <th className="px-6 py-4">Stok</th>
                  <th className="px-6 py-4">Kondisi</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {inventory.map(item => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 font-mono text-gray-500">{item.id}</td>
                    <td className="px-6 py-4 font-medium">{item.name}</td>
                    <td className="px-6 py-4">{item.category}</td>
                    <td className="px-6 py-4">{item.stock}</td>
                    <td className="px-6 py-4">
                       <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                        {item.condition}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Peminjaman / Pengembalian View */}
        {activeTab === 'peminjaman' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl border shadow-sm">
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="font-semibold">Log Peminjaman Barang</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2">
                  <Plus size={16} /> <span>Input Pinjaman</span>
                </button>
              </div>
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-600 text-sm">
                  <tr>
                    <th className="px-6 py-4">Item</th>
                    <th className="px-6 py-4">Peminjam</th>
                    <th className="px-6 py-4">Tgl Pinjam</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y text-sm">
                  {loans.map(loan => (
                    <tr key={loan.id}>
                      <td className="px-6 py-4 font-medium">{loan.itemName}</td>
                      <td className="px-6 py-4">{loan.borrower}</td>
                      <td className="px-6 py-4">{loan.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          loan.status === 'Dipinjam' ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {loan.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {loan.status === 'Dipinjam' && (
                          <button 
                            className="text-blue-600 hover:underline text-xs font-semibold"
                            onClick={() => setLoans(loans.map(l => l.id === loan.id ? {...l, status: 'Kembali'} : l))}
                          >
                            Kembalikan Barang
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Repair / Perbaikan View */}
        {activeTab === 'repair' && (
          <div className="bg-white rounded-xl border shadow-sm">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="font-semibold">Penerimaan & Perbaikan Perangkat</h3>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2">
                <Plus size={16} /> <span>Input Repair</span>
              </button>
            </div>
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-600 text-sm">
                <tr>
                  <th className="px-6 py-4">Perangkat</th>
                  <th className="px-6 py-4">Kerusakan</th>
                  <th className="px-6 py-4">Penerima (Staf)</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Hasil Perbaikan</th>
                </tr>
              </thead>
              <tbody className="divide-y text-sm">
                {repairs.map(r => (
                  <tr key={r.id}>
                    <td className="px-6 py-4 font-medium">{r.device}</td>
                    <td className="px-6 py-4 text-red-600">{r.issue}</td>
                    <td className="px-6 py-4">{r.receiver}</td>
                    <td className="px-6 py-4">
                      <select 
                        className="bg-gray-50 border rounded px-2 py-1 outline-none"
                        value={r.status}
                        onChange={(e) => setRepairs(repairs.map(rep => rep.id === r.id ? {...rep, status: e.target.value} : rep))}
                      >
                        <option value="Proses">Proses</option>
                        <option value="Selesai">Selesai</option>
                        <option value="Gagal">Gagal</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <input 
                        type="text" 
                        placeholder="Input hasil..."
                        className="w-full border-b focus:border-blue-500 outline-none"
                        value={r.result}
                        onChange={(e) => setRepairs(repairs.map(rep => rep.id === r.id ? {...rep, result: e.target.value} : rep))}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Laporan View */}
        {activeTab === 'laporan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border shadow-sm">
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                  <FileText size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Laporan Inventaris & Peminjaman</h4>
                  <p className="text-sm text-gray-500">Ekspor data lengkap inventaris ke format CSV.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => exportToCSV(inventory, 'laporan-inventaris')}
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2"
                >
                  <Download size={16} /> <span>Export ke Excel/Word (CSV)</span>
                </button>
                <button 
                   onClick={handlePrint}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2"
                >
                  <Printer size={16} /> <span>Cetak Laporan (PDF)</span>
                </button>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border shadow-sm">
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                  <Wrench size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Rekap Data Perbaikan</h4>
                  <p className="text-sm text-gray-500">Data hasil repair dan status perangkat keras.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button 
                   onClick={() => exportToCSV(repairs, 'laporan-perbaikan')}
                  className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2"
                >
                  <Download size={16} /> <span>Export Data Repair</span>
                </button>
                <button 
                  onClick={handlePrint}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm flex items-center space-x-2"
                >
                  <Printer size={16} /> <span>Cetak Rekap (PDF)</span>
                </button>
              </div>
            </div>

            {/* Print Section (Hidden by default, visible only on print) */}
            <div className="hidden print:block fixed inset-0 bg-white z-50 p-10">
                <div className="text-center mb-10 border-b pb-5">
                    <h1 className="text-2xl font-bold uppercase">Laporan Operasional IT SMK</h1>
                    <p className="text-gray-600">Dicetak pada: {new Date().toLocaleDateString('id-ID')}</p>
                </div>
                <div className="space-y-10">
                    <section>
                        <h2 className="text-lg font-bold mb-3">Status Inventaris Terkini</h2>
                        <table className="w-full border-collapse border">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border p-2">Item</th>
                                    <th className="border p-2">Stok</th>
                                    <th className="border p-2">Kondisi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {inventory.map(i => (
                                    <tr key={i.id}>
                                        <td className="border p-2">{i.name}</td>
                                        <td className="border p-2 text-center">{i.stock}</td>
                                        <td className="border p-2">{i.condition}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </section>
                </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;