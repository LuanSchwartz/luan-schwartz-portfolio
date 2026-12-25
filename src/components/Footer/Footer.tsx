import Image from 'next/image'
import Link from 'next/link'
import styles from './Footer.module.css'

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.copyright}>
      <Image src='/images/logo.webp' alt='' width={38} height={38} />
      <p>© {new Date().getFullYear()} Luan Schwartz. Todos os direitos reservados.</p>
    </div>

    <nav className={styles.socialLinks} aria-label='Redes sociais e contato'>
      <a href='https://github.com/' target='_blank' rel='noreferrer' aria-label='GitHub'>
        <svg viewBox='0 0 24 24' aria-hidden='true' fill='currentColor'>
          <path d='M12 2C6.48 2 2 6.58 2 12.24c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.38-3.37-1.38-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.58 2.35 1.13 2.92.86.09-.66.35-1.13.63-1.39-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05a9.2 9.2 0 0 1 2.5-.35 9.2 9.2 0 0 1 2.5.35c1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.33 4.8-4.56 5.06.36.32.68.95.68 1.92 0 1.39-.01 2.51-.01 2.85 0 .27.18.6.69.49A10.25 10.25 0 0 0 22 12.24C22 6.58 17.52 2 12 2Z' />
        </svg>
      </a>

      <a
        href='https://www.linkedin.com/'
        target='_blank'
        rel='noreferrer'
        aria-label='LinkedIn'
      >
        <svg viewBox='0 0 24 24' aria-hidden='true' fill='currentColor'>
          <path d='M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.96V9.06h2.97v9.28ZM6.44 7.79a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm11.9 10.55h-2.97v-4.51c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.59H9.17V9.06h2.85v1.27h.04c.4-.73 1.37-1.5 2.82-1.5 3.02 0 3.58 1.99 3.58 4.58v4.93Z' />
        </svg>
      </a>

      <a
        href='https://www.youtube.com/'
        target='_blank'
        rel='noreferrer'
        aria-label='YouTube'
      >
        <svg viewBox='0 0 24 24' aria-hidden='true' fill='currentColor'>
          <path d='M23.5 6.2a3 3 0 0 0-2.1-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z' />
        </svg>
      </a>

      <Link href='/#contato' aria-label='Contato'>
        <svg
          viewBox='0 0 24 24'
          aria-hidden='true'
          fill='none'
          stroke='currentColor'
          strokeWidth='1.8'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path d='M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z' />
          <circle cx='12' cy='10' r='2.5' />
        </svg>
      </Link>
    </nav>
  </footer>
)

export default Footer
