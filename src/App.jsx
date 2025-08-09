import React from 'react';
import CounterManager from './components/CounterManager';
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-8 text-center drop-shadow-lg">
        Інтеграція Tailwind CSS y React проект: <br/>
        <span className="text-fuchsia-500">"Лічильник з запитом по API"</span>
      </h1>
      <CounterManager />
    </div>
  )
}

export default App;