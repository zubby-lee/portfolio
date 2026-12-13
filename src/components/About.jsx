import profilePic from '../assets/images/profile-pic.jpg'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-about px-[6%] py-20">
      <div className="grid grid-cols-[1fr_0.5fr] items-center gap-10 max-md:grid-cols-1">
        <div>
          <h2 id="about-title" className="mb-4 font-heading text-3xl">
            About<span className="text-gray-400"> me</span>
          </h2>

          <div className="space-y-5 text-lg text-body/80">
            <p>
              I am a fullstack & Ai engineer with a growing passion for building practical,
              real-world software applications that solve meaningful problems.
            </p>

            <p>
              With a background in Psychology and Business, I bring a unique perspective to
              software development, combining an understanding of human behavior, critical
              thinking, and business strategy to create user-centered digital experiences. Driven
              by curiosity about how everyday digital products are designed and built, I see every
              project as a chance to sharpen my technical skills and learn what works and what
              doesn't.
            </p>

            <p>
              I'm drawn to software development because it turns ideas into accessible solutions
              with global reach and my goal is to become a well-rounded software and Ai engineer
              who can design, develop, and deploy impactful products, while continuously learning,
              embracing new technologies, and contributing to work that makes a positive
              difference for individuals, businesses, and communities.
            </p>
          </div>
        </div>

        <div>
          <img
            src={profilePic}
            alt="Professional portrait of Zubby"
            width="800"
            height="800"
            loading="lazy"
            decoding="async"
            className="w-full rounded-[20px] border-2 border-accent"
          />
        </div>
      </div>
    </section>
  )
}
