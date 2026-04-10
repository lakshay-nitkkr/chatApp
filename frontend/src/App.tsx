import { useEffect, useRef, useState } from "react";
import { socket } from "./utils/socket";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const handler = (message: string) => {
      setMessages((prev) => [...prev, message]);
    };

    socket.on("receive_message", handler);

    return () => {
      socket.off("receive_message", handler);
    };
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;
    socket.emit("send_message", message);
    setMessage("");
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [message]);

  return (
    <div className="h-screen flex justify-center bg-gray-700">
      {/* <Routes>
        <Route path="/" element={<Home />} />
        <Route path="direct/:id" element={<NewChat />} />
      </Routes> */}
      <div className="flex-1/4">Navbar</div>
      <div className="flex flex-col flex-3/4 border-l-2 h-full rounded-lg p-4">
        <div className="w-full flex-1 overflow-y-auto">
          {messages.map((message, index) => (
            <p key={index}>{message}</p>
          ))}
        </div>
        <div className="flex bg-gray-500 rounded-2xl gap-2 p-4 px-4 items-start text-white max-h-72 overflow-auto custom-scroll-bar">
          <textarea
            ref={textareaRef}
            className="w-full border resize-none overflow-hidden border-none focus:ring-0 focus:outline-none bg-transparent"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Message"
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;
