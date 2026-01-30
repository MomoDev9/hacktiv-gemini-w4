import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import {
  FaUpload,
  FaFileImage,
  FaFilePdf,
  FaFileAlt,
  FaTimes,
  FaSpinner,
  FaPaperPlane,
  FaExclamationTriangle,
  FaMusic,
} from "react-icons/fa";
import { analyzeContent } from "../lib/api";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = useCallback((acceptedFiles) => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError("File terlalu besar. Maksimum 10MB");
        return;
      }
      setFile(selectedFile);
      setError("");
      setResult(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".gif"],
      "application/pdf": [".pdf"],
      "text/*": [".txt", ".md"],
      "application/msword": [".doc", ".docx"],
      "audio/*": [".mp3", ".wav", ".m4a"],
    },
    maxFiles: 1,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file && !prompt.trim()) {
      setError("Harap pilih file atau ketik prompt");
      return;
    }

    // Jika hanya prompt tanpa file, redirect ke chat
    if (!file && prompt.trim()) {
      setError("Untuk chat teks, gunakan halaman Chat AI");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setUploadProgress(0);

    // Simulasi progress
    const progressInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      console.log("Submitting file for analysis...");
      const analysisResult = await analyzeContent(file, prompt);
      console.log("Analysis result:", analysisResult);

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!analysisResult.success) {
        throw new Error(analysisResult.error || "Analysis failed");
      }

      if (!analysisResult.analysis) {
        console.warn("Empty analysis result:", analysisResult);
        throw new Error("No analysis result received from server");
      }

      setResult({
        success: true,
        analysis: analysisResult.analysis,
        file: analysisResult.file,
      });

      setFile(null);
      setPrompt("");
    } catch (err) {
      console.error("Submit error:", err);
      setError(err.message || "Terjadi kesalahan saat memproses");
    } finally {
      setTimeout(() => {
        setLoading(false);
        setUploadProgress(0);
      }, 500);
      clearInterval(progressInterval);
    }
  };

  const handleClear = () => {
    setFile(null);
    setPrompt("");
    setResult(null);
    setError("");
  };

  const getFileIcon = (fileType) => {
    if (fileType?.startsWith("image/"))
      return <FaFileImage className="text-blue-500 text-2xl" />;
    if (fileType === "application/pdf")
      return <FaFilePdf className="text-red-500 text-2xl" />;
    if (fileType?.startsWith("audio/"))
      return <FaMusic className="text-purple-500 text-2xl" />;
    if (fileType?.includes("text") || fileType?.includes("document"))
      return <FaFileAlt className="text-green-500 text-2xl" />;
    return <FaFileAlt className="text-gray-500 text-2xl" />;
  };

  const formatFileSize = (bytes) => {
    if (!bytes) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-6">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            📁 Upload & Analisis File
          </h2>
          <p className="text-gray-600">
            Upload file dan dapatkan analisis dari Google Gemini AI
          </p>
          <p className="text-sm text-gray-500 mt-1">
            Server response structure: <code>{"{ result: 'text' }"}</code>
          </p>
        </div>

        {/* Drag & Drop Area */}
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
            isDragActive
              ? "border-blue-500 bg-blue-50"
              : "border-gray-300 hover:border-blue-400 hover:bg-gray-50"
          } ${file ? "border-green-400 bg-green-50" : ""}`}
        >
          <input {...getInputProps()} />
          <FaUpload className="mx-auto text-3xl text-gray-400 mb-3" />
          {file ? (
            <div>
              <p className="text-green-600 font-semibold mb-2">
                File siap diupload!
              </p>
              <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
                <div className="flex items-center space-x-3">
                  {getFileIcon(file.type)}
                  <div>
                    <p className="font-medium text-gray-800 truncate max-w-xs">
                      {file.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(file.size)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTimes />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-gray-700 font-medium mb-1">
                {isDragActive
                  ? "Lepaskan file di sini"
                  : "Klik atau drag file ke sini"}
              </p>
              <p className="text-sm text-gray-500">
                Support: Gambar, PDF, Dokumen, Teks, Audio (Max 10MB)
              </p>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {loading && (
          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Memproses...</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-linear-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Prompt Input */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <span className="font-semibold">
              🎯 Instruksi untuk AI (opsional)
            </span>
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Contoh: 'Jelaskan isi gambar ini', 'Ringkas dokumen', 'Transkripsikan audio ini', atau biarkan kosong untuk analisis otomatis"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none shadow-sm"
            rows="3"
            disabled={loading}
          />
        </div>

        {error && (
          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 flex items-center">
              <FaExclamationTriangle className="mr-2" />
              {error}
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleSubmit}
            disabled={loading || !file}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : !file
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow hover:shadow-md"
            }`}
          >
            {loading ? (
              <span className="flex items-center">
                <FaSpinner className="animate-spin mr-2" />
                Memproses...
              </span>
            ) : (
              <span className="flex items-center">
                <FaPaperPlane className="mr-2" />
                Analisis dengan AI
              </span>
            )}
          </button>

          <button
            onClick={handleClear}
            className="py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
            disabled={loading}
          >
            Bersihkan
          </button>
        </div>

        {result && (
          <div className="mt-6 p-4 bg-linear-to-br from-gray-50 to-blue-50 rounded-lg border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center">
                ✨ Hasil Analisis
              </h3>
              <button
                onClick={() => setResult(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes />
              </button>
            </div>

            {/* File Info */}
            {result.file && (
              <div className="mb-4 p-3 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center space-x-3">
                  {getFileIcon(result.file.type)}
                  <div>
                    <p className="font-medium text-gray-800">
                      {result.file.name}
                    </p>
                    <div className="flex gap-2 mt-1">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        {result.file.type}
                      </span>
                      {result.file.size && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                          {formatFileSize(result.file.size)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Analysis Result */}
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                {result.analysis}
              </div>

              <div className="mt-4">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(result.analysis);
                    alert("Hasil disalin ke clipboard!");
                  }}
                  className="w-full py-2 bg-linear-to-r from-green-500 to-emerald-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 transition-all"
                >
                  📋 Copy Hasil
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
