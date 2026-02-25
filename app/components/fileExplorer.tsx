"use client";
import { useState } from "react";

const FileExplorer = (data: any) => {
  console.log(data);
  const [showChildren, setShowChildren] = useState(false);
  const handleClick = () => {
    setShowChildren(!showChildren);
  };
  return (
    <div className="px-4 border-l">
      <h5
        className="text-xl gap-2 font-sans px-2 my-3 cursor-pointer"
        onClick={handleClick}
      >
        {data.data.type === "folder" ? (!showChildren ? "📁" : "📂") : "📄"}
        <span className="ml-2"> {data.data.name}</span>
      </h5>
      {showChildren &&
        data?.data?.children?.map((childData, index) => {
          return <FileExplorer key={index} data={childData} />;
        })}
    </div>
  );
};

export default FileExplorer;
