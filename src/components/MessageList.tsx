import React from "react";

const MessageList: React.FC = () => {
  const messages: string[] = [];

  return (
    <div>
      {messages.length === 0 ? (
        <p className="no-messages">📭 No new messages</p>
      ) : (
        <ul>
          {messages.map((msg, index) => (
            <li key={index}>💬 {msg}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MessageList;