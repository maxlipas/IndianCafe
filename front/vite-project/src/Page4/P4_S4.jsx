import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page4/P4_S4.module.scss"
import { Photo } from '../Photo'
export default function App(){
    return(
        <>
            <section className={classes.Sec4}>
                <div className={classes.Centr}>
                    <div className={classes.right}>
                        <p>Discover</p>
                        <h1>Our Chef will Make You Satisfying</h1>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo</p>
                        <button>ORDER NOW</button>
                    </div>
                    <div className={classes.left}></div>
                </div>
            </section>
        </>
    )
}