import React from 'react'
import styles from "./Footer.module.css"
function Footer() {
  return (
    <div className={styles.footer} >
        <div className={styles.icons}>
            <p>Discover NFTs by category, track the latest drop, and and follow the collections you love. Enjoy it!</p>
        </div>
        <div className={styles.Contacts}></div>
    </div>
  )
}

export default Footer