import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S4.module.scss"
import { Photo } from '../Photo'
export default function App(){

const [data, setData] = useState([])


useEffect(() => {
  fetch('http://localhost:3000/api/images')
  .then(res => res.json())
  .then(data => setData(data))
}, [])

    return(
        <>
            <section className={classes.Sec4}></section>
        </>
    )
}