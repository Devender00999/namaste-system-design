import React from "react";
import ChatContainer from "../ChatContainer";

const LiveChat = () => {
   return (
      <div className="flex gap-5">
         <iframe
            width="1192"
            height="670"
            src="https://www.youtube.com/embed/yPIieSwu3Rc"
            title="🔴 GTA 6 DAY 7 LIVE 🔴 72% COMPLETE  🔴 COMPLETING GRAND THEFT AUTO VI 🔴"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
         ></iframe>
         <ChatContainer></ChatContainer>
      </div>
   );
};

export default LiveChat;
