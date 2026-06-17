import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Intro from './pages/Intro';
import SelectIngredients from './pages/SelectIngredients';
import Brewing from './pages/Brewing';
import Result from './pages/Result';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Intro />} />
        <Route path="/brew" element={<SelectIngredients />} />
        <Route path="/brewing" element={<Brewing />} />
        <Route path="/result" element={<Result />} />
      </Routes>
    </BrowserRouter>
  );
}
