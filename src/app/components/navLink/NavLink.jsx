import Link from "next/link"

const NavLink = ({ href, children, pathname }) => {
  return (
    <Link className={`${pathname.startsWith(href)
      && "bg-linear-90 from-pink-600 to-blue-600 bg-clip-text text-transparent"}`} href={href}>
      {children}
    </Link>
  )
}

export default NavLink
