import './Tailwind.css';
import Card from "./Card";
import Navbar from './Navbar';
import Footer from './Footer';
import React from 'react';
import Props from './Props';


function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex justify-center items-center py-8">
        <Card
          title="React + Tailwind"
          description="Build modern UI components using Tailwind CSS and React props."
          image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          buttonText="Learn More"
        />
      </div>
      <Footer />
    </div>
  );
}
 

export default App;
