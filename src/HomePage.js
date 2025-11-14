import React, { useState, useEffect, useCallback } from 'react';
import { Search, Home, Tv, Film, TrendingUp, Plus, X, List, Play, Zap, Info, ChevronRight } from 'lucide-react';

// --- MOCK DATA ---
const MOCK_ROWS = [
  { 
    title: "New this week", 
    movies: [
      { id: 1, title: "The Mother", genre: "Action, Thriller", image: "https://placehold.co/250x350/a31f31/ffffff?text=THE+MOTHER" },
      { id: 2, title: "Blockbuster", genre: "Comedy, Drama", image: "https://placehold.co/250x350/474747/ffffff?text=BLOCKBUSTER" },
      { id: 3, title: "RDX", genre: "Action, Crime", image: "https://placehold.co/250x350/8a2be2/ffffff?text=RDX" },
      { id: 4, title: "The Perfection", genre: "Mystery, Suspense", image: "https://placehold.co/250x350/ff4500/ffffff?text=PERFECTION" },
      { id: 5, title: "Extraction", genre: "Action, Thriller", image: "https://placehold.co/250x350/4682b4/ffffff?text=EXTRACTION" },
      { id: 6, title: "Jagame Thandhiram", genre: "Gangster, Comedy", image: "https://placehold.co/250x350/5f9ea0/ffffff?text=JAGAME" },
      { id: 7, title: "Homicide", genre: "Crime, Drama", image: "https://placehold.co/250x350/20b2aa/ffffff?text=HOMICIDE" },
      { id: 8, title: "Annabelle", genre: "Horror, Thriller", image: "https://placehold.co/250x350/800000/ffffff?text=ANNABELLE" },
    ]
  },
  { 
    title: "Trending Now", 
    movies: [
      { id: 9, title: "Stranger Things", genre: "Sci-Fi, Horror", image: "https://placehold.co/250x350/2f4f4f/ffffff?text=STRANGER+THINGS" },
      { id: 10, title: "The Crown", genre: "Drama, History", image: "https://placehold.co/250x350/696969/ffffff?text=THE+CROWN" },
      { id: 11, title: "Squid Game", genre: "Thriller, Survival", image: "https://placehold.co/250x350/8b0000/ffffff?text=SQUID+GAME" },
      { id: 12, title: "Money Heist: P5", genre: "Crime, Drama", image: "https://placehold.co/250x350/a9a9a9/ffffff?text=MONEY+HEIST+P5" },
      { id: 13, title: "Wednesday", genre: "Fantasy, Comedy", image: "https://placehold.co/250x350/008080/ffffff?text=WEDNESDAY" },
      { id: 14, title: "Narcos", genre: "Crime, Biography", image: "https://placehold.co/250x350/483d8b/ffffff?text=NARCOS" },
      { id: 15, title: "Lupin", genre: "Mystery, Action", image: "https://placehold.co/250x350/708090/ffffff?text=LUPIN" },
      { id: 16, title: "The Witcher", genre: "Fantasy, Action", image: "https://placehold.co/250x350/556b2f/ffffff?text=THE+WITCHER" },
    ]
  }
];

// --- COMPONENTS ---

/**
 * Renders a single movie poster card within a row.
 * Uses placeholder image paths.
 */
const Card = ({ movie, rowId }) => {
  return (
    <div 
      className="group flex-shrink-0 w-[150px] md:w-[250px] h-[225px] md:h-[350px] mr-2 md:mr-4 cursor-pointer relative overflow-hidden rounded-lg shadow-lg 
                 transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-2xl"
      style={{ 
        backgroundImage: `url(${movie.image})`, 
        backgroundSize: 'cover', 
        backgroundPosition: 'center',
        backgroundColor: '#222'
      }}
    >
      {/* Overlay for hover/details */}
      <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-opacity flex items-end p-3">
        <div className="text-xs font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity">
          <p>{movie.title}</p>
          <p className="text-red-400 mt-1">{movie.genre}</p>
        </div>
      </div>
    </div>
  );
};

/**
 * Renders a horizontal scrolling row of movie cards.
 */
const MovieRow = ({ title, movies, rowId }) => {
  const containerRef = React.useRef(null);

  const scroll = (direction) => {
    if (containerRef.current) {
      const scrollAmount = direction === 'left' ? -containerRef.current.clientWidth * 0.8 : containerRef.current.clientWidth * 0.8;
      containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="mb-8 relative group">
      <h2 className="text-xl md:text-2xl font-bold mb-4 ml-4 md:ml-[70px] px-4 md:px-0 text-white hover:text-red-500 transition duration-150 cursor-pointer">
        {title} <ChevronRight className="inline h-6 w-6 transform group-hover:translate-x-1 transition duration-150" />
      </h2>
      
      <div ref={containerRef} className="flex overflow-x-scroll scrollbar-hide ml-4 md:ml-[70px] px-4 md:px-0 pb-4">
        {movies.map((movie) => (
          <Card key={movie.id} movie={movie} rowId={rowId} />
        ))}
      </div>

      {/* Custom scroll buttons for better UX on desktop */}
      <button 
        onClick={() => scroll('left')} 
        className="absolute left-[70px] top-1/2 transform -translate-y-1/2 p-3 bg-black bg-opacity-50 text-white rounded-r-lg opacity-0 group-hover:opacity-100 transition duration-200 z-20 hidden md:block"
        aria-label="Scroll Left"
      >
        &lt;
      </button>
      <button 
        onClick={() => scroll('right')} 
        className="absolute right-0 top-1/2 transform -translate-y-1/2 p-3 bg-black bg-opacity-50 text-white rounded-l-lg opacity-0 group-hover:opacity-100 transition duration-200 z-20 hidden md:block"
        aria-label="Scroll Right"
      >
        &gt;
      </button>
      
      {/* Hide default scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </div>
  );
};

/**
 * Renders the main Hero Section (e.g., Money Heist).
 */
const HeroSection = () => {
  return (
    <div className="relative h-[60vh] lg:h-[80vh] bg-gray-800 flex items-end">
      {/* Background Image/Video Placeholder */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url(https://placehold.co/1920x1080/6b1717/ffffff?text=MONEY+HEIST+HERO+IMAGE)`,
          opacity: 0.7 
        }} 
      />
      
      {/* Gradient Overlay to ensure text visibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

      {/* Content Block */}
      <div className="relative z-10 p-8 pt-20 max-w-lg ml-4 md:ml-[70px]">
        <p className="text-red-600 font-bold text-sm">N SERIES</p>
        <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-2 tracking-tighter">MONEY HEIST</h1>
        <p className="text-2xl font-light text-white mb-4">PART 4</p>
        
        <div className="flex items-center text-lg font-semibold mb-6">
          <div className="flex items-center bg-yellow-600 text-white px-2 py-1 rounded-sm mr-4">
            <Info className="h-4 w-4 mr-1"/> IMDb 8.8/10
          </div>
          <p className="text-white">2B+ Streams</p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button className="flex items-center bg-white text-black font-bold py-3 px-6 rounded-lg transition duration-200 hover:bg-gray-300 shadow-xl">
            <Play className="h-6 w-6 mr-2 fill-current" /> Play
          </button>
          <button className="flex items-center bg-gray-600 bg-opacity-70 text-white font-bold py-3 px-6 rounded-lg transition duration-200 hover:bg-gray-500 shadow-xl">
            <List className="h-6 w-6 mr-2" /> Watch Trailer
          </button>
        </div>
      </div>
    </div>
  );
};

/**
 * Renders the fixed sidebar navigation.
 */
const Sidebar = () => {
  // Mock navigation items for the sidebar
  const navItems = [
    { icon: Home, label: 'Home', active: true },
    { icon: Search, label: 'Search', active: false },
    { icon: Tv, label: 'TV Shows', active: false },
    { icon: Film, label: 'Movies', active: false },
    { icon: TrendingUp, label: 'Trending', active: false },
    { icon: Plus, label: 'My List', active: false },
    { icon: Zap, label: 'New & Popular', active: false },
  ];

  return (
    <div className="fixed left-0 top-0 h-full w-[70px] bg-black bg-opacity-70 flex flex-col items-center pt-6 space-y-8 z-50">
      
      {/* Netflix Logo Placeholder (N) */}
      <div className="text-4xl font-black text-red-600 mb-6 tracking-tight">N</div>

      {navItems.map((item, index) => (
        <div 
          key={index} 
          className={`group flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer transition duration-150 ${item.active ? 'text-red-600' : 'text-gray-400 hover:text-white'}`}
        >
          <item.icon className="h-6 w-6" />
          <span className="text-xs mt-1 hidden group-hover:block absolute left-[75px] bg-white text-black p-1 px-2 rounded-md whitespace-nowrap shadow-xl">
            {item.label}
          </span>
        </div>
      ))}
      
      {/* User profile icon placeholder at the bottom */}
      <div className="absolute bottom-6 flex flex-col items-center space-y-4">
        <div className="h-8 w-8 bg-blue-500 rounded-full cursor-pointer hover:ring-2 ring-white"></div>
        <List className="h-6 w-6 text-gray-400 cursor-pointer hover:text-white" />
        <X className="h-6 w-6 text-gray-400 cursor-pointer hover:text-white" />
      </div>
    </div>
  );
};


/**
 * Main application component.
 */
const HomePage = () => {
  return (
    <div className="bg-black min-h-screen text-white relative">
      <Sidebar />
      
      {/* Content Area starts after the sidebar width */}
      <main className="pl-0 md:pl-[70px] overflow-x-hidden"> 
        <HeroSection />
        
        <div className="mt-[-80px] relative z-20"> 
          {/* Loop through mock rows */}
          {MOCK_ROWS.map((row, index) => (
            <MovieRow 
              key={index} 
              rowId={index}
              title={row.title} 
              movies={row.movies} 
            />
          ))}
          
          {/* Add some padding at the bottom */}
          <div className="h-20"></div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;