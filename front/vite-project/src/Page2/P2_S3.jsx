import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page2/P2_S3.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/appetizers')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

   return (
  <>
    <section className={classes.Sec3}>
        <div className={classes.Centr}>
            <div className={classes.left}>
                <p>Appertizer</p>
                <div className={classes.list}>
                    {data.map((item) => (
                      <div key={item.id}>
                        <div className={classes.item}>
                          <div className={classes.row}>
                              <h1>{item.title}</h1>
                              <p>{item.dots}</p>
                              <span>${item.price}</span>
                          </div>
                          <p>{item.description}</p>
                        </div>
                      </div>
                    ))}
                </div>
            </div>
            <div className={classes.right}>
                <div className={classes.photos}>
                    <img src={Photo.appetizer1}></img>
                    <img src={Photo.appetizer2}></img>
                </div>
                <img src={Photo.appetizer3}></img>
            </div>
        </div>
    </section>
  </>
);

}