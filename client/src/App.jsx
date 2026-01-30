import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import FileUpload from "./components/FileUpload";
import ChatInterface from "./components/ChatInterface";
import FilesList from "./components/FileList";
import { FaGem, FaCogs, FaLightbulb } from "react-icons/fa";

import { checkServerHealth } from "./lib/api";

import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("chat");
  const [serverStatus, setServerStatus] = useState("checking...");

  useEffect(() => {
    // Test koneksi saat app load
    checkServerHealth().then((result) => {
      if (result.connected) {
        setServerStatus("✅ Connected to server");
      } else {
        setServerStatus("❌ Server not connected: " + result.error);
      }
    });
  }, []);

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-blue-50">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="min-h-[calc(100vh-64px)]">
        <div className="p-4 bg-blue-100 text-blue-800">
          Server Status: {serverStatus}
        </div>
        {/* Hero Section */}
        {activeTab === "chat" && (
          <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-8">
            <div className="container mx-auto px-4 text-center">
              <h1 className="text-4xl font-bold mb-4">
                Google Gemini AI Assistant
              </h1>
              <p className="text-xl opacity-90">
                Tanyakan apa saja - dari analisis dokumen hingga kreativitas AI
              </p>
            </div>
          </div>
        )}

        {/* Main Content */}
        {activeTab === "upload" && <FileUpload />}
        {activeTab === "chat" && <ChatInterface />}
        {activeTab === "files" && <FilesList />}

        {/* Features Section */}
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            ✨ Kemampuan Gemini AI
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FaGem className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Analisis File Cerdas
              </h3>
              <p className="text-gray-600">
                Upload gambar, PDF, dokumen teks, audio, dan video. AI akan
                menganalisis dan memberikan insight yang bermakna.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FaCogs className="text-purple-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Chat Kontekstual
              </h3>
              <p className="text-gray-600">
                Percakapan yang mengingat konteks sebelumnya. Diskusi panjang
                dengan pemahaman berkelanjutan.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <FaLightbulb className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Kreativitas Tanpa Batas
              </h3>
              <p className="text-gray-600">
                Menulis, menerjemahkan, membuat kode, brainstorming ide, dan
                banyak lagi - semua dalam satu platform.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-2xl font-bold flex items-center">
                <FaGem className="mr-2" />
                Gemini AI Assistant
              </h3>
              <p className="text-gray-400 mt-2">Powered by Google Gemini AI</p>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>© {new Date().getFullYear()} AI Assistant Platform</p>
              <p className="text-sm mt-1">
                Untuk keperluan edukasi dan demonstrasi
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
