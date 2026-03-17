import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

function ChatBox({ reportId }) {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const socketRef = useRef(null);
  const chatEndRef = useRef(null);
  const messageIds = useRef(new Set());

  /* ==============================
     CONNECT SOCKET (ครั้งเดียว)
  ============================== */

  useEffect(() => {

    const socket = io("http://localhost:5000", {
      auth: {
        token: localStorage.getItem("token")
      }
    });

    socketRef.current = socket;

    socket.off("receiveMessage");

    socket.on("receiveMessage", (msg) => {

      const id =
        msg.id ||
        msg.user + "-" + msg.message + "-" + Date.now();

      if (messageIds.current.has(id)) return;

      messageIds.current.add(id);

      setMessages((prev) => [
        ...prev,
        { ...msg, id }
      ]);

    });

    return () => {
      socket.off("receiveMessage");
      socket.disconnect();
    };

  }, []);

  /* ==============================
     JOIN REPORT ROOM
  ============================== */

  useEffect(() => {

    if (socketRef.current && reportId) {

      socketRef.current.emit("joinReport", reportId);

    }

  }, [reportId]);

  /* ==============================
     AUTO SCROLL
  ============================== */

  useEffect(() => {

    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });

  }, [messages]);

  /* ==============================
     SEND MESSAGE
  ============================== */

  const sendMessage = () => {

    if (!message.trim()) return;

    socketRef.current.emit("sendMessage", {
      reportId,
      message
    });

    setMessage("");

  };

  /* ==============================
     ENTER TO SEND
  ============================== */

  const handleKeyDown = (e) => {

    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }

  };

  return (

    <div style={wrapper}>

      <h3 style={title}>Live Chat</h3>

      <div style={chatBox}>

        {messages.length === 0 && (
          <p style={empty}>No messages yet</p>
        )}

        {messages.map((m) => (

          <div key={m.id} style={msg}>

            <span style={username}>
              {m.user}
            </span>

            {m.message}

          </div>

        ))}

        <div ref={chatEndRef}></div>

      </div>

      <div style={inputRow}>

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type message..."
          style={input}
        />

        <button style={sendBtn} onClick={sendMessage}>
          Send
        </button>

      </div>

    </div>

  );

}

/* ---------- STYLE ---------- */

const wrapper = {
  width: "100%",
  maxWidth: "800px",
  margin: "30px auto",
  display: "flex",
  flexDirection: "column"
};

const title = {
  marginBottom: "10px",
  color: "white"
};

const chatBox = {
  height: "320px",
  overflowY: "auto",
  background: "#020617",
  padding: "15px",
  borderRadius: "8px",
  border: "1px solid #334155",
  marginBottom: "10px"
};

const msg = {
  marginBottom: "8px",
  padding: "6px 10px",
  background: "#0f172a",
  borderRadius: "6px",
  color: "white"
};

const username = {
  fontWeight: "bold",
  marginRight: "8px",
  color: "#2563eb" // สีเดียวกับปุ่ม Send
};

const empty = {
  color: "#64748b"
};

const inputRow = {
  display: "flex",
  gap: "10px"
};

const input = {
  flex: 1,
  padding: "12px",
  background: "#020617",
  border: "1px solid #334155",
  borderRadius: "6px",
  color: "white",
  fontSize: "14px"
};

const sendBtn = {
  background: "#2563eb",
  color: "white",
  padding: "12px 20px",
  borderRadius: "6px",
  cursor: "pointer",
  border: "none"
};

export default ChatBox;