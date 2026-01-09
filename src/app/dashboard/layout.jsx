import Link from "next/link"

const DashboardLayout = ({ children }) => {
  return (
    <section className="w-11/12 min-h-screen mx-auto mt-10 mb-20 grid grid-cols-12 gap-4">
      <div className="col-span-2">
        <Link href="/">
          <h3 className="w-max text-3xl font-black bg-linear-90 from-pink-600 to-blue-600 bg-clip-text text-transparent mb-8">
            🐳 Dev Stories
          </h3>
        </Link>
        <ul className="grid grid-cols-1 gap-3">
          <li>
            <Link className="block w-full px-4 py-2 rounded cursor-pointer hover:bg-gray-700" href="/dashboard/add-story">Add Story</Link>
          </li>
          <li>
            <Link className="block w-full px-4 py-2 rounded cursor-pointer hover:bg-gray-700" href="/dashboard/my-profile">My Profile</Link>
          </li>
          <li>
            <Link className="block w-full px-4 py-2 rounded cursor-pointer hover:bg-gray-700" href="/dashboard/settings">Settings</Link>
          </li>
        </ul>
      </div>
      <div className="col-span-10">
        {children}
      </div>
    </section>
  )
}

export default DashboardLayout
