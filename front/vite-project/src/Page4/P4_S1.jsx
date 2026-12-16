import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page4/P4_S1.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec1}>
                <Header/>
                <div className={classes.title}>
                    <h1>Contact Us</h1>
                </div>
            </section>
        </>
    )
}