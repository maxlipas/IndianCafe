import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page2/P2_S5.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/biryanis')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

   return (
  <>
    <section className={classes.Sec5}>
        <div className={classes.Centr}>
            <div className={classes.right}>
                <div className={classes.photos}>
                    <img src={Photo.biryani2}></img>
                    <img src={Photo.biryani3}></img>
                </div>
                <img src={Photo.biryani1}></img>
            </div>
            <div className={classes.left}>
                <p>Exotic Biryani’s</p>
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
        </div>
    </section>
  </>
);

}