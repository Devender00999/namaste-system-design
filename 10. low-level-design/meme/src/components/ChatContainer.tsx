import { useEffect, useState } from "react";
import Chat from "./Chat";

interface ChatType {
   id: number;
   profilePic: string;
   name: string;
   message: string;
}

const MAX_CHAT_LIMIT = 100;
const ChatContainer = () => {
   const [chats, setChats] = useState<Array<ChatType>>([]);
   const fetchData = () => {
      const data: ChatType[] = [
         { id: 1, profilePic: "https://i.pravatar.cc/150?img=5", name: "Sarah Johnson", message: "Hey! How are you doing?" },
         { id: 0, profilePic: "https://i.pravatar.cc/150?img=12", name: "Randy Otten", message: "Hello World!" },
         { id: 2, profilePic: "https://i.pravatar.cc/150?img=8", name: "Michael Smith", message: "Are we meeting today?" },
         { id: 3, profilePic: "https://i.pravatar.cc/150?img=9", name: "Emily Davis", message: "Thanks for your help 😊" },
         { id: 4, profilePic: "https://i.pravatar.cc/150?img=11", name: "David Wilson", message: "I'll send you the files shortly." },
         { id: 5, profilePic: "https://i.pravatar.cc/150?img=16", name: "Jessica Brown", message: "That sounds great!" },
         { id: 6, profilePic: "https://i.pravatar.cc/150?img=13", name: "Daniel Miller", message: "Did you check the latest update?" },
         { id: 7, profilePic: "https://i.pravatar.cc/150?img=20", name: "Olivia Taylor", message: "Good morning! ☀️" },
         { id: 8, profilePic: "https://i.pravatar.cc/150?img=14", name: "James Anderson", message: "Let's catch up this weekend." },
         { id: 9, profilePic: "https://i.pravatar.cc/150?img=25", name: "Sophia Martinez", message: "See you soon! 👋" },
      ];
      const random = Math.floor(Math.random() * 10);
      setChats((prev) => {
         let newMessages = [...data.slice(random, random + 1), ...prev];
         newMessages = newMessages.splice(0, MAX_CHAT_LIMIT);
         return newMessages;
      });
   };
   useEffect(() => {
      const intervalId = setInterval(fetchData, 1000);

      return () => {
         clearInterval(intervalId);
      };
   }, []);
   return (
      <div className="h-150 w-100">
         <p className="mb-5">Live Chat</p>
         <div className="flex flex-col-reverse gap-3 h-full overflow-scroll">
            {chats.map((chat, i) => (
               <Chat key={i} {...chat} />
            ))}
         </div>
         <div className="flex items-center justify-center gap-3">
            <input className="mt-2 w-full border-gray-500 rounded-sm border-[1px]"></input>
            <button>Send</button>
         </div>{" "}
      </div>
   );
};

export default ChatContainer;
