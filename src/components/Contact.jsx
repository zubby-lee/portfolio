const contactLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nzubechukwu-egwu',
    icon: 'fa-brands fa-linkedin',
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/zubby-lee',
    icon: 'fa-brands fa-github',
    external: true,
  },
  { label: 'X', href: 'https://x.com/zubby_lee', icon: 'fa-brands fa-x-twitter', external: true },
  { label: 'Email', href: 'mailto:nzubechukwu234@gmail.com', icon: 'fa-solid fa-envelope' },
]

const fieldClass =
  'my-2.5 w-full rounded-[5px] border-2 border-white/20 bg-white p-2 text-black placeholder:text-gray-500 outline-none focus:border-accent focus:ring-2 focus:ring-accent/30'

export default function Contact() {
  const handleSubmit = (event) => {
    // Stops the full page reload. Hook this up to a real backend or form service later.
    event.preventDefault()
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-black px-[6%] py-20">
      <div className="grid grid-cols-2 gap-10 max-md:grid-cols-1">
        <div>
          <h2 id="contact-title" className="mb-4 font-heading text-3xl">
            Get in touch
          </h2>
          <p className="mb-4">
            Feel free to reach out if you have any questions or want to collaborate!
          </p>

          <div className="space-y-3">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="block text-white no-underline hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <i className={link.icon} aria-hidden="true"></i> {link.label}
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" aria-label="Contact form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="mt-2 block">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              autoComplete="name"
              placeholder="First name Last name"
              required
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="email" className="mt-2 block">E-mail</label>
            <input
              type="email"
              id="email"
              name="email"
              autoComplete="email"
              placeholder="example@email.com"
              required
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="message" className="mt-2 block">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              required
              className={fieldClass}
            ></textarea>
          </div>

          <button
            type="submit"
            className="rounded-[5px] bg-accent p-3 text-white transition-colors duration-300 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  )
}
