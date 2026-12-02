import './PersonalInfo.css'
import React, { useState, useEffect } from 'react';

function PersonalInfo() {
  // 1. Initialize state with the current date and time
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    // 2. Set up an interval to update the state every second (1000ms)
    const timer = setInterval(() => setDateTime(new Date()), 1000);

    // 3. Clean up the interval when the component unmounts to prevent memory leaks
    return () => clearInterval(timer);
  }, []);

  const name = "Wan Hani"
  const isLearning = true
  const hobbies = ['Coffee', 'Badminton', 'Basketball']

  return (
    <div> {/* Single parent element */}
      {/* call just like this <PersonalInfo/> */}
      {/* call just like this <PersonalInfo></PersonalInfo> */}
      {/* call just like this */}
      {/* or {PersonalInfo()} */}
      {/* 1. Embedding JavaScript expressions */}

      <h1>Hello, my name is {name}!</h1>

      {/* 2. Conditional rendering */}
      <p>{isLearning ? "My favourite programming language is React" : "React Expert"}</p>

      {/* 3. Using className instead of class */}
      <div className="hobbies-container">
        <h3>Hobbies:</h3>
        
        {/* 4. Rendering lists */}
        <ul>
          {hobbies.map((hobbies, index)=> (<h2 key={index}>{hobbies}</h2>
          ))}
        </ul>

        {/* 5. Current date and time */}
        <h3>Current time: {new Date().toLocaleTimeString()}</h3>
        {/* <h3>Current Date: {dateTime.toLocaleDateString()}</h3>
        <h3>Current Time: {dateTime.toLocaleTimeString()}</h3> */}

        {/* 6. Image */}
        <img src="https://zonalogo.com/assets/vite-logo-png-svg.webp?asset=2864&w=240" alt="Vite logo"/>
        <br />
        <hr />
      </div>
    </div>
  )
}

export default PersonalInfo


// import './App.css'

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <h1>Welcome to React!</h1>
//         <p>This is my first React component</p>
//         <p>Current time: {new Date().toLocaleTimeString}</p>
//       </header>
//     </div>
//   )
// }

// export default App
