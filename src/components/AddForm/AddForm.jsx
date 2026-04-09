import React, {useEffect, useState, useRef, useContext} from 'react'
import PropTypes from 'prop-types'
import style from './AddForm.module.scss'
import { ContextStore } from '../../store/ContextStore'
import { useDispatch } from 'react-redux'
import {addNewEvent, closeModal} from '../CalendarReducer'

function AddForm(props) {
  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const [correct, setCorrect] = useState(false)

  let dispatch = useDispatch()

  const titleRef = useRef(null)
  const dateRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (correct) {
       dispatch(addNewEvent({title, date}))
       dispatch(closeModal())
        
    }
  }

  useEffect(() => {
    titleRef.current.style.display = "none"
    dateRef.current.style.display = "none"
    if (title.length < 1) {
        titleRef.current.style.display = "block"
    } else if(date.length < 1) {
        dateRef.current.style.display = "block"
    } else {
        setCorrect(true)
    }
  }, [title, date])

  return (
    <div className={style.wrapper}>
        <div className={style.inner}>
            <h1 className={style.title}>Add new event</h1>
            <div className={style.item}>
                <label htmlFor="title" className={style.label}>
                    Title
                </label>
                <input type="text" name='title' className={style.input} value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <span className={style.error} ref={titleRef}>Title is empty</span>
                <label htmlFor="date" className={style.label}>
                    Date
                </label>
                <input type="date" className={style.input} value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
                <span className={style.error} ref={dateRef}>Date is empty</span>
                <button onClick={handleSubmit} className={style.button} disabled={!correct}>Add</button>
                <button 
                    className={style.closeButton}
                    onClick={() =>dispatch(closeModal())}
                >
                    X
                </button>
            </div>
        </div>
    </div>
  )
}

AddForm.propTypes = {}

export default AddForm
