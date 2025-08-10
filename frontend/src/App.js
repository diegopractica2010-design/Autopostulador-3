import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner';
import { Command } from '@tauri-apps/api/shell';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import JobsPage from './pages/JobsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import CVManagementPage from './pages/CVManagementPage';
import SettingsPage from './pages/SettingsPage';
import './App.css';
import { applicationsAPI } from './services/api';

function App() {
  const [isSearching, setIsSearching] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const userId = "user-demo-123";

  useEffect(() => {
    const startBackend = async () => {
      try {
        const command = Command.sidecar('run-sidecar');
        const child = await command.spawn();
        console.log('Sidecar process started with PID:', child.pid);
        setTimeout(checkConnection, 2000);
      } catch (err) {
        console.error('Failed to start sidecar:', err);
        setIsConnected(false);
      }
    };
    startBackend();
  }, []);

  const checkConnection = async () => {
    try {
      await applicationsAPI.getApplications(userId);
      setIsConnected(true);
      console.log('Backend connection successful.');
    } catch (error) {
      console.error('Backend connection failed:', error);
      setIsConnected(false);
    }
  };

  const handleToggleSearch = async () => {
    // Lógica para iniciar/detener búsqueda
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Toaster richColors position="top-right" />
        <Layout isConnected={isConnected} isSearching={isSearching} onToggleSearch={handleToggleSearch}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/cvs" element={<CVManagementPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  );
}

export default App;

