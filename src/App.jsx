import { useState, useCallback, useRef, useEffect } from "react";
import "./index.css";

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  // Password generator function
  const generatePassword = useCallback(() => {
    let pass = "";
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) chars += "0123456789";
    if (charAllowed) chars += "!@#$%^&*-_+=[]{}~";

    for (let i = 0; i < length; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  // Auto generate when values change
  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed, generatePassword]);

  // Copy password
  const copyPassword = () => {
    if (password.length > 0) {
      passwordRef.current?.select();
      navigator.clipboard.writeText(password);
      alert("Copied!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center 
      bg-gradient-to-br from-[#0a0f24] via-[#0f1a35] to-[#152447] px-4">

      <div className="w-full max-w-md rounded-2xl shadow-xl 
        bg-[#0d1326]/70 border border-[#1c2a55] backdrop-blur-xl p-6">

        <h1 className="text-center text-3xl font-bold mb-6 text-[#4aa8ff] drop-shadow-md">
          Password Generator
        </h1>

        {/* Password box */}
        <div className="flex items-center bg-[#111a33] border border-[#1e2f5a]
          rounded-lg overflow-hidden shadow-md mb-5">

          <input
            ref={passwordRef}
            value={password}
            readOnly
            className="outline-none w-full py-2 px-3 bg-transparent 
            text-[#82caff] placeholder-gray-500"
          />

          {/* SMALL Copy button */}
          <button
            onClick={copyPassword}
            className="px-3 py-2 bg-[#1d4ed8] text-white text-sm font-medium 
            rounded-md hover:bg-[#2563eb] transition-all duration-300 
            active:scale-95 hover:shadow-[0_0_8px_#3b82f6]"
          >
            Copy
          </button>
        </div>

        <div className="flex flex-col gap-4 text-[#c5d4ff]">

          {/* Length Slider */}
          <div className="flex justify-between items-center">
            <label className="text-sm">Password Length: {length}</label>
            <input
              type="range"
              min="6"
              max="20"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="cursor-pointer accent-[#3b82f6]"
            />
          </div>

          {/* Numbers checkbox */}
          <div className="flex justify-between items-center">
            <label className="text-sm">Include Numbers</label>
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed(prev => !prev)}
              className="cursor-pointer accent-[#3b82f6]"
            />
          </div>

          {/* Special characters checkbox */}
          <div className="flex justify-between items-center">
            <label className="text-sm">Include Special Characters</label>
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed(prev => !prev)}
              className="cursor-pointer accent-[#3b82f6]"
            />
          </div>
        </div>

        {/* SMALL Generate button */}
        <button
          onClick={generatePassword}
          className="mt-5 w-full py-2 text-sm rounded-md font-semibold text-white
          bg-[#0ea5e9] hover:bg-[#38bdf8] transition-all duration-300
          hover:shadow-[0_0_10px_#38bdf8] active:scale-95"
        >
          Re-Generate Password
        </button>

      </div>
    </div>
  );
}

export default App;
