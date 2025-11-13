import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Violators from "./components/Violators";


export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <Violators />
    </div>
  );
}