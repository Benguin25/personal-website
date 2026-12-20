import { LINKS } from '@/lib/content'
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons'

export default function Socials() {
  return (
    <div className="soc">
      <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" data-name="GitHub icon" data-th="Commits most days."><GitHubIcon /></a>
      <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" data-name="LinkedIn icon" data-th="The professional version of him."><LinkedInIcon /></a>
      <a href={LINKS.email} aria-label="Email" data-name="Email icon" data-th="Say hi. He answers."><MailIcon /></a>
    </div>
  )
}
