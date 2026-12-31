const stats = [
  { id: 1, value: '15K', label: 'Happy Customers' },
  { id: 2, value: '150K', label: 'Monthly Visitors' },
  { id: 3, value: '15', label: 'Countries Worldwide' },
  { id: 4, value: '100+', label: 'Top Partners' },
]

function AboutStats() {
  return (
    <section className="flex flex-col w-full bg-white">
      <div className="flex flex-col md:flex-row md:justify-between items-center md:items-start gap-[100px] md:gap-[30px] w-full max-w-[1050px] mx-auto px-6 py-20">
        {stats.map((stat) => (
          <div key={stat.id} className="flex flex-col items-center md:flex-1 text-center">
            <p className="text-h1 text-text-dark">{stat.value}</p>
            <p className="text-h5 text-text-second">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AboutStats
