import Link from "next/link"

const NotFound = () => {
  return (
    <section className="w-11/12 mx-auto my-20">
      <h1 className="w-max mx-auto text-5xl font-bold bg-linear-90 from-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">404</h1>
      <p className="text-lg text-gray-400 font-medium text-center mb-6">The page you are looking for doesn&apos;t exist!</p>

      <Link href="/" className="block w-max mx-auto px-4 py-2 -bg-linear-60 from-pink-600 to-blue-600 border rounded shadow shadow-black font-bold cursor-pointer active:scale-[99%] active:shadow-inner">Go to Home</Link>
    </section>
  )
}

export default NotFound
