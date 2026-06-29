import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 1. Global Navbar View Layer */}
      <Navbar />
      
      {/* 2. Primary Layout Workspace Content */}
      <main className="flex-grow">
        <Dashboard />
      </main>
    </div>
  );
}

export default App;