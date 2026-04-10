import React from "react";

const NewChat = () => {
  return (
    <div className=" my-10 p-10 w-[50%] h-full bg-gray-300 border-2 rounded-2xl flex flex-col">
      <div className="flex-5/6">Chat section</div>
      <input className="border flex-1/6" placeholder="Input" />
    </div>
  );
};

export default NewChat;
