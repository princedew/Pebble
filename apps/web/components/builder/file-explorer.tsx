"use client";import {useState} from "react";
const files:Record<string,string>={"src/App.tsx":`import { BirthdayPage } from "./components/BirthdayPage";

export default function App() {
  return <BirthdayPage name="Maya" age={25} />;
}`,"src/components/BirthdayPage.tsx":`export function BirthdayPage({ name, age }) {
  return (
    <main className="birthday">
      <h1>A little older. A lot more fun.</h1>
      <p>{age} looks good on {name}.</p>
      <button>Count me in</button>
    </main>
  );
}`,"src/styles.css":`.birthday {
  background: #f9d4df;
  color: #69273a;
  min-height: 100vh;
  padding: 48px;
}`,"index.html":`<!doctype html>
<html lang="en">
  <head><title>Maya?s birthday</title></head>
  <body><div id="root"></div></body>
</html>`,"package.json":`{
  "name": "mayas-birthday",
  "scripts": { "dev": "vite", "build": "vite build" }
}`};
export default function FileExplorer(){const [selected,setSelected]=useState("src/App.tsx");return <div className="fileExplorer"><aside><h3>Explorer</h3><strong>Maya?s birthday</strong><details open><summary>? src</summary><button onClick={()=>setSelected("src/App.tsx")}>? App.tsx</button><details open><summary>? components</summary><button onClick={()=>setSelected("src/components/BirthdayPage.tsx")}>? BirthdayPage.tsx</button></details><button onClick={()=>setSelected("src/styles.css")}># styles.css</button></details>{["index.html","package.json"].map(x=><button key={x} onClick={()=>setSelected(x)}>{x}</button>)}</aside><section><header>{selected}<span>Read-only demo</span></header><pre>{files[selected]?.split("\n").map((line,i)=><div key={i}><span>{i+1}</span>{line}</div>)}</pre></section></div>}
