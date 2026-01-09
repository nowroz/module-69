
const Title = ({ children }) => {
  return (
    <section className="w-11/12 mx-auto mt-10 mb-20">
      <div className="bg-linear-90 from-pink-600 to-blue-600 p-10 rounded-md">
        <h2 className="text-4xl font-bold">{children}</h2>
      </div>
    </section>
  )
}

export default Title
