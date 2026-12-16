import Header from '../Header/Header'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page4/P4_S5.module.scss"
import { Photo } from '../Photo'
export default function App(){

    return(
        <>
            <section className={classes.Sec5}>
                <div className={classes.Centr}>
                    <img src={Photo.facebook}></img>
                    <img src={Photo.twitter}></img>
                    <img src={Photo.instagram}></img>
                    <img src={Photo.youtube}></img>
                    <img src={Photo.line}></img>
                </div>
            </section>
        </>
    )
}