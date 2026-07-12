import "./AIChat.css";
import { useState } from "react";
import { FaRobot, FaUser, FaPaperPlane } from "react-icons/fa";

function AIChat() {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello Khushi 👋 Welcome to EduNova AI. Ask me anything!"
    }
  ]);

  const sendMessage = () => {

    if (message.trim() === "") return;

    setMessages([
      ...messages,
      {
        sender: "user",
        text: message
      },
      {
        sender: "bot",
        text: "This is a demo response. Gemini AI will be connected in the next phase."
      }
    ]);

    setMessage("");

  };

  return (

    <div className="chat-page">

      <div className="chat-header">

        🤖 EduNova AI Assistant

      </div>

      <div className="chat-body">

        {

          messages.map((msg,index)=>(

            <div

              key={index}

              className={msg.sender==="bot"?"bot":"user"}

            >

              {

                msg.sender==="bot"

                ?

                <FaRobot/>

                :

                <FaUser/>

              }

              <p>{msg.text}</p>

            </div>

          ))

        }

      </div>

      <div className="chat-input">

        <input

          value={message}

          onChange={(e)=>setMessage(e.target.value)}

          placeholder="Ask anything..."

        />

        <button onClick={sendMessage}>

          <FaPaperPlane/>

        </button>

      </div>

    </div>

  );

}

export default AIChat;