import Image from 'next/image'
import Link from 'next/link'
import styles from './Header.module.css'

const Header = () => (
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
      <Link className={`${styles.navLink} ${styles.active}`} href='/' aria-current='page'>
        Início
      </Link>
      <Link className={styles.navLink} href='/sobre'>
        Sobre
      </Link>
      <Link className={styles.navLink} href='/servicos'>
        Serviços
      </Link>
      <Link className={styles.navLink} href='/projetos'>
        Projetos
      </Link>
      <Link className={styles.navLink} href='/contato'>
        Contato
      </Link>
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

export default Header
