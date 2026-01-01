
import React, { useState } from 'react';
import { BookOpen, Search, LogOut, User, LayoutGrid, List, Filter } from 'lucide-react';
import { Book, User as UserType } from '../types';
import { MOCK_BOOKS } from '../constants';
import BookCard from './BookCard';
import PlayerModal from './PlayerModal';

interface DashboardProps {
  user: UserType;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [filter, setFilter] = useState("All");

  const filteredBooks = MOCK_BOOKS.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         book.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "All" || book.subject === filter;
    return matchesSearch && matchesFilter;
  });

  const subjects = ["All", ...Array.from(new Set(MOCK_BOOKS.map(b => b.subject)))];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <div className="bg-blue-700 p-2 rounded-lg shadow-inner">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <div className="ml-4">
                <span className="block text-xl font-black text-slate-900 leading-none">Texas AIM</span>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter">Mission Outreach Pilot</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              <div className="hidden sm:flex items-center bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-3"></div>
                <div className="flex flex-col">
                   <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Authenticated</span>
                   <span className="text-xs font-bold text-slate-700">{user.email}</span>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="group p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all duration-300 shadow-sm shadow-red-100"
                title="Secure Logout"
              >
                <LogOut className="h-5 w-5 group-hover:scale-110" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Instructional Materials</h1>
            <p className="text-slate-500 font-medium mt-2 max-w-xl">
              Evaluation portal for accessible digital content. Verified DAISY 3, EPUB 3, and BRF materials compliant with Section 508 and WCAG 2.1 AA.
            </p>
          </div>
          <div className="flex items-center space-x-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
             <button className="p-2 bg-slate-100 text-slate-700 rounded-lg"><LayoutGrid className="w-5 h-5" /></button>
             <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg"><List className="w-5 h-5" /></button>
          </div>
        </header>

        {/* Filter & Search Toolbar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-10 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search catalog by title, subject, or ISBN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-600 focus:bg-white outline-none transition-all font-medium text-slate-700"
            />
          </div>
          <div className="flex items-center space-x-2 w-full md:w-auto shrink-0 overflow-x-auto pb-2 md:pb-0">
             <Filter className="h-4 w-4 text-slate-400 mr-2 hidden md:block" />
             {subjects.map(subj => (
               <button
                key={subj}
                onClick={() => setFilter(subj)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${filter === subj ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-50 text-slate-500 border border-slate-200 hover:border-blue-400'}`}
               >
                 {subj}
               </button>
             ))}
          </div>
        </div>

        {/* Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} onSelect={setActiveBook} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
             <div className="bg-slate-50 p-6 rounded-full mb-4">
                <Search className="w-10 h-10 text-slate-300" />
             </div>
             <p className="text-slate-500 font-bold">No materials matching your criteria</p>
             <button 
              onClick={() => {setSearchTerm(""); setFilter("All");}}
              className="mt-4 text-blue-600 font-bold text-sm hover:underline"
             >
                Clear all filters
             </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-auto bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-4">
               <BookOpen className="h-6 w-6 text-blue-700 mr-2" />
               <span className="font-bold text-slate-900">Texas Education Agency</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              © 2026 TEA AIM Outreach Pilot. This application is an experimental prototype utilizing AI for accessibility enhancement in public education.
            </p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
             <a href="#" className="hover:text-blue-600 transition-colors">Accessibility Policy</a>
             <a href="#" className="hover:text-blue-600 transition-colors">Privacy Statement</a>
             <a href="#" className="hover:text-blue-600 transition-colors">Data Standards</a>
          </div>
        </div>
      </footer>

      {/* Player Modal */}
      {activeBook && <PlayerModal book={activeBook} onClose={() => setActiveBook(null)} />}
    </div>
  );
};

export default Dashboard;
