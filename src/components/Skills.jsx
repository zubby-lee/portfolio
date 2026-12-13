import { skillGroups } from '../data/skills'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-skillsbg px-[6%] py-20">
      <h2 id="skills-title" className="mb-10 font-heading text-3xl text-white">
        Skills - <span className="text-gray-400">Technologies & tools I work with</span>
      </h2>

      <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="group rounded-[10px] bg-skillcard p-6 px-8 transition duration-300 hover:-translate-y-2"
          >
            <h3 className="mb-4 font-heading text-white">{group.title}</h3>
            <ul className="list-none">
              {group.items.map((item) => (
                <li key={item.name} className="my-2.5 text-body/80">
                  {item.name} <i className={item.icon} aria-hidden="true"></i>
                  {item.note && ` ${item.note}`}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
