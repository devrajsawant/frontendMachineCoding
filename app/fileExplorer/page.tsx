import React from "react";
import FileExplorer from "../components/fileExplorer";
import data from "./data.json";
const page = () => {
  return (
    <div>
      <FileExplorer data={data} />
    </div>
  );
};

export default page;
