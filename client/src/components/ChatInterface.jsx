import React, { useState, useRef, useEffect } from "react";
import {
  FaPaperPlane,
  FaUser,
  FaRobot,
  FaSpinner,
  FaExclamationTriangle,
} from "react-icons/fa";
import { sendChatMessage } from "../lib/api";

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "Halo! Saya Google Gemini AI Assistant. Saya bisa membantu Anda dengan berbagai hal!",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || loading) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setLoading(true);
    setError("");

    try {
      console.log("Sending message to server...");
      const result = await sendChatMessage(inputMessage);
      console.log("Server response:", result);

      if (!result.success) {
        throw new Error(result.error || "Failed to get response from server");
      }

      if (!result.response) {
        console.warn("Response received but empty:", result);
        throw new Error("Empty response from server");
      }

      const aiMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: result.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error("Error in chat:", err);

      const errorMessage = {
        id: Date.now() + 1,
        role: "assistant",
        content: `Maaf, terjadi kesalahan: ${err.message}`,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorMessage]);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Hapus seluruh percakapan?")) {
      setMessages([
        {
          id: 1,
          role: "assistant",
          content: "Halo! Ada yang bisa saya bantu?",
          timestamp: new Date(),
        },
      ]);
      setError("");
    }
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const samplePrompts = [
    "Jelaskan tentang AI",
    "Buatkan puisi pendek",
    "Apa itu machine learning?",
    "Ceritakan sejarah komputer",
    "Bagaimana cara membuat kue?",
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="bg-linear-to-r from-blue-600 to-purple-600 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-2 rounded-full">
                <FaRobot className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Gemini AI Chat</h2>
                <p className="text-blue-100 text-sm">
                  Powered by Gemini 2.5 Flash
                </p>
              </div>
            </div>
            <button
              onClick={handleClearChat}
              className="text-white hover:text-gray-200 text-sm"
              title="Hapus Chat"
            >
              Clear Chat
            </button>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-red-50 border-b border-red-200">
            <div className="flex items-center text-red-600">
              <FaExclamationTriangle className="mr-2" />
              <span className="text-sm">{error}</span>
            </div>
          </div>
        )}

        <div className="h-125 overflow-y-auto p-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex mb-4 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  message.role === "user"
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none shadow-sm"
                }`}
              >
                <div className="flex items-center mb-2">
                  <div
                    className={`p-2 rounded-full ${
                      message.role === "user"
                        ? "bg-blue-400"
                        : "bg-linear-to-r from-purple-500 to-pink-500"
                    }`}
                  >
                    {message.role === "user" ? (
                      <FaUser className="text-white text-sm" />
                    ) : (
                      <FaRobot className="text-white text-sm" />
                    )}
                  </div>
                  <div className="ml-2">
                    <p className="font-semibold">
                      {message.role === "user" ? "Anda" : "Gemini AI"}
                    </p>
                    <p className="text-xs opacity-75">
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
                <div className="whitespace-pre-wrap">{message.content}</div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start mb-4">
              <div className="bg-white rounded-2xl rounded-bl-none p-4 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-full bg-linear-to-r from-purple-500 to-pink-500">
                    <FaRobot className="text-white" />
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></div>
                  </div>
                  <span className="text-gray-600">Mengetik...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="p-3 bg-gray-100 border-t">
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((prompt, index) => (
              <button
                key={index}
                onClick={() => setInputMessage(prompt)}
                className="px-3 py-1.5 bg-white hover:bg-gray-50 text-gray-700 rounded-full text-sm border border-gray-300 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 p-4">
          <form
            onSubmit={handleSendMessage}
            className="flex items-end space-x-3"
          >
            <div className="flex-1">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e);
                  }
                }}
                placeholder="Ketik pesan Anda di sini... (Shift+Enter untuk baris baru)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                rows="2"
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className={`p-3 rounded-lg ${
                loading || !inputMessage.trim()
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              } text-white transition-all`}
            >
              {loading ? (
                <FaSpinner className="animate-spin" />
              ) : (
                <FaPaperPlane />
              )}
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2">
            Server response structure: <code>{"{ result: 'text' }"}</code>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
