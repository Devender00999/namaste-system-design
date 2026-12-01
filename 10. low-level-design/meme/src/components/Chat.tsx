const Chat = ({ id, profilePic = "", name, message }: { id: number; profilePic: string; name: string; message: string }) => {
   return (
      <div key={id} className="flex gap-2">
         <img className="w-6 h-6 rounded-full" src={profilePic}></img>
         <span className="font-semibold">@ {name}</span>
         <span>{message}</span>
      </div>
   );
};

export default Chat;
