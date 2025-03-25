import Socials from '@components/socials'
import ProjectList from '@components/projects'
import Link from '@components/link'
import AboutMe from '@components/aboutme'

import styles from './page.module.css'
import TimeOfDay from '../../timer'
import { ContentListRSC } from '@components/content-list'

export default async function HomePage() {
  return (
    <>
      <AboutMe />
      <Socials />
      <h2 style={{ padding: 'var(--gap-quarter) 0' }}>My projects</h2>
      <ProjectList showYears={false} projects={[]} seeMore={true} />

      <h2 style={{ padding: 'var(--gap-quarter) 0' }}>
        {' '}
        Posts and other things I&apos;m chewing on
      </h2>
      <ContentListRSC />
      <footer className={styles.footer}>
        <span>
          <Link href="/about">About this site</Link>
          {process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ? (
            <span className={styles.gitSha}>
              <Link
                external
                href={`https://github.com/jamlando/taylorlarson.com/commit/${process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA}`}
              >
                {process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA.slice(0, 7)}
              </Link>
            </span>
          ) : (
            <span className={styles.gitSha}>some git SHA</span>
          )}
        </span>
        <TimeOfDay />
      </footer>
    </>
  )
}
