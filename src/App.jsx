import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import Books from './pages/Books';
import Navbar from './components/Navbar';
import Houses from './pages/Houses';
import Characters from './pages/Characters';
import { QueryClientProvider, QueryClient  } from '@tanstack/react-query'
import './App.css';
import Spells from './pages/Spells';
function App() {

  const queryClient = new QueryClient();
  return (


    <Provider store={store}>
      <QueryClientProvider client={queryClient}>  
      <BrowserRouter>
        <div className="app">
          <Navbar  />
          <Routes>
            <Route path="/" element={<Books/>} />
            <Route path="/spells" element={<Spells />} />
            <Route path="/houses" element={<Houses />} />
            <Route path="/characters" element={<Characters />} />
    
          </Routes>
        </div>
      </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;