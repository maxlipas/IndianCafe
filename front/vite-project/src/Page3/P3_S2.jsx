import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page3/P3_S2.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec2}>
                <div className={classes.Centr}>
                    <div className={classes.top}>
                        <div className={classes.left}>
                            <p>About Us</p>
                            <h1>High Service for All Customer</h1>
                        </div>
                        <div className={classes.right}>
                            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                        </div>
                    </div>
                    <img className={classes.photo} src={Photo.restaurant}></img>
                    <div className={classes.list}>
                        <div className={classes.item}>
                            <h1>8</h1>
                            <p>Years Experience</p>
                        </div>
                        <div className={classes.item}>
                            <h1>50+</h1>
                            <p>Menu Dishes</p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}