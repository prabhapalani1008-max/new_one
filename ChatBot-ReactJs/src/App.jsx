import { useState } from "react";
import ChatbotIcon from "./components/chatbot"; 
import Chatform from "./components/Chatform";
import ChatMessage from "./components/ChatMessage";
import ChartMessage from "./components/ChartMessage";

const ChatWindow = ({ closeChat }) => {
  const [chatHistory, setChatHistory] = useState([]);

  const generateBotResponse = async (history) => {
    try {
      // 1. Get the last user message
      const lastUserMessage = history[history.length - 1].text;
      
      // 2. Fetch from Backend
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: lastUserMessage, session_id: "default" }),
      });

      const data = await res.json();

      // 3. Clean Thinking Tags
      // We use data.message because your backend uses that key
      const rawMessage = data.message || "";
      const cleanText = rawMessage.replace(/<thinking>[\s\S]*?<\/thinking>/g, "").trim();

      // 4. Parse Plotly data safely
      let chartData = null;
      if (data.plotly_json) {
        try {
          chartData = typeof data.plotly_json === 'string' 
            ? JSON.parse(data.plotly_json) 
            : data.plotly_json;
        } catch (e) {
          console.error("Plotly parsing error:", e);
        }
      }

      // 5. Update State ONCE
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."),
        {
          role: "model",
          text: cleanText || "I'm sorry, I couldn't process that response.",
          visualization: chartData,
          insight: data.insight
        },
      ]);

    } catch (error) {
      console.error("Error:", error);
      setChatHistory((prev) => [
        ...prev.filter((msg) => msg.text !== "Thinking..."),
        { role: "model", text: "Error connecting to service. Is the backend running?" },
      ]);
    }
  };

  return (
    <div className="chatbot-popup">
      <div className="chat-header">
        <div className="header-info">
          <ChatbotIcon />
          <h2 className="logo-text">Star Rating Bot</h2>
        </div>
        <button onClick={closeChat} className="material-symbols-rounded" style={{ border: "none", background: "none", cursor: "pointer", color: "#fff" }}>
          keyboard_arrow_down
        </button>
      </div>

      <div className="chat-body">
        <div className="message bot-message">
          <ChatbotIcon />
          <p className="message-text">Hi! How can I help you?</p>
        </div>
        
        {chatHistory.map((chat, index) => (
          <div key={index} className={`message-container ${chat.role}`}>
            {chat.text && <ChatMessage chat={chat} />}
            
            {chat.visualization && <ChartMessage plotly={chat.visualization} />}
            
            {chat.insight && (
              <div className="insight-box" style={{ background: "#f0f4f9", padding: "10px", borderRadius: "8px", fontSize: "0.9rem", margin: "10px 0" }}>
                <p><strong>Insight:</strong> {chat.insight.summary}</p>
                <ul>
                  {chat.insight.key_points?.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="chat-footer">
        <Chatform
          chatHistory={chatHistory}
          setChatHistory={setChatHistory}
          generateBotResponse={generateBotResponse}
        />
      </div>
    </div>
  );
};

const App = () => {
  const [showChatbot, setShowChatbot] = useState(false);

  return (
    <div className={`container ${showChatbot ? "show-chatbot" : ""}`}>
      <button onClick={() => setShowChatbot((prev) => !prev)} id="chatbot-toggler">
        <span className="material-symbols-rounded">mode_comment</span>
        <span className="material-symbols-rounded">close</span>
      </button>

      {showChatbot && <ChatWindow closeChat={() => setShowChatbot(false)} />}
    </div>
  );
};

export default App;