import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page2/P2_S1.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec1}>
                <Header/>
                <div className={classes.title}>
                    <h1>Our Menu</h1>
                </div>
            </section>
        </>
    )
}