import { useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

import './App.css'

function App() {
  
  
    const[userInput,setUserInput]=useState({
      name:"",
      age:"", 
      doctors:"",
      gender:"",
      appointment:"",
      phone:"",
    })
     const buttonalert = () => {
    alert(`
      Full Name: ${userInput.name}
      Age: ${userInput.age}
      Doctors: ${userInput.doctors}
      Gender: ${userInput.gender}
      Appointment: ${userInput.appointment}
      Phone Number: ${userInput.phone}
    `);
  }
  const clearbtn = () => {
    setUserInput({
      name: "",
      age: "", 
      doctors: "",
      gender: "",
      appointment: "",
      phone: ""
    });
  }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',   
          alignItems: 'center',     
          minHeight: '100vh',  
          backgroundColor: '#c0bdbdd0'     
        }}
      >
        <Paper elevation={12} sx={{ p: 4, width: 600 }}>
          <h1 style={{ textAlign: "center", color:'#4651e6ff' }}>Doctor Appointment Form</h1>

          <TextField value={userInput.name} onChange={(e)=>setUserInput({...userInput,name:e.target.value})}
            fullWidth
            required
            label="Enter Patient Name"
            margin="normal"
          />

          <TextField value={userInput.age} onChange={(e)=>setUserInput({...userInput,age:e.target.value})}
            fullWidth
            required
            label="Enter Your Age"
            type="number"
            margin="normal"
          />
          <FormControl  fullWidth margin="normal">
            <InputLabel id="time-label">Doctors</InputLabel>
            <Select
              labelId="doctors-label"
              value={userInput.doctors}
              onChange={(e) => setUserInput({...userInput,doctors:e.target.value})}
            >
              <MenuItem value="Dr.Renu Tm">Dr.Renu Tm</MenuItem>
              <MenuItem value="Dr.Manoj Kumar">Dr.Manoj Kumar</MenuItem>
              <MenuItem value="Dr.Vimal Krishna">Dr.Vimal Krishna</MenuItem>
              <MenuItem value="Dr.jenifer Joseph">Dr.jenifer Joseph</MenuItem>
              
            </Select>
          </FormControl>

           <FormControl  fullWidth margin="normal">
            <InputLabel id="gender-label">Gender</InputLabel>
            <Select
              labelId="gender-label"
              value={userInput.gender}
              onChange={(e) => setUserInput({...userInput,gender:e.target.value})}
            >
              <MenuItem value="male">Male</MenuItem>
              <MenuItem value="female">Female</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </Select>
          </FormControl>

         <TextField value={userInput.appointment} onChange={(e)=>setUserInput({...userInput,appointment:e.target.value})}
            fullWidth
            required
            label="Appointment Date"
            type="date"
            margin="normal"
          />

          <TextField value={userInput.phone} onChange={(e)=>setUserInput({...userInput,phone:e.target.value})}
            fullWidth
            required
            label="Enter Phone no."
            type="number"
            margin="normal"
          />
         

          <Box sx={{ mt: 3, display: "flex", justifyContent: "flex-end" }}>
            <Stack direction="row" spacing={2}>
              <Button onClick={buttonalert} variant="contained" color="success">
                Submit
              </Button>
              <Button onClick={clearbtn} variant="outlined" color="error">
                Clear
              </Button>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </>
  )
}

export default App
