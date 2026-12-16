import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page4/P4_S2.module.scss"
import { Photo } from '../Photo'
export default function App() {
    return (
        <section className={classes.Sec2}>
            <div className={classes.Centr}>
                <div className={classes.left}>
                    <div className={classes.top}>
                        <span>Reach Us</span>
                        <h1>Get in Touch with Us</h1>
                        <p>
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem 
                            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa 
                            quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt
                        </p>
                    </div>
                    <div className={classes.contacts}>
                        <div className={classes.row}>
                            <div className={classes.krug}>
                                <img src={Photo.phone} alt="" />
                            </div>
                            <div className={classes.info}>
                                <h2>+91 9515 889 944</h2>
                                <p>Telephone</p>
                            </div>
                        </div>
                        <div className={classes.row}>
                            <div className={classes.krug}>
                                <img src={Photo.email} alt="" />
                            </div>
                            <div className={classes.info}>
                                <h2>hello@exoticindiaeats.com</h2>
                                <p>Email</p>
                            </div>
                        </div>
                        <div className={classes.row}>
                            <div className={classes.krug}>
                                <img src={Photo.location} alt="" />
                            </div>
                            <div className={classes.info}>
                                <h2>Braga St 28, Bandung, West Java</h2>
                                <p>Location</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={classes.right}>
                    <h1>Contact Form</h1>
                    <div className={classes.inputs}>
                        <input type="text" placeholder="Name" className={classes.inp} />
                        <input type="email" placeholder="Email" className={classes.inp} />
                        <div className={classes.row}>
                            <input type="text" placeholder="Phone Number" className={classes.half} />
                            <input type="text" placeholder="Subject" className={classes.half} />
                        </div>
                        <textarea placeholder="Message..." className={classes.area}></textarea>
                    </div>
                    <button className={classes.knopka}>SUBMIT</button>
                </div>
            </div>
        </section>
    )
}