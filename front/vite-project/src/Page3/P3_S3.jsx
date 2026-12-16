import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page3/P3_S3.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec3}>
                <div className={classes.Centr}>
                    <div className={classes.left}></div>
                        <div className={classes.right}>
                            <img src={Photo.quotes} alt="" />
                            <div className={classes.kont}>
                                <div className={classes.text}>
                                    <p>Quotes</p>
                                    <h1>Our Founder</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
                                    <p>Andrew Jonshon</p>
                                </div>
                            </div>
                        </div>
                </div>
            </section>
        </>
    )
}