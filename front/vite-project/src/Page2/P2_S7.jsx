import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page2/P2_S7.module.scss"
import { Photo } from '../Photo'
export default function App(){

   return (
  <>
    <section className={classes.Sec7}>
        <div className={classes.Centr}>
            <p>Discover</p>
            <h1>The Best Ingredients</h1>
            <div className={classes.box}>
                <img src={Photo.play}></img>
            </div>
        </div>
    </section>
  </>
);

}