"use client"

import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  const handleShareStory = () => {
    const enteredPassword = prompt("Enter password:")

    if (enteredPassword === '1234') {
      router.push("/dashboard")
    }
  }

  return (
    <section className="w-11/12 mx-auto mt-10 mb-20">
      <div className="bg-linear-90 from-pink-600 to-blue-600 p-10 rounded-md flex flex-col items-center">
        <h1 className="text-5xl font-bold mb-6">Welcome to Dev Stories 🐳!</h1>
        <button onClick={handleShareStory} className="px-4 py-2 -bg-linear-60 from-pink-600 to-blue-600 border rounded shadow shadow-black font-bold cursor-pointer active:scale-[99%] active:shadow-inner">Share Story</button>
      </div>
    </section>
  );
}
