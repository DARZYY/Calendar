import React from 'react'
import PropTypes from 'prop-types'
import style from "./Header.module.scss"
import { BsCalendar3, BsCalendar4Week } from "react-icons/bs"
import { IoTodayOutline } from "react-icons/io5"
import { NavLink } from 'react-router'
import { LuLogIn } from "react-icons/lu";
import { FaRegRegistered } from "react-icons/fa6";
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
import { removeToken } from "../Auth/AuthReducer"

function Header(props) {
    let isAuthenticated = useSelector((state) => state.auth.token !== null)
    const dispatch = useDispatch()
    let navigate = useNavigate()

    let logout = () => {
        dispatch(removeToken())
        navigate("/login")
    }
    return (
        <header className={style.wrapper}>
            <NavLink to="/" className={style.logoBar}>
                <BsCalendar3 className={style.icon} />
                <div className="title">RoboCalendar</div>
            </NavLink>
            <nav className={style.navBar}>
                <NavLink
                    to="/"
                    className={({ isActive }) => (isActive ? style.active : style.link)}
                >
                    <BsCalendar3 />
                    <span>Month</span>
                </NavLink>
                <NavLink
                    to="/week"
                    className={({ isActive }) => (isActive ? style.active : style.link)}
                >
                    <BsCalendar4Week />
                    <span>Week</span>
                </NavLink>
                 <NavLink>
                 
                </NavLink>
                {!isAuthenticated &&
                    <>
                        <NavLink
                            to="/login"
                            className={({ isActive }) => (isActive ? style.active : style.link)}
                        >
                            <IoTodayOutline />
                            <span>Login</span>
                        </NavLink>

                        <NavLink to="/register" className={style.logoBar}>
                            <FaRegRegistered />
                            <div className="title">Register</div>
                        </NavLink>
                        <NavLink
                            to="/"
                            className={({ isActive }) => (isActive ? style.active : style.link)}
                        ></NavLink>
                    </>
                }
            </nav>
        </header>


    )
}


Header.propTypes = {}

export default Header
