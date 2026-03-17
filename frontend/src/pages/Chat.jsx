import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const token = localStorage.getItem("token");

const socket = io("http://localhost:5000", {
  auth: {
    token: token
  }
});

function Chat(){

  const [message,setMessage] = useState("");
  const [messages,setMessages] = useState([]);

  const reportId = 1;

  useEffect(()=>{

    socket.on("connect",()=>{
      console.log("Connected:",socket.id);
    });

    socket.emit("joinReport",reportId);

    socket.on("receiveMessage",(data)=>{
      setMessages(prev=>[...prev,data]);
    });

  },[]);

  const sendMessage=()=>{

    if(message.trim()==="") return;

    socket.emit("sendMessage",{
      reportId:reportId,
      message:message
    });

    setMessage("");

  };

  const handleKeyPress=(e)=>{
    if(e.key==="Enter"){
      sendMessage();
    }
  };

  return(

    <div style={{padding:"20px",color:"white"}}>

      <h2>Chat</h2>

      <div style={{
        height:"400px",
        border:"1px solid gray",
        padding:"10px",
        overflowY:"scroll",
        marginBottom:"10px"
      }}>

        {messages.map((msg,i)=>(
          <div key={i}>
            <b>{msg.user}</b>: {msg.message}
          </div>
        ))}

      </div>

      <input
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        onKeyDown={handleKeyPress}
        style={{width:"70%",padding:"10px"}}
      />

      <button
        onClick={sendMessage}
        style={{
          padding:"10px 20px",
          marginLeft:"10px",
          background:"#2196F3",
          border:"none",
          color:"white",
          borderRadius:"5px"
        }}
      >
        Send
      </button>

    </div>

  );

}

export default Chat;