import type { AppProps } from 'next/app'
import { ThemeProvider } from '@nexpy/design-system'
import '@nexpy/design-system/dist/preflight.css'
import { createGlobalStyle } from 'styled-components'
import { customTheme } from '@/theme/theme'
import Header from '@/components/Header/Header'
import Footer from '@/components/Footer/Footer'
import PageBackground from '@/components/Page_background/Page_background'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  #__next {
    display: flex;
    min-height: 100vh;
    flex-direction: column;
  }

  body {
    background-color: #050914;
  }

  button,
  input,
  textarea {
    font: inherit;
  }

  a {
    color: inherit;
    text-decoration: none;
  }
`

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThemeProvider theme={customTheme}>
      <PageBackground />
      <GlobalStyle />
      <Header />
      <main style={{ flex: '1 0 auto' }}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </ThemeProvider>
  )
}
