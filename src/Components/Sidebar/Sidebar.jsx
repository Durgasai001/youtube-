import React from 'react'
import './Sidebar.css'
import home from '../../assets/home.png'
import game_icon from '../../assets/game_icon.png'
import automobiles from '../../assets/automobiles.png'
import sports from '../../assets/sports.png'
import entertainment from '../../assets/entertainment.png'
import tech from '../../assets/tech.png'
import music from '../../assets/music.png'
import blogs from '../../assets/blogs.png'
import news from '../../assets/news.png'
import jack from '../../assets/jack.png'
import simon from '../../assets/simon.png'
import tom from '../../assets/tom.png'
import megan from '../../assets/megan.png'
import cameron from '../../assets/cameron.png'


const Sidebar = ({sidebar ,category,setCategory}) => {
  return (
    <div className={`sidebar ${sidebar?"":"small-sidebar"}`}>
      <div className='shortcut-links'>
        <div className={`side-links${category===0?"-active":""}`} onClick={()=>setCategory(0)}>
            <img src={home} /><p>Home</p>
        </div>
        <div className={`side-links${category===20?"-active":""}`} onClick={()=>setCategory(20)}>
            <img src={game_icon} /><p>Gameing</p>
        </div>
        <div className={`side-links${category===25?"-active":""}`} onClick={()=>setCategory(25)}>
            <img src={automobiles} /><p>Automobile</p>
        </div>
        <div className={`side-links${category===23?"-active":""}`} onClick={()=>setCategory(23)}>
            <img src={sports} /><p>Sports</p>
        </div>
        <div className={`side-links${category===21?"active":""}`} onClick={()=>setCategory(21)}>
            <img src={entertainment} /><p>Entertainment</p>
        </div>
        <div className={`side-links ${category===22?"active":""}`} onClick={()=>setCategory(22)}>
            <img src={tech} /><p>Technology</p>
        </div>
        <div className={`side-links ${category===10?"active":""}`} onClick={()=>setCategory(10)}>
            <img src={music} /><p>Music</p>
        </div>
        <div className={`side-links ${category===20?"active":""}`} onClick={()=>setCategory(20)}>
            <img src={blogs} /><p>Blogs</p>
        </div>
        <div className={`side-links ${category===25?"active":""}`} onClick={()=>setCategory(25)}>
            <img src={news} /><p>News</p>
        </div>
     
      </div>
      <hr/>
      <div className='subscribed-list'>
        <h3>subscribed</h3>
      
        <div className='side-links'>
            <img src={jack} /><p>PewDiePie</p>
        </div>
        <div className='side-links'>
            <img src={simon} /><p>Mr Beast</p>
        </div>
        <div className='side-links'>
            <img src={tom} /><p>Justin Bieber</p>
        </div>
        <div className='side-links'>
            <img src={megan} /><p>5-Minute craft</p>
        </div>
        <div className='side-links'>
            <img src={cameron} /><p>Nas Daily</p>
        </div>

      </div>
    </div>
  )
}

export default Sidebar
