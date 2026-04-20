/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { Insights } from './pages/Insights';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

export default function App() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <Router>
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)]">
        <Routes>
          <Route path="/" element={<Home isDark={isDark} setIsDark={setIsDark} />} />
          <Route path="/dashboard" element={<Dashboard isDark={isDark} setIsDark={setIsDark} />} />
          <Route path="/insights" element={<Insights isDark={isDark} setIsDark={setIsDark} />} />
          <Route path="/about" element={<About isDark={isDark} setIsDark={setIsDark} />} />
          <Route path="/contact" element={<Contact isDark={isDark} setIsDark={setIsDark} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}
