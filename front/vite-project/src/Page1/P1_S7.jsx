import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S7.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec7}>
                <div className={classes.Centr}>
                    <div className={classes.left}>
                        <p>Reservation</p>
                        <h1>Fell Happiness by Making a Reservation</h1>
                        <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architectoerror sit voluptatem accusantium doloremque laudantium  ab illo inventore veritatis et quasi</p>
                    </div>
                    <div className={classes.right}>
                        <div className={classes.Centr}>
                            <h1>Book Table</h1>
                            <form className={classes.form}>
                                <input type="text" placeholder="Name" className={classes.fullInput} />
                                <div className={classes.row}>
                                  <input type="tel" placeholder="Phone Number" />
                                  <select defaultValue="2 Person">
                                    <option value="1 Person">1 Person</option>
                                    <option value="2 Person">2 Person</option>
                                    <option value="3 Person">3 Person</option>
                                    <option value="4 Person">4 Person</option>
                                  </select>
                                </div>
                                <div className={classes.row}>
                                  <input type="date" defaultValue="2024-07-21" />
                                  <select defaultValue="19.00 PM">
                                    <option value="18.00 PM">18.00 PM</option>
                                    <option value="19.00 PM">19.00 PM</option>
                                    <option value="20.00 PM">20.00 PM</option>
                                  </select>
                                </div>
                                <button >BOOK NOW</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}