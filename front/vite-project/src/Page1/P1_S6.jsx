import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S6.module.scss"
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
    <section className={classes.Sec6}>
      <div className={classes.Centr}>
        <p>Combo Offers</p>
        <h1>Best Recommendation Menu</h1>
        <div className={classes.list}>
          
          <div className={classes.kont1}>
            <div className={classes.info}>
              <div className={classes.row}>
                <p>------</p>
                <h1>{data[0]?.title}</h1>
              </div>
            </div>
          </div>

          <div className={classes.kont2}>
            <div className={classes.info}>
              <div className={classes.row}>
                <p>------</p>
                <h1>{data[1]?.title}</h1>
              </div>
              <div className={classes.text}>
                <p>{data[0]?.dish}</p>
                <p>{data[1]?.dish}</p>
                <p>{data[2]?.dish}</p>
              </div>
              <div className={classes.price}>
                <h1>$120</h1>
                <p>/ person</p>
              </div>
            </div>
          </div>

          <div className={classes.kont3}>
            <div className={classes.info}>
              <div className={classes.row}>
                <p>------</p>
                <h1>{data[2]?.title}</h1>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
);

}