import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from './Header.module.css'

const navigationLinks = [
  { label: 'Início', href: '/' },
  { label: 'Sobre', href: '/sobre' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Projetos', href: '/projetos' },
  { label: 'Contato', href: '/contato' },
]

const Header = () => {
  const { pathname } = useRouter()

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))

  return (
    <header className={styles.container}>
      <Link className={styles.brand} href='/' aria-label='Luan Schwartz, início'>
        <Image
          className={styles.logo}
          src='/images/logo.webp'
          alt=''
          width={60}
          height={60}
        />
        <span className={styles.brandName}>Luan Schwartz</span>
      </Link>

      <nav className={styles.navigation} aria-label='Navegação principal'>
        {navigationLinks.map(({ label, href }) => {
          const active = isActive(href)

          return (
            <Link
              key={href}
              className={`${styles.navLink} ${active ? styles.active : ''}`}
              href={href}
              aria-current={active ? 'page' : undefined}
            >
              {label}
            </Link>
          )
        })}
      </nav>

      <a className={styles.download} href='/curriculo.pdf' download>
        <svg
          aria-hidden='true'
          width='18'
          height='18'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path d='M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' />
          <path d='m7 10 5 5 5-5M12 15V3' />
        </svg>
        Baixar CV
      </a>
    </header>
  )
}

export default Header
