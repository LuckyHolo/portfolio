import React from 'react'
import styles from './Header.module.css'

function Header() {
  return (
    <div className={styles.header__wrapper}>
        <div className={styles.header__contents}>
            <h1 className={styles.header__title}>竹内悠斗のポートフォリオ</h1>
        </div>
    </div>
  )
}

export default Header