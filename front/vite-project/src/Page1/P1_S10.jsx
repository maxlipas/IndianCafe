import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S10.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec10}>
                <div className={classes.Centr}>
                    <div className={classes.left}>
                        <p>Newsletter</p>
                        <h1>Subscribe Now !</h1>
                    </div>
                    <div className={classes.right}>
                        <input type="email" className={classes.email} placeholder="Your Email" required />
                        <button className={classes.knopka}>SUBSCRIBE</button>
                    </div>
                </div>
            </section>
        </>
    )
}