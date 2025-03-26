import { SocialButton } from './social-button'
import styles from './socials.module.css'
import { GitHub, Twitter, Mail, RSS, LinkedIn } from '@components/icons'

const Socials = (props: Omit<React.HTMLProps<HTMLDivElement>, 'className'>) => {
  return (
    <div className={styles.socials} {...props}>
      <SocialButton
        href="https://github.com/jamlando"
        icon={<GitHub strokeWidth={2} />}
        tooltip="GitHub"
      />
      <SocialButton
        href="https://www.linkedin.com/in/taylorlarson5/"
        icon={<LinkedIn />}
        tooltip="LinkedIn"
        external
      />
      <SocialButton
        href="https://twitter.com/jamlando"
        icon={<Twitter strokeWidth={2} />}
        tooltip="Twitter"
      />
      <SocialButton
        href="mailto:taylor.larson5@gmail.com"
        icon={<Mail strokeWidth={2} />}
        tooltip="Email"
      />
      <SocialButton
        href="/feed.xml"
        icon={<RSS strokeWidth={2} />}
        tooltip="RSS"
      />
      {/* <ThemeSwitcher /> */}
    </div>
  )
}

export default Socials
