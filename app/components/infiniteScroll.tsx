"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

type dataItem = {
  id: number;
  download_url: string;
  author: string;
};

const InfiniteScroll = () => {
  const [data, setData] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `https://picsum.photos/v2/list?page=${pageNumber}&limit=3`,
      );
      const data = await response.json();
      setData((oldData) => [...oldData, ...data]);
    };

    fetchData();
  }, [pageNumber]);

  // ---------------------------------- fetch data using promise ----------------------------------
  // const res = fetch(
  //   `https://picsum.photos/v2/list?page=${pageNumber}&limit=3`,
  // ).then((response) => response.json()); // returns a promise resolving to the JSON data

  // res.then((data) => {
  //   console.log(data); // this is your array of images
  // });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (param) => {
        console.log("observered");
        if (param[0].isIntersecting) {
          observer.unobserve(lastImage);
          setPageNumber((pageNumber) => pageNumber + 1);
        }
      },
      { threshold: 0.5 },
    ); // new intersection observer, it observe the intersection of element to the view

    const lastImage = document.querySelector(".postimage:last-child");
    console.log(lastImage, "----");
    if (!lastImage) return;
    observer.observe(lastImage);

    return(()=>{
      if(lastImage){
        observer.unobserve(lastImage)
      }
      observer.disconnect();
    })
  }, [data]);
  return (
    <div>
      {data.map((item: dataItem) => {
        return (
          <Image
            width={500}
            height={700}
            key={item.id}
            src={item.download_url}
            alt={item.author}
            className="rounded-lg m-4 postimage"
          />
        );
      })}
    </div>
  );
};

export default InfiniteScroll;
