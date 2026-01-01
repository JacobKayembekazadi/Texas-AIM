
import React from 'react';
import { Volume2, BookOpen, CheckCircle, Play, Info } from 'lucide-react';
import { Book } from '../types';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, onSelect }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col group">
      <div className="relative h-48 overflow-hidden rounded-t-xl bg-slate-100">
        <img 
          src={book.coverImage} 
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-600 text-white shadow-sm">
            {book.subject}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
          <div className="text-white">
            <p className="text-xs font-medium opacity-80">{book.author}</p>
            <h3 className="text-lg font-bold leading-tight line-clamp-2">{book.title}</h3>
          </div>
        </div>
      </div>
      
      <div className="p-5 flex-1 space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            {book.format.includes("DAISY") ? (
              <Volume2 className="h-4 w-4 text-slate-400" />
            ) : (
              <BookOpen className="h-4 w-4 text-slate-400" />
            )}
            <span className="text-xs font-semibold text-slate-600 uppercase">{book.format}</span>
          </div>
          <div className="flex items-center text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full">
            <CheckCircle className="h-3 w-3 mr-1" />
            SEC 508
          </div>
        </div>
        
        <p className="text-xs text-slate-500 line-clamp-2 italic">
          {book.description}
        </p>

        <div className="pt-2 border-t border-slate-100 flex gap-2">
           <button 
            onClick={() => onSelect(book)}
            className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded-lg transition-all flex items-center justify-center text-sm shadow-sm"
          >
            <Play className="w-4 h-4 mr-2" />
            Launch
          </button>
           <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors">
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
