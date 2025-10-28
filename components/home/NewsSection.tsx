import Image from "next/image"
import SeparatorSection from "./SeparatorSection"

const NewsSection = () => {
  const data = [
    {
      image: "/assets/events/news.png",
      title: "News",
      description: "Karlin Hadir di Event Smart City 2025",
    },
    {
      image: "/assets/events/events.png",
      title: "Events",
      description: "Karlin Hiring Account Manager.",
    },
  ]

  return (
    <section className="py-20 mt-10">
      <div className="flex flex-col justify-center items-center text-center">
        <SeparatorSection title="News & Events" />

        <div className="mt-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {data.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-center items-center text-center p-10"
              >
                {/* Judul di atas card */}
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>

                {/* Card */}
                <div className="bg-card rounded-xl h-120 shadow-sm hover:shadow-orange-500 transition hover:scale-[1.02] p-6 w-full sm:w-80 md:w-96">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={120}
                    height={120}
                    className="mb-10 object-contain w-full h-64 rounded-md"
                  />
                  <p className="text-2xl font-semibold max-w-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default NewsSection
