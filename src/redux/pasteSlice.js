import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    pastes:localStorage.getItem('pastes')
    ? JSON.parse(localStorage.getItem('pastes'))
    : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
    },
    updateToPaste: (state,action) => {
    },
    resetAllPaste: (state, action) => {
    },
    removeFromPaste: (state,action) =>{
    }
  },
})
export const { addToPaste, updateToPaste, resetAllPaste, removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer