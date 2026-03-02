import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TestPage from './pages/TestPage';
import StudentTestResultPage from './pages/StudentTestResultPage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<TestPage />} />
        <Route path="/result" element={<StudentTestResultPage />} />
      </Routes>
    </Router>
  );
}

export default App;
