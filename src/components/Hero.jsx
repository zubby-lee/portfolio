import heroBg from '../assets/images/illust.png'
import resume from '../assets/documents/Nzubechukwu_Egwu_ATS_Resume.pdf'

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      // The background image is dynamic (imported), so it goes in an inline style.
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${heroBg})`,
      }}
      className="flex min-h-[92vh] items-center justify-between gap-12 bg-cover bg-center px-[6%] py-20 max-md:flex-col max-md:px-5 max-md:text-center"
    >
      <div className="flex-1">
        <p className="font-heading text-[1.5rem]">Hello, I'm</p>
        <h1 id="hero-title" className="font-heading text-[3rem] text-accent max-md:text-[2.5rem]">
          Zubby
        </h1>
        <p className="mb-5 font-heading text-2xl">Fullstack & Ai Engineer</p>

        <p className="max-w-150 text-body/80 max-md:mx-auto">
          I build responsive, user-friendly web experiences and solutions <br /> that are
          functional, accessible, and human-centered.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 max-md:flex-col max-md:items-center">
          <a
            href={resume}
            download
            className="inline-block rounded-lg bg-btn-primary px-6 py-3 text-white no-underline transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Download Resume
          </a>

          <a
            href="#projects"
            className="inline-block rounded-lg bg-btn-secondary px-6 py-3 text-white no-underline transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            View Projects
          </a>
        </div>
      </div>
    </section>
  )
}
