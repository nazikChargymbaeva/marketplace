import React from 'react'
import styles from "./Navbar.module.css"
function NavBar() {
  return (
    <div className={styles.NavBar}>
        <div className={styles.Nav}>
       <nav>
       <ul>
       <li>Marketplace</li>
       <li>Artists</li>
       <li>Community</li>
       <li>Collections</li> </ul></nav></div>
        <div className={styles.btn}><button>Contact</button></div>
    </div>
  )
}

export default NavBar