import { useState } from "react";


function DarkLite(){

    const [isDark , setIsDark] = useState(false);

    function handleOnchange(){
        setIsDark(!isDark);
    }

     const ToggleLightStyle = {
               height: "100vh",
               display: "flex",
               justifyContent: "center", 
               alignItems: "center", 
               flexDirection: "column", 
               backgroundColor: isDark ? "#222" : "#f5f5f5", 
               color: isDark ? "#fff" : "#000", 
               transition: "all 0.3s ease" 
            };

    return(
       <div style={ToggleLightStyle}>
        <h1>{isDark ? "🌙 Dark Mode" : "🌞 Light Mode"}</h1>
        <br />
        <button onClick={handleOnchange} className="mode">
            {/* 🌙 {isDark ? "Light" : "Dark"} */}
            🌙 {isDark}
        </button>
       </div>
    )
}

export default DarkLite;