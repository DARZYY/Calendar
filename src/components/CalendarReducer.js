import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const initialState = {
    events:[],
    modalState: false,
    loading: false,
    error: null,
    month: new Date().getTime(),
    week: new Date().getTime(),
    day: new Date().getTime(),
}

const CalendarReducer = createSlice({
  name:"Calendars",
  initialState,
  reducers: {
    changeMonth: (state, action) => {
        state.month = new Date (action.payload).getTime()
    },
    // changeMonth: (state, action) => {
    //     state.week = new Date (action.payload).getTime()
    // },
    // changeMonth: (state, action) => {
    //     state.day = new Date (action.payload).getTime()
    // },
    addEvent: (state, action) =>  {
        state.events = [...state.events, action.payload] 
    },
    openModal: (state) => {
        state.modalState = true
    },
     closeModal: (state) => {
        state.modalState = false
    }
  },
    extraReducers: (builder) => {
      builder.addCase(getEvents.pending, (state) => {
          state.loading = true
        //   null
          state.error = null
      })
      builder.addCase(getEvents.fulfilled, (state, action) => {
          state.loading = false
          state.events = action.payload
        //   тут нема токена
        //   state.token = action.payload.token
        //   localStorage.setItem("token", action.payload.token)
      })
       builder.addCase(getEvents.rejected, (state, action) => {
          state.loading = false
          state.error = action.payload?.error || action.error.message
      })
  
      builder.addCase(addNewEvent.pending, (state) => {
          state.loading = true
        //   null
          state.error = null
      })
      builder.addCase(addNewEvent.fulfilled, (state, action) => {
          state.loading = false
          state.events = action.payload
      })
       builder.addCase(addNewEvent.rejected, (state, action) => {
          state.loading = false
          state.error = action.payload?.error || action.error.message
      })
           builder.addCase(removeEvent.pending, (state) => {
          state.loading = true
        //   null
          state.error = null
      })
      builder.addCase(removeEvent.fulfilled, (state, action) => {
          state.loading = false
          state.events = action.payload
      })
       builder.addCase(removeEvent.rejected, (state, action) => {
          state.loading = false
          state.error = action.payload?.error || action.error.message
      })
    }
});
export const addNewEvent = createAsyncThunk(
	"calendars/addNewEvent",
    // забув getState 
	async (data, { rejectWithValue, getState }) => {
		try {
			const response = await fetch("http://localhost:3000/add", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
                    Authorization: `Bearer ${getState().auth.token}`
				},
                body: JSON.stringify(data)
			})
			let result = await response.json()
			if (!response.ok) {
				return rejectWithValue({ error: result.error })
			}
			return result
		} catch (error) {
			throw error
		}
	}
)

export const getEvents = createAsyncThunk(
	"calendars/getEvents",
	async (date, { rejectWithValue, getState }) => {
		try {
			const response = await fetch("http://localhost:3000/events", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
                    Authorization: `Bearer ${getState().auth.token}`
				},
			})
			let result = await response.json()
			if (!response.ok) {
				return rejectWithValue({ error: result.error })
			}
			return result
		} catch (error) {
			throw error
		}
	}
)

export const removeEvent = createAsyncThunk(
	"calendars/removeEvent",
	async (id, { rejectWithValue, getState }) => {
		try {
			const response = await fetch(`http://localhost:3000/remove/${id}`, {
				method: "DELETE",
				headers: {
					"Content-Type": "application/json",
                    Authorization: `Bearer ${getState().auth.token}`
				},
			})
			let result = await response.json()
			if (!response.ok) {
				return rejectWithValue({ error: result.error })
			}
			return result
		} catch (error) {
			throw error
		}
	}
)

export const {
    addEvent,
    openModal,
    closeModal,
    // немає експорту
    changeMonth
} = CalendarReducer.actions

export default CalendarReducer.reducer