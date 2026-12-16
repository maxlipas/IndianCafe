import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page2/P2_S2.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/promo-offers')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

   return (
  <>
    <section className={classes.Sec2}>
        <div className={classes.Centr}>
            <p>Hot Promo</p>
            <h1>Special Offer on Sunday</h1>
            <div className={classes.list}>
                <div className={classes.kont}>
                    <img className={classes.photo} src={data[0]?.image}></img>
                    <h1>{data[0]?.title}</h1>
                    <p>${data[0]?.price}</p>
                </div>
                <div className={classes.kont}>
                    <img className={classes.photo} src={data[1]?.image}></img>
                    <h1>{data[1]?.title}</h1>
                    <p>${data[1]?.price}</p>
                </div>
                <div className={classes.kont}>
                    <img className={classes.photo} src={data[2]?.image}></img>
                    <h1>{data[2]?.title}</h1>
                    <p>${data[2]?.price}</p>
                </div>
                <div className={classes.kont}>
                    <img className={classes.photo} src={data[3]?.image}></img>
                    <h1>{data[3]?.title}</h1>
                    <p>${data[3]?.price}</p>
                </div>
            </div>
        </div>
    </section>
  </>
);

}