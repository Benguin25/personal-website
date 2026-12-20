/* eslint-disable @next/next/no-img-element -- images are served unoptimized site-wide (next.config.js) */
import type { Metadata } from 'next'
import Link from 'next/link'
import { LINKS, hobbies, interests, stack } from '@/lib/content'
import AttentionBox from '@/components/site/AttentionBox'

export const metadata: Metadata = {
  title: 'About · Ben Probert',
  description: 'Ben Probert: third-year Computer Science student at the University of Guelph, from Markham, Ontario.',
}

const s = (n: number) => ({ ['--s' as string]: n })

export default function AboutPage() {
  return (
    <main className="wrap" id="page">
      <div className="bento">
        <section className="tile ph ab s-ab" style={s(6)}>
          <h1>About me</h1>
          <p>Hi, I'm Ben. I'm a third-year <b>Computer Science</b> student at the <b>University of Guelph</b>, with a minor in Statistics. I'm from Markham, Ontario.</p>
          <p>I'm into AI, game development, embedded systems and computer vision. Away from the keyboard I ref hockey, ump baseball and play whatever sport is going.</p>
          <div className="btns">
            <a className="cta pri" href={LINKS.resume} target="_blank" rel="noopener noreferrer" data-name="Resume (PDF)" data-th="The one-page version.">Resume</a>
            <a className="cta alt" href={LINKS.email} data-name="Email" data-th="He answers. Usually fast.">Email me</a>
          </div>
        </section>
        <figure className="tile portrait s-por" style={s(3)} data-name="His photo" data-th="Suit on. Must be an interview."><img src="/images/aboutMe1.jpg" alt="Ben in a suit" /></figure>
        <section className="tile s-att s-at2" style={s(3)}><AttentionBox /></section>

        <section className="tile stat" style={s(4)} data-name="GPA" data-th="A 4.0. Every term so far."><b>4.0</b><span>GPA, 92.5% average</span></section>
        <section className="tile stat" style={s(4)} data-name="Dean's List" data-th="Dean's List since Fall 2024."><b>Dean's List</b><span>Every term since Fall 2024</span></section>
        <section className="tile stat" style={s(4)} data-name="Honour roll" data-th="All four years of high school."><b>4 years</b><span>High school honour roll</span></section>

        <section className="tile prose" style={s(6)} data-name="Why CS" data-th="Started on Scratch. Never stopped.">
          <h3>Why computer science</h3>
          <p>I grew up on computers and started coding on Scratch in elementary school. I knew then I'd end up here. I like the mix of logic, creativity and building things people actually use.</p>
        </section>
        <section className="tile prose" style={s(6)} data-name="Why Guelph" data-th="It runs in the family.">
          <h3>Why Guelph</h3>
          <p>I fell for the campus on my first tour. My older brother studies CS here too, so maybe it runs in the family. Outside class I'm VP of Internal Affairs for SOCIS, the CS student society.</p>
        </section>

        <section className="tile" style={s(8)}>
          <div className="th"><h2>What I'm into</h2></div>
          <div className="ints">{interests.map((i) => <div key={i.title} data-name={i.title} data-th={i.text}><b>{i.title}</b><span>{i.text}</span></div>)}</div>
        </section>
        <section className="tile" style={s(4)}>
          <div className="th"><h2>Stack</h2><Link href="/projects">See it in projects →</Link></div>
          <div className="tags">{stack.map((t) => <span key={t}>{t}</span>)}</div>
        </section>

        <section className="tile" style={s(12)}>
          <div className="th"><h2>Off the keyboard</h2><Link href="/hobbies">More about the sports →</Link></div>
          <div className="gal">
            {hobbies.map((h) => (
              <figure key={h.title} data-name={`${h.title} photo`} data-th={h.text}>
                <img src={h.image} alt={h.title} loading="lazy" />
                <figcaption><b>{h.title}</b>{h.text}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
