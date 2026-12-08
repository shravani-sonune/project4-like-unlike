import Card from './Card';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Like and Unlike Cards</h1>

      <div className="card-container">
        <Card title="Computer Engineering" />
        <Card title="Web Development" />
        <Card title="Java Programming" />
      </div>
    </div>
  );
}

export default App;
