// [Week 1] Reusable component — Angular equivalent: SpinnerComponent in shared/
// Used anywhere loading state is needed — no props required

import styles from './Spinner.module.css'

export default function Spinner() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.spinner} aria-label="Loading..." />
    </div>
  )
}
