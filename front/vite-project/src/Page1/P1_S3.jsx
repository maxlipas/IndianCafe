import axios from 'axios'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import classes  from "../Page1/P1_S3.module.scss"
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
            <section className={classes.Sec3}>
                <div className={classes.Centr}>
                    <div className={classes.left}>
                        <div className={classes.photo1}>
                        </div>
                        <div className={classes.photo2}>
                        </div>
                    </div>
                    <div className={classes.right}>
                        <div className={classes.Centr}>
                            <p>About Us</p>
                            <h1>Our Story Make History</h1>
                            <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto </p>
                            <button className={classes.knopka}>Read More ➔</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}