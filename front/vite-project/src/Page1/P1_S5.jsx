import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S5.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data1, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/menu-items')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

    return(
        <>
            <section className={classes.Sec5}>
                <div className={classes.Centr}>
                    <div className={classes.right}>
                        <div className={classes.list}>
                          {data1.map((item) => (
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
                    <div className={classes.left}>
                        <img src={Photo.dish}></img>
                    </div>
                </div>
            </section>
        </>
    )
}