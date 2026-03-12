import React from 'react'
import styles from "./HeroPage.module.css"
import image from "../../assets/Group 3.png";
import  nftData from '../../Data'
import image2 from "../../assets/Group 5.png"
import image3 from "../../assets/Frame 41.png"
import image4 from "../../assets/Frame 42.png"
import image5 from "../../assets/Group 10.png"
import image6 from "../../assets/Group 12.png"
import { FaFacebookSquare } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
function HeroPage() {
  return (
    <div className={styles.cons}>
        <div className={styles.art}><h2>Discover and Collect The Best  NFTs <span>Digital Art.</span></h2>
        <p>Get started with the easiest and most secure platform to buy and trade digital ART and NFT’s.
             Start exploring the world of digital 
            art and NFTs today and take control of your digital assets with confidence!</p>
        <div className={styles.btns}>
            <button>Explore Now</button>
            <button className={styles.btn}>Learn More</button></div>  
            <div className={styles.comm}> <ul>
            <li><span>8.9</span>K</li>
            <p>Art work</p>
           <li><span>65</span>K</li>
            <p>Artist</p>
            <li><span>87</span>K</li>
            <p>Collection</p></ul></div> 
           </div> 
         <img src={image} alt="" /> 
         <div className={styles.amazing}>
          <div className={styles.text}>
            <h1><span>Amazing</span> and Super 
            Unique Art of This <span>Week</span></h1>
          </div>
        <div className={styles.but}>  <button>See All</button></div>

          <div className={styles.cards}>
  {nftData.map(nft => (
  <div className={styles.card}>
    <img src={nft.image}alt="" />
    <h1>{nft.title}</h1>
    <h2>{nft.author}</h2>
    <h2>{nft.price}</h2>
    <h2>{nft.timeLeft}</h2>
  </div>
))}
  </div>
<div className={styles.create}>
  <div className={styles.place}>
 <h1>Create And Sell Your <span> Best NFTs</span></h1>
 <p>Start exploring the world of digital art and NFTs today and take control of your digital assets with confidence!</p>
<div className={styles.btns_2}>
 <button>Create Now</button><button className={styles.btn_2}>Learn more</button></div>
 </div>
    <div className={styles.pic}>
      <img src={image2} alt="" />
    </div>
</div>
<div className={styles.artists}>
  <div className={styles.text2}>
    <h1>Popular <span>Artists</span> On This Week</h1>
    <button>See All</button>
  </div>
  <div className={styles.pictures}> <img src={image3} alt="" />
  <img src={image4} alt="" />
  <img className={styles.pic2} src={image5} alt="" /></div>
</div>
<div className={styles.con}>  
  <div ><img src={image6} alt="" /></div>
<div className={styles.text3}> 
  <h1>Subscribe And <span> get our Updates</span> Every Week</h1>
  <p>We have a blog related to NFT so we can share thoughts and routines on our blog which is updated weekly</p>
  <input type="text" placeholder='email adress'  /> <button>Subscribe</button></div></div>

  <footer>
  <div>
   <pre style={{color:"white", fontSize:"20px"}}> discover NFTs by category, track

     the latest drop, and follow the

     collections you love.Enjoy it!</pre> 
     <div>
  <FaFacebookSquare  style={{width:"40px", color:"yellow"}}/>
  <FaTelegram  style={{width:"40px", color:"white"}}/>
  <FaSquareTwitter  style={{width:"40px", color:"white "}}/>
     </div>
  </div>
</footer>
</div>

</div>
  )}
export default HeroPage