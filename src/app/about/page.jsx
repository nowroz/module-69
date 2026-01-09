import Link from "next/link"
import Title from "../components/title/Title"

const About = () => {
  return (
    <>
      <Title>Welcome to About Page!</Title>

      <nav className="w-11/12 mx-auto">
        <ul className="flex items-center gap-4">
          <li>
            <Link href="/about/contact">Contact</Link>
          </li>
          <li>
            <Link href="/about/teams">Teams</Link>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default About
