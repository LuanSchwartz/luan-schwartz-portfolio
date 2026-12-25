import styles from './Page_background.module.css'

export default function PageBackground() {
  return (
    <div className={styles.container} aria-hidden='true'>
      <div className={styles.glow} />
      <div className={styles.planeRight} />
      <div className={styles.planeLeft} />
      <div className={styles.beamPrimary} />
      <div className={styles.beamSecondary} />
    </div>
  )
}
