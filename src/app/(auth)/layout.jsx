
const AuthLayout = ({ children }) => {
  return (
    <div className="w-11/12 min-h-screen mx-auto mt-10 mb-20 flex">
      <div className="flex-2 p-10 rounded-xl bg-linear-90 from-pink-600 to-blue-600 flex items-center justify-center">
        <h1 className="text-5xl font-black">Welcome</h1>
      </div>
      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}

export default AuthLayout
