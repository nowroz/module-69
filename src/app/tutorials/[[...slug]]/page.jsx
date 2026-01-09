import Title from "@/app/components/title/Title"

const TutorialsPage = async ({ params }) => {
  const { slug } = await params
  const [technology, topic, , pageNumber, subject] = slug || []

  console.log(technology, topic, pageNumber, subject)


  return (
    <>
      <Title>{technology} Tutorials</Title>
      <section className="w-11/12 mx-auto">
        <h2 className="text-4xl font-bold mb-4">{topic}</h2>
        <hr className="mb-4" />
        <h3 className="text-3xl font-bold mb-6">{subject}</h3>
        <p>Page Number: {pageNumber}</p>
      </section>
    </>
  )
}

export default TutorialsPage
