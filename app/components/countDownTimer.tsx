"use client";
import { ChangeEvent, useEffect, useRef, useState } from "react";
type Time = {
  hour: number;
  minute: number;
  second: number;
};

const CountDownTimer = () => {
  const [time, setTime] = useState<Time>({
    hour: 0,
    minute: 0,
    second: 0,
  });
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const handleChange = (
    e: ChangeEvent<HTMLInputElement, HTMLInputElement>,
    field: string,
  ) => {
    const value = parseInt(e.target.value, 10) || 0;
    const copyTime = { ...time };
    copyTime[field] = value;
    copyTime.minute += Math.floor(copyTime.second / 60);
    copyTime.second = copyTime.second % 60;
    copyTime.hour += Math.floor(copyTime.minute / 60);
    copyTime.minute = copyTime.minute % 60;

    setTime(copyTime);
  };

  const handleStart = () => {
    setRunning(!running);
  };

  const handleReset = () => {
    setRunning(false);
    setTime({
      hour: 0,
      minute: 0,
      second: 0,
    });
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  useEffect(() => {
    if (running) {
      if (time.hour < 1 && time.minute < 1 && time.second < 1) {
        console.log("empty");
        return;
      }

      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          const copyPrevTime = { ...prevTime };
          copyPrevTime.second--;
          if (copyPrevTime.second < 0) {
            copyPrevTime.minute--;
            copyPrevTime.second = 59;
          }
          if (copyPrevTime.minute < 0) {
            copyPrevTime.hour--;
            copyPrevTime.minute = 59;
          }
          if (copyPrevTime.hour < 0) {
            if (intervalRef.current) {
              clearInterval(intervalRef.current);
            }
            return {
              hour: "",
              minute: "",
              second: "",
            };
          }
          return copyPrevTime;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [running]);
  return (
    <div className="flex items-center justify-center h-screen w-full">
      <div>
        <div className="container inputs">
          <input
            disabled={running}
            value={time.hour || ""}
            type="text"
            placeholder="HH"
            className="mx-2 h-20 w-20 border-none outline-none text-4xl text-center"
            onChange={(e) => handleChange(e, "hour")}
          />{" "}
          <label className="mx-2 text-4xl " htmlFor="">
            {" "}
            :{" "}
          </label>
          <input
            disabled={running}
            value={time.minute || ""}
            type="text"
            placeholder="MM"
            className="mx-2 h-20 w-20 border-none outline-none text-4xl text-center"
            onChange={(e) => handleChange(e, "minute")}
          />{" "}
          <label className="mx-2 text-4xl " htmlFor="">
            {" "}
            :{" "}
          </label>
          <input
            disabled={running}
            value={time.second || ""}
            type="text"
            placeholder="SS"
            className="mx-2 h-20 w-20 border-none outline-none text-4xl text-center"
            onChange={(e) => handleChange(e, "second")}
          />
        </div>

        <div className="container flex gap-4 items-center justify-center">
          <button
            onClick={handleStart}
            className="border border-gray-400 py-2 px-6 rounded-lg"
          >
            {!running ? "start" : "pause"}
          </button>
          <button
            className="border border-gray-400 py-2 px-6 rounded-lg"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default CountDownTimer;
