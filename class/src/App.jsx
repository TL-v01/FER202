import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const person = {
    name: "TuanLinh",
    age: 20,
    major: "SE",
  };

  const hobbies = ["coding", "gaming"];
  const title = ["My First app", "Welcome react"];
  const random = title[Math.floor(Math.random() * title.length)];


  return (
    <div>
      <h1 className="title">{random}</h1> <br></br>
      <div className="content1">
        <h1>This is my JSX</h1>
        <p>
          <strong>Name: </strong> {person.name}
        </p>
        <p>
          <strong>Age: </strong> {person.age}
        </p>
        <p>
          <strong>Major: </strong> {person.major}
        </p>
        <br></br>
        <p>
          <strong>My hobbies: </strong>
          {hobbies.join(", ")}
        </p>

        <img src="https://avatars.githubusercontent.com/u/212515137?v=4&size=64"></img>
      </div>

      <div>
        <div className="button1">follow</div>
    </div>
  );
}

export default App;
