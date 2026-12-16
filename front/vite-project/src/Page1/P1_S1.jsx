import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S1.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/images')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

    return(
        <>
            <section className={classes.Sec1}>
                <Header/>
                <div className={classes.Centr}>
                    <div className={classes.left}>
                        <p>Welcome to Exotica Indian Eats</p>
                        <h1>The Authentic South Indian Food </h1>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium </p>
                        <button className={classes.knopka}>KNOW MORE</button>
                    </div>
                    {data.map((data)=>(
                        <div key={data.id}>
                            <img src={data.image} alt="" />
                        </div>
                    ))}
                </div>
            </section>
        </>
    )
}