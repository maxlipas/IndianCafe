import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S9.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/recipes')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

   return (
  <>
    <section className={classes.Sec9}>
        <div className={classes.Centr}>
            <p>{data[0]?.category}</p>
            <h1>{data[1]?.category}</h1>
            <div className={classes.list}>
                <div className={classes.item}>
                    <img className={classes.photo} src={data[0]?.image}></img>
                    <div className={classes.info}>
                        <h1>{data[0]?.title}</h1>
                        <p>{data[0]?.description}</p>
                        <div className={classes.author}>
                            <img src={Photo.avatar}></img>
                            <p>{data[0]?.author}</p>
                        </div>
                    </div>
                </div>
                <div className={classes.item}>
                    <img className={classes.photo} src={data[1]?.image}></img>
                    <div className={classes.info}>
                        <h1>{data[1]?.title}</h1>
                        <p>{data[1]?.description}</p>
                        <div className={classes.author}>
                            <img src={Photo.avatar}></img>
                            <p>{data[1]?.author}</p>
                        </div>
                    </div>
                </div>
                <div className={classes.item}>
                    <img className={classes.photo} src={data[2]?.image}></img>
                    <div className={classes.info}>
                        <h1>{data[2]?.title}</h1>
                        <p>{data[2]?.description}</p>
                        <div className={classes.author}>
                            <img src={Photo.avatar}></img>
                            <p>{data[2]?.author}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  </>
);

}