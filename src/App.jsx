import './Tailwind.css';
import Card from "./Card";

function App() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <Card
        title="React + Tailwind"
        description="Build modern UI components using Tailwind CSS and React props."
        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
        buttonText="Learn More"
      />
    </div>
  );
}

export default App;
