import React,{useContext, useEffect, useState } from 'react'
import PropTypes from 'prop-types'
import style from './MCalendar.module.scss'
// import {ContextStore} from "../../store/ContextStore"

import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router'
// додав імпорт
import { changeMonth, removeEvent } from '../CalendarReducer'


function MCalendar(props) {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const { token } = useSelector ((state) => state.auth)
    //???
    // useEffect(() => {
    //     if(!token) {
    //         navigate("/login")
    //     }
    // })

    // useEffect(() => {
        /* вже є на 10 рядку */
        // const navigate = useNavigate()
        /* вже є на 12 рядку */
        // const  { token } = useSelector((state) => state.auth)
        useEffect(() => {
            if(!token) {
                navigate("/login")
            }
        }, [token])
        
    // })
    const getCalendarDates = (year, month) => {
        const startOffMonth = new Date(year, month, 0)
        const endOfMonth = new Date (year, month +1, 0)

        const startDay = startOffMonth.getDay() -1 || 7

        const totalDays = endOfMonth.getDate() +1

        const dates = [] 
        console.log(totalDays)
        for (let i = 1 - startDay; i <= totalDays; i++) {
            const date = new Date(year, month, i)
            dates.push(date)
        }
      return dates
    }
    
    // const [currentDate, setCurrentDate]  = useState(new Date())

    // let {events} = useContext(ContextStore)
    /*  */
    let events = useSelector((state)=> state.calendar.events)
    console.log(events)
    /* забув () */
    const currentDate = new Date (useSelector((state) => state.calendar.month))
    console.log(currentDate.toISOString().split("T")[0].slice(0, 7))
    const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const dates = getCalendarDates(year, month)
  return (
    <div className={style.wrapper}>
        <div className={style.container}>
            <input
                type="month"
                value={currentDate.toISOString().split("T")[0].slice(0, 7)}
                onChange={(e) => dispatch(changeMonth(e.target.value))} 
              />
            <table>
                <thead>
                <tr>
                    <th>Monday</th>
                    <th>Tuesday</th>
                    <th>Wednesday</th>
                    <th>Thursday</th>
                    <th>Friday</th>
                    <th>Saturday</th>
                    <th>Sunday</th>
                </tr>
                </thead>
                <tbody>
                {Array.from ({length: Math.ceil(dates.length / 7)}, (_, weekIndex) => (
                    <tr key ={weekIndex}>
                        {dates
                        .slice(weekIndex * 7, weekIndex * 7 + 7)
                        .map((date, index) => (
                            <td key={index}>
                                <span className={style.number}>
                                    {date.getUTCDate()}
                                </span>
                                {events
                                    .filter((event) => event.date == date.toISOString().split("T")[0])
                                    .map((event, i) =>(
                                        <button 
                                        key={i}
                                        className={style.event}
                                        onClick = {() =>dispatch(removeEvent(event.id))}
                                        >
                                            {event.title}
                                        </button>
                                    ))
                                }
                            </td>

                        ))}
                        </tr>
                ))}
                </tbody>
            </table>
        </div>
    </div>
  )
}

MCalendar.propTypes = {}

export default MCalendar
