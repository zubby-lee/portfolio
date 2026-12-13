const primaryBtn =
  'inline-block rounded bg-accent px-2 py-1 text-black no-underline hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'
const secondaryBtn =
  'inline-block rounded bg-gray-400 px-2 py-1 text-black no-underline hover:bg-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white'

export default function ProjectCard({
  title,
  image,
  video,
  alt,
  width = 800,
  height = 600,
  description,
  tech,
  liveUrl,
  sourceUrl,
}) {
  return (
    <article className="group rounded-[10px] bg-projectcard p-6 px-8 transition-all duration-300 hover:shadow-[0_0_50px_rgba(0,0,0,0.50)]">
      <h3 className="my-4 font-heading text-white">{title}</h3>

      {video ? (
        <video controls preload="metadata" className="my-2 w-full rounded-lg" aria-label={alt}>
          <source src={video} type="video/mp4" />
          Your browser does not support HTML5 video.
        </video>
      ) : (
        <img
          src={image}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="w-full rounded-lg"
        />
      )}

      <p className="mt-3 text-body/80">{description}</p>
      <p className="mt-3 text-body/80">Technologies used: {tech}</p>

      <div className="mt-auto flex gap-2 pt-4">
        <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
          View Project
        </a>
        {sourceUrl && (
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
            Source Code
          </a>
        )}
      </div>
    </article>
  )
}
