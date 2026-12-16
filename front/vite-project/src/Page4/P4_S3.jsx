import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page4/P4_S3.module.scss"
import { Photo } from '../Photo'
export default function App() {
    return (
        <section className={classes.Sec3}>
            <div className={classes.Centr}>
                <div className={classes.left}>
                    <div className={classes.inner}>
                        <h1>Opening Hours</h1>
                        <div className={classes.list}>
                            <div className={classes.row}>
                                <p>Monday</p>
                                <span>: 09.00 - 23.00</span>
                            </div>
                            <div className={classes.row}>
                                <p>Tuesday</p>
                                <span>: 09.00 - 23.00</span>
                            </div>
                            <div className={classes.row}>
                                <p>Wednesday</p>
                                <span>: 09.00 - 23.00</span>
                            </div>
                            <div className={classes.row}>
                                <p>Thursday</p>
                                <span>: 09.00 - 23.00</span>
                            </div>
                            <div className={classes.row}>
                                <p>Friday</p>
                                <span>: 09.00 - 23.00</span>
                            </div>
                            <div className={classes.row}>
                                <p>Saturday</p>
                                <span>: 09.00 - 23.00</span>
                            </div>
                            <div className={classes.row}>
                                <p>Sunday</p>
                                <span className={classes.closed}>Closed</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={classes.right}>
                    <div className={classes.col}>
                        <div className={classes.photo1}></div>
                        <div className={classes.photo2}></div>
                    </div>
                    <div className={classes.photo3}></div>
                </div>
            </div>
        </section>
    )
}