import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes from "../Page3/P3_S4.module.scss"
import { Photo } from '../Photo'

export default function App(){
    return(
        <>
            <section className={classes.Sec4}>
                <div className={classes.Centr}>
                    <div className={classes.left}>
                        <p>Our Vision & Mission</p>
                        <div className={classes.list}>
                            <div className={classes.item}>
                                <img src={Photo.cuisine} alt="" />
                                <div className={classes.txt}>
                                    <h1>Delicious Cuisine</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium</p>
                                </div>
                            </div>
                            <div className={classes.item}>
                                <img src={Photo.delivery} alt="" />
                                <div className={classes.txt}>
                                    <h1>Fast Delivery</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium</p>
                                </div>
                            </div>
                            <div className={classes.item}>
                                <img src={Photo.chef} alt="" />
                                <div className={classes.txt}>
                                    <h1>Professional Chef</h1>
                                    <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={classes.right}>
                        <img src={Photo.play} alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}
