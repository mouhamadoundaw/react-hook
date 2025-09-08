import './App.css';
import MovieList from './Components/MovieList';
import MovieDescription from './Components/MovieDescription';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <h1 className='Title'>Movie App</h1>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDescription />} />
      </Routes>
    </Router>
  );
}

export default App;