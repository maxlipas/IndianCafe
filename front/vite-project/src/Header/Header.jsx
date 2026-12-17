import { Link, useNavigate } from "react-router-dom";
import classes from "../Header/Header.module.scss";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Photo } from "../Photo";

export default function Header() {
    const navigate = useNavigate();

    const [modal, setModal] = useState(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const [user, setUser] = useState(null);

    useEffect(() => {
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
    }, []);

    const openModal = (type) => {
        setModal(type);
        setError("");
        setName("");
        setEmail("");
        setPassword("");
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        try {
            await axios.post("http://localhost:3000/api/auth/register", {
                name,
                email,
                password
            });
            alert("Регистрация успешна! Теперь войдите.");
            setModal("login");
            setPassword("");
        } catch (err) {
            setError(err.response?.data?.error || "Ошибка регистрации");
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const res = await axios.post("http://localhost:3000/api/auth/login", {
                email,
                password
            });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            setUser(res.data.user);
            setModal(null);
            navigate("/Page1");
        } catch (err) {
            setError(err.response?.data?.error || "Ошибка входа");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    return (
        <>
            <header className={classes.header}>
                <nav>
                    <img src={Photo.logo} alt="logo" />
                    <ul>
                        <li><Link to="/Page1">Home</Link></li>
                        <li><Link to="/Page2">Our Menu</Link></li>
                        <li><Link to="/Page4">Gallery</Link></li>
                        <li><Link to="/Page3">About Us</Link></li>
                    </ul>

                    <div className={classes.authBtns}>
                        {user ? (
                            <>
                                <span className={classes.userName}>Привет, {user.name}!</span>
                                <button onClick={handleLogout} className={classes.btnOutline}>Выйти</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => openModal("login")} className={classes.btnOutline}>Войти</button>
                                <button onClick={() => openModal("register")} className={classes.btnGold}>Регистрация</button>
                            </>
                        )}
                    </div>
                </nav>
            </header>

            {modal && (
                <div className={classes.overlay} onClick={() => setModal(null)}>
                    <div className={classes.modalBox} onClick={(e) => e.stopPropagation()}>
                        <button className={classes.close} onClick={() => setModal(null)}>✕</button>

                        {modal === "register" ? (
                            <form onSubmit={handleRegister} className={classes.form}>
                                <h2>Регистрация</h2>
                                {error && <p className={classes.err}>{error}</p>}
                                <input
                                    type="text"
                                    placeholder="Ваше имя (Name)"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <input
                                    type="password"
                                    placeholder="Пароль"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button type="submit" className={classes.submitBtn}>Зарегистрироваться</button>
                                <p className={classes.switchTxt}>
                                    Уже есть аккаунт? <span onClick={() => openModal("login")}>Войти</span>
                                </p>
                            </form>
                        ) : (
                            <form onSubmit={handleLogin} className={classes.form}>
                                <h2>Вход на сайт</h2>
                                {error && <p className={classes.err}>{error}</p>}
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <input
                                    type="password"
                                    placeholder="Пароль"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <button type="submit" className={classes.submitBtn}>Войти</button>
                                <p className={classes.switchTxt}>
                                    Нет аккаунта? <span onClick={() => openModal("register")}>Регистрация</span>
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
