import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-about px-[6%] py-20">
      <h2 id="services-title" className="mb-10 font-heading text-3xl">
        Services - <span className="text-gray-400">What I can do for you</span>
      </h2>

      <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
        {services.map((service) => (
          <article key={service.title} className="group rounded-[10px] bg-skillcard p-6 px-8">
            <h3 className="mb-4 font-heading text-white">{service.title}</h3>
            <p className="text-body/80">{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
