import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  return (
    <div className="p-8 bg-gray-900 min-h-screen flex flex-col items-center justify-center">
      <h1 className='text-4xl font-bold text-white mb-4'>
        Hello Tailwind!</h1>
      <p className='text-gray-400 text-lg mb-6'>
        🎉 Tailwind가 잘 작동 중입니다!</p>
      <button className='px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-700'>
        버튼 예시
      </button>
    </div>
  )
}

export default App;
