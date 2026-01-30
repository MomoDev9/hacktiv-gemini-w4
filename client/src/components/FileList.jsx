import React, { useState } from "react";
import {
  FaFileImage,
  FaFilePdf,
  FaFileAlt,
  FaMusic,
  FaInfoCircle,
} from "react-icons/fa";

const FileList = () => {
  const [files] = useState([
    {
      name: "Images",
      type: "image/*",
      icon: <FaFileImage className="text-blue-500 text-2xl" />,
      formats: "JPEG, PNG, GIF, WebP",
      endpoint: "/image",
    },
    {
      name: "PDF Documents",
      type: "application/pdf",
      icon: <FaFilePdf className="text-red-500 text-2xl" />,
      formats: "PDF files",
      endpoint: "/document",
    },
    {
      name: "Text Files",
      type: "text/*",
      icon: <FaFileAlt className="text-green-500 text-2xl" />,
      formats: "TXT, MD, DOC, DOCX",
      endpoint: "/document",
    },
    {
      name: "Audio Files",
      type: "audio/*",
      icon: <FaMusic className="text-purple-500 text-2xl" />,
      formats: "MP3, WAV, M4A",
      endpoint: "/generate-from-audio",
    },
  ]);

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            📁 Supported Files
          </h2>
          <p className="text-gray-600">
            Jenis file yang didukung oleh server Gemini AI
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {files.map((file, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start space-x-4">
                <div className="shrink-0">{file.icon}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">{file.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Format: {file.formats}
                  </p>
                  <div className="mt-2">
                    <span className="inline-block px-2 py-1 text-xs bg-indigo-100 text-indigo-800 rounded">
                      Endpoint: {file.endpoint}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-start">
            <FaInfoCircle className="text-blue-500 mt-1 mr-3 shrink-0" />
            <div>
              <h4 className="font-bold text-blue-800 mb-1">How to Use:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>1. Pilih file yang ingin dianalisis</li>
                <li>2. Sistem akan otomatis menentukan endpoint yang tepat</li>
                <li>3. Tambahkan prompt khusus jika diperlukan</li>
                <li>4. Dapatkan hasil analisis dari Gemini AI</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => (window.location.href = "/")}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Kembali ke Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default FileList;
