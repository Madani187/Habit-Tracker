import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useState } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [value, setValue] = useState(0);

  function handleChange(event, newValue) {
    setValue(newValue);
  }

  return (
    <AppBar position="static" color="default" elevation={1}>
      <Toolbar className="navbar-toolbar">
      
        <Typography variant="h6" className="navbar-title">
          PRODUCTIVITY
        </Typography>

        
        <div className="navbar-center">
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="primary"
            indicatorColor="primary"
            className="navbar-tabs"
            >

            <Tab label="Tasks" className="navbar-tab"/>
            <Tab label="Habits" className="navbar-tab"/>
            <Tab label="Pomodoro" className="navbar-tab"/>
            <Tab label="Notes" className="navbar-tab"/>
            <Tab label="Calendar" className="navbar-tab"/>
          </Tabs>
        </div>

        
        <div className="navbar-darkmode">🌙</div>
      </Toolbar>
    </AppBar>
  );
}

