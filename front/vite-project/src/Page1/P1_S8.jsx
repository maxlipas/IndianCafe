import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S8.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/offers-reviews')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

   return (
  <>
    <section className={classes.Sec8}>
        <div className={classes.Centr}>
            <p>{data[3]?.heading}</p>
            <h1>{data[4]?.heading}</h1>
            <div className={classes.quotes}>
                <p> ‹ </p>
                <p>{data[0]?.quote}</p>
                <p> › </p>
            </div>
            <img src={Photo.quote}></img>
            <h1>Jonathan Xander</h1>
        </div>
    </section>
  </>
);

}