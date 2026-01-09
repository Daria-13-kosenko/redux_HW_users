import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  list: [
    { id: 1, name: 'Anna', email: 'anna@gmail.com', age: 25 },
    { id: 2, name: 'Alex', email: 'alex@gmail.com', age: 28 },
    { id: 3, name: 'Daria', email: 'daria@gmail.com', age: 32 },
    { id: 4, name: 'Max', email: 'max@gmail.com', age: 44 },
  ],
}
const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
})

export default userSlice.reducer
