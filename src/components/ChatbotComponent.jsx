import React, { useState } from "react";
import './ChatbotComponent.css'; // Import CSS

const ChatbotComponent = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false); // for toggle

  const handleSendMessage = async () => {
    if (message.trim() !== "") {
      const userMsg = { text: message, sender: 'user' };
      setMessages(prev => [...prev, userMsg]);
      setMessage('');
  
      try {
        const response = await fetch('http://localhost:5000/chatbot', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ message })
        });
  
        const data = await response.json();
        setMessages(prev => [...prev, { text: data.message, sender: 'bot' }]);
      } catch (error) {
        console.error("Error talking to chatbot:", error);
        setMessages(prev => [...prev, { text: "Oops! Something went wrong.", sender: 'bot' }]);
      }
    }
  };

  return (
    <>
      {!isOpen && (
        <button className="chatbot-toggle" onClick={() => setIsOpen(true)}>
          💬 Chat
        </button>
      )}

      {isOpen && (
        <div className="chatbot-container">
          <div className="chatbot-header">
            <span>Chatbot</span>
            <button className="close-btn" onClick={() => setIsOpen(false)}>×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={msg.sender === 'user' ? 'user-message' : 'bot-message'}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input 
              type="text" 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              placeholder="Type your message..." 
            />
            <button onClick={handleSendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotComponent;
