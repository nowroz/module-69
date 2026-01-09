"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import NavLink from "../navLink/NavLink"

const Navbar = () => {
  const pathname = usePathname()
  if (pathname.startsWith("/dashboard")) {
    return <></>
  } else {

    return (
      <nav className="w-11/12 mx-auto py-5">
        <div className="flex justify-between items-center">
          <Link href="/">
            <h3 className="w-max text-3xl font-black bg-linear-90 from-pink-600 to-blue-600 bg-clip-text text-transparent">
              🐳 Dev Stories
            </h3>
          </Link>
          <ul className="flex items-center gap-4">
            <li>
              <NavLink href="/about" pathname={pathname}>About</NavLink>
            </li>
            <li>
              <NavLink href="/stories" pathname={pathname}>Stories</NavLink>
            </li>
            <li>
              <NavLink href="/tutorials" pathname={pathname}>Tutorials</NavLink>
            </li>
            <li>
              <NavLink href="/login" pathname={pathname}>Login</NavLink>
            </li>
            <li>
              <NavLink href="/register" pathname={pathname}>Register</NavLink>
            </li>
          </ul>
        </div>
      </nav>
    )
  }
}

export default Navbar
