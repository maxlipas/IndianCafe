import { Link, Navigate, NavLink, useSearchParams, } from "react-router-dom"
import classes from "../Footer/Footer.module.scss"
import React, { useState } from "react";
import { Photo } from "../Photo"
export default function Header(){
    return(
        <>
            <footer>
                <div className={classes.Centr}>
                    <div className={classes.kont}>
                        <div className={classes.left}>
                            <img src={Photo.footerLogo} />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor Sed ut perspiciatis unde omnis iste </p>
                            <img src={Photo.socials} />
                        </div>
                        <div className={classes.right}>
                            <div className={classes.menu}>
                                <h1>Menu</h1>
                                <p>Home</p>
                                <p>Our Menu</p>
                                <p>About Us</p>
                                <p>News</p>
                            </div>
                            <div className={classes.findUs}>
                                <h1>Find Us</h1>
                                <p>Manikonda, Hyderabad, </p>
                                <p>Telangana, India, 500089 </p>
                                <p>+91 9515889944</p>
                                <p>design@chasvi.com</p>
                            </div>
                        </div>
                    </div>
                    <div className={classes.line}></div>
                    <p>@ Copyright Chasvi Co 2020, All right reserved.</p>
                </div>
            </footer>
        </>
    )
}