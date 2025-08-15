import React, { useState, useEffect, useRef } from "react";
import alarmSoundFile from "../assets/alarm.wav";

export default function CountdownStopwatch() {
  // State for user input minutes
  const [inputMinutes, setInputMinutes] = useState("");

  // State for remaining time in seconds
  const [timeLeft, setTimeLeft] = useState(0);

  // State to track if timer is running
  const [isRunning, setIsRunning] = useState(false);

  // State for dark/light mode
  const [darkMode, setDarkMode] = useState(true);

  // Reference to store interval ID
  const intervalRef = useRef(null);

  // Create audio object
  const alarmSound = new Audio(alarmSoundFile);

  // Countdown effect
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1); // Decrease time every second
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
      if (timeLeft === 0 && isRunning) {
        setIsRunning(false); // Stop timer
        alarmSound.play(); // Play alarm sound
      }
    }
    return () => clearInterval(intervalRef.current); // Cleanup on unmount
  }, [isRunning, timeLeft]);

  // Start or resume countdown
  const handleStart = () => {
    if (timeLeft === 0 && inputMinutes > 0) {
      setTimeLeft(inputMinutes * 60); // Convert minutes to seconds
    }
    setIsRunning(true);
  };

  // Pause countdown
  const handlePause = () => {
    setIsRunning(false);
  };

  // Reset countdown and input
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(0);
    setInputMinutes("");
  };

  // Calculate minutes and seconds for display
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen p-4
      ${darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      
      {/* Dark/Light mode toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="btn btn-secondary mb-6"
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      {/* Title */}
      <h1 className="text-4xl font-bold mb-6">Countdown Stopwatch</h1>

      {/* Input for minutes */}
      <input
        type="number"
        placeholder="Enter minutes"
        value={inputMinutes}
        onChange={(e) => setInputMinutes(e.target.value)}
        disabled={isRunning} // Disable input while timer is running
        min="0"
        className={`border border-blue-600 mb-4 p-2 text-lg rounded ${darkMode ? "text-black bg-gray-200" : "text-black bg-gray-100"}`}
      />

      {/* Buttons */}
      <div className="mb-6">
        {!isRunning && (
          <button
            onClick={handleStart}
            disabled={(!inputMinutes && timeLeft === 0) || isRunning}
            className="btn btn-dark mr-2 mb-2"
          >
            Start
          </button>
        )}
        {isRunning && (
          <button
            onClick={handlePause}
            className="btn btn-dark mr-2 mb-2"
          >
            Pause
          </button>
        )}
        <button
          onClick={handleReset}
          className="btn btn-dark mb-2"
        >
          Reset
        </button>
      </div>

      {/* Timer display, turns red when ≤5 seconds */}
      <div className={`text-6xl font-mono ${timeLeft <= 5 && isRunning ? "text-red-500" : darkMode ? "text-white" : "text-gray-900"}`}>
        {minutes.toString().padStart(2, "0")}:
        {seconds.toString().padStart(2, "0")}
      </div>
    </div>
  );
}
