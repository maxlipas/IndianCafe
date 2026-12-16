import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S2.module.scss"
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
            <section className={classes.Sec2}>
                <div className={classes.Centr}>
                    <div className={classes.up}>
                        <p>Discover</p>
                        <h1>Our Specialist Cuisine</h1>
                    </div>
                    <div className={classes.down}>
                        <div className={classes.kont1}>
                            <div className={classes.item}>
                                <img src={Photo.food1}></img>
                                <div className={classes.text}>
                                    <h1>Middle - East Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                        <div className={classes.kont2}>
                            <div className={classes.item}>
                                <img src={Photo.food2}></img>
                                <div className={classes.text}>
                                    <h1>Korean Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                        <div className={classes.kont2}>
                            <div className={classes.item}>
                                <img src={Photo.food3}></img>
                                <div className={classes.text}>
                                    <h1>Western Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                        <div className={classes.kont1}>
                            <div className={classes.item}>
                                <img src={Photo.food4}></img>
                                <div className={classes.text}>
                                    <h1>Chinese Food</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}