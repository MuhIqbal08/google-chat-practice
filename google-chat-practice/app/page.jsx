"use client";
import React, { useState, useRef, useEffect } from "react";
import { Send, MoreVertical, Search, Menu, Phone, Video } from "lucide-react";

export default function GoogleChatUI() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "Bot",
      text: "Halo! Saya adalah bot asisten Anda. Ada yang bisa saya bantu?",
      timestamp: "10:30",
      isBot: true,
    },
  ]);

  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll otomatis ke bawah
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // ============ SEND MESSAGE ============
  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    // Add message (User)
    const myMsg = {
      id: messages.length + 1,
      sender: "You",
      text: inputText,
      timestamp: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isBot: false,
    };

    setMessages((prev) => [...prev, myMsg]);

    const userMessageText = inputText;
    setInputText("");

    try {
      // === CALL BACKEND ===
      const res = await fetch("http://localhost:4000/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: { text: userMessageText }, // sesuai format backend
        }),
      });

      const data = await res.json();

      // Add message (Bot)
      const botMessage = {
        id: messages.length + 2,
        sender: "Bot",
        text: data.text || "Bot tidak memberikan respons",
        timestamp: new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isBot: true,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const botMessage = {
        id: messages.length + 2,
        sender: "Bot",
        text: "⚠️ Error menghubungi backend.",
        timestamp: new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isBot: true,
      };

      setMessages((prev) => [...prev, botMessage]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div className="w-64 bg-gray-50 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-medium text-gray-900">Chat</h1>
            <button className="p-2 hover:bg-gray-200 rounded-full">
              <Menu size={20} className="text-gray-600" />
            </button>
          </div>
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-2.5 text-gray-400"
            />
            <input
              type="text"
              placeholder="Cari di Chat"
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            <div className="flex items-center p-3 hover:bg-gray-200 rounded-lg cursor-pointer bg-blue-50 border-l-4 border-blue-500">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium mr-3">
                B
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-medium text-gray-900 truncate">
                    Bot Asisten
                  </h3>
                  <span className="text-xs text-gray-500 ml-2">10:30</span>
                </div>
                <p className="text-sm text-gray-600 truncate">
                  Ada yang bisa saya bantu?
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CHAT */}
      <div className="flex-1 flex flex-col">
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-white">
          <div className="flex items-center">
            <div className="w-9 h-9 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium mr-3">
              B
            </div>
            <div>
              <h2 className="font-medium text-gray-900">Bot Asisten</h2>
              <p className="text-xs text-green-600">● Online</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Phone size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Video size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <MoreVertical size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 bg-white">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex mb-4 ${
                message.isBot ? "justify-start" : "justify-end"
              }`}
            >
              {message.isBot && (
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium mr-2 flex-shrink-0">
                  B
                </div>
              )}

              <div
                className={`max-w-xl rounded-2xl px-4 py-2 ${
                  message.isBot
                    ? "bg-gray-100 text-gray-900 rounded-tl-none"
                    : "bg-blue-500 text-white rounded-tr-none"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap wrap-break-words">
                  {message.text}
                </p>
                <p
                  className={`text-xs mt-1 ${
                    message.isBot ? "text-gray-500" : "text-blue-100"
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>

              {!message.isBot && (
                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white font-medium ml-2 shrink-0">
                  Me
                </div>
              )}
            </div>
          ))}

          <div ref={messagesEndRef}></div>
        </div>

        {/* Input Chat */}
        <div className="border-t border-gray-200 p-4 bg-white">
          <div className="flex items-end space-x-2">
            <div className="flex-1 bg-gray-100 rounded-3xl px-4 py-2 flex items-center">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Kirim pesan ke Bot Asisten"
                className="flex-1 bg-transparent outline-none text-sm text-gray-900 placeholder-gray-500"
              />
            </div>

            <button
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className={`p-3 rounded-full transition-colors ${
                inputText.trim()
                  ? "bg-blue-500 hover:bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
