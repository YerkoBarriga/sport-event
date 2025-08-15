import React from 'react';
import AppRouter from './routes/AppRouter.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import Footer from './components/Footer.jsx/Footer.jsx';




function App() {
  

  return (
    <div className='app-layout'>
      <Navbar />
      <main className="main-content">
        <AppRouter  />
      </main>
      <Footer/>
    </div>
  );
}

export default App;
