const projects = [
  {
    title: 'Flip',
    description: 'A MERN flashcard application with AI-powered flashcard generation.',
  }
  
]

const skills = [
  'React',
  'JavaScript',
  'Java',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Tailwind CSS',
  'Git',
]
function App() {
  return (
<div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#020617] via-[#050b1d] to-black text-slate-200"><div className="absolute inset-0 pointer-events-none overflow-hidden">

  <div
    className="absolute -top-72 -left-72 h-[900px] w-[900px] rounded-full bg-blue-500 blur-3xl opacity-20"
  ></div>

  
  <div
    className="absolute -bottom-72 -right-72 h-[900px] w-[900px] rounded-full bg-cyan-400 blur-3xl opacity-35"
  ></div>

  <div
    className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 blur-3xl opacity-15"
  ></div>

</div>
      <main className="mx-auto flex max-w-6xl flex-col px-6 py-8 sm:px-8 lg:px-10">
        <header className="mb-10 flex items-center justify-between rounded-full border border-slate-800/80 bg-slate-900/60 px-4 py-3 backdrop-blur-sm">
          <a href="#home" className="text-sm font-medium tracking-[0.3em] text-slate-300 uppercase">
            Portfolio
          </a>
          <nav className="flex gap-4 text-sm text-slate-400">
            <a href="#about" className="transition hover:text-slate-100">About</a>
            <a href="#work" className="transition hover:text-slate-100">Work</a>
            <a href="#contact" className="transition hover:text-slate-100">Contact</a>
          </nav>
        </header>

        <section id="home" className="grid items-center gap-10 rounded-[2rem] border border-slate-800/70 bg-slate-950/70 p-8 shadow-2xl shadow-black/20 backdrop-blur md:grid-cols-[1.2fr_0.8fr] md:p-12">
          <div className="space-y-6">
            <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                           Full Stack Developer • MERN • Java            </span>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
Hi, I'm Rishu Agnihotri.              </h1>
              <p className="max-w-2xl text-lg text-slate-400 sm:text-xl">
I'm a Full Stack Developer passionate about building modern web applications using React, Node.js, Express, MongoDB and Java. I enjoy solving Data Structures & Algorithms problems and continuously improving my backend development skills.        </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#work"
                className="rounded-full bg-slate-100 px-5 py-2.5 text-sm font-medium text-slate-900 transition hover:bg-slate-200"
              >
View Projects              </a>
              <a
  href="/Resum_e.pdf"
  download
  className="rounded-full border border-slate-700 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
>
  Download Resume
</a>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Currently focused on</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {skills.map((skill) => (
                <li key={skill} className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-300"></span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="mt-8 grid gap-6 rounded-[2rem] border border-slate-800/70 bg-slate-900/50 p-8 md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">About</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-100">About Me</h2>
          </div>
          <p className="text-base leading-8 text-slate-400">
            I'm a BCA graduate and Full Stack Developer passionate about building scalable web applications using the MERN stack. Alongside web development, I continuously strengthen my Java programming and Data Structures & Algorithms skills while building real-world projects.
          </p>
        </section>

        <section id="work" className="mt-8 rounded-[2rem] border border-slate-800/70 bg-slate-950/60 p-8 md:p-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Projects</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-100">Some of the projects I've built.</h2>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
  <a
    key={project.title}
    href="https://flip-app-nu.vercel.app/"
    target="_blank"
    rel="noopener noreferrer"
    className="block"
  >
<article className="rounded-[1.25rem] border border-slate-800 bg-slate-900/70 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] hover:bg-slate-900">
      <div className="mb-4 h-24 rounded-xl bg-gradient-to-br from-cyan-400/15 via-slate-800 to-slate-900"></div>
      <h3 className="text-lg font-medium text-slate-100">{project.title}</h3>
      <p className="mt-2 text-sm leading-7 text-slate-400">{project.description}</p>
    </article>
  </a>
))}
          </div>
        </section>

        <section id="contact" className="mt-8 rounded-[2rem] border border-slate-800/70 bg-slate-900/50 p-8 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Contact</p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-100">Let's Connect</h2>
            </div>
            <a
              href="mailto:hello@yourdomain.com"
              className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2.5 text-sm font-medium text-cyan-100 transition hover:bg-cyan-400/20"
            >
rishuagnihotri42@gmail.com            </a>
          </div>
        </section>


<section
  id="bookstagram"
  className="mt-8 rounded-[2rem] border border-slate-800/70 bg-slate-900/50 p-8 md:p-10"
>
  <div className="grid gap-10 md:grid-cols-2 items-center">

    {/* Left Side */}
    <div>
      <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
        Beyond Coding
      </p>

      <h2 className="mt-3 text-3xl font-semibold text-white">
        📚 Bookstagram Creator
      </h2>

      <p className="mt-5 leading-8 text-slate-400">
        Outside software development, I create content around books,
        productivity, and personal growth. Through consistent content
        creation and community engagement, I've built an audience of
        over <span className="font-semibold text-cyan-300">100,000+ followers</span>,
        sharing insights that inspire lifelong learning and self-improvement.
      </p>

      <div className="mt-8 grid grid-cols-3 gap-4">

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
          <h3 className="text-2xl font-bold text-cyan-300">100K+</h3>
          <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
            Followers
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
          <h3 className="text-2xl font-bold text-cyan-300">500+</h3>
          <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
            Posts
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 text-center">
          <h3 className="text-2xl font-bold text-cyan-300">Millions</h3>
          <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">
            Views
          </p>
        </div>

      </div>

      <div className="mt-8">
        <a
          href="https://www.instagram.com/impactful_books"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full bg-cyan-500 px-6 py-3 font-medium text-slate-900 transition duration-300 hover:bg-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.4)]"
        >
          Visit Bookstagram →
        </a>
      </div>
    </div>

    
    <div className="flex justify-center">

      <div className="relative">

        <div className="absolute inset-0 rounded-3xl bg-cyan-500/20 blur-3xl"></div>

        <div className="relative w-80 rounded-3xl border border-slate-800 bg-slate-950/80 p-8">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 text-5xl">
            📚
          </div>

          <h3 className="mt-6 text-center text-2xl font-semibold text-white">
            @impactful_books
          </h3>

          <p className="mt-2 text-center text-slate-400">
            Books • Productivity • Self Growth
          </p>

          <div className="mt-8 border-t border-slate-800 pt-6 text-center">
  <p className="text-3xl font-bold text-cyan-300">100K+</p>
  <p className="mt-2 text-slate-400">Followers on Instagram</p>
</div>

        </div>

      </div>

    </div>

  </div>
</section>

      </main>
      <div className="flex flex-wrap gap-2">
  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-300">
    React
  </span>

  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-300">
    Node.js
  </span>

  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-300">
    MongoDB
  </span>

  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-blue-300">
    Java
  </span>
</div>
    </div>
  )
}

export default App
