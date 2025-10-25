"use client";

import { useState } from "react";
import ChatInterface from "./components/ChatInterface";
import PreviewPanel from "./components/PreviewPanel";

export default function Home() {
  const [previewKey, setPreviewKey] = useState(0);

  const handleColorChange = () => {
    // Force iframe reload by changing key
    setPreviewKey((prev) => prev + 1);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left side - Chat Interface */}
      <div className="w-1/2 border-r border-gray-200">
        <ChatInterface onColorChange={handleColorChange} />
      </div>

      {/* Right side - Preview */}
      <div className="w-1/2">
        <PreviewPanel key={previewKey} />
      </div>
    </div>
  );
}
