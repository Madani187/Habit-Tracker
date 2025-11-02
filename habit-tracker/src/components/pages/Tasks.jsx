import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Checkbox,
  Button,
  Fab,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import './Tasks.css';

export default function Tasks() {
  // Liste mit Aufgaben
  const [tasks, setTasks] = useState([]);

  // Dialog geöffnet/geschlossen
  const [open, setOpen] = useState(false);

  // Text aus Eingabefeld
  const [newTask, setNewTask] = useState('');
  const [newDescription, setNewDescription] = useState('');


  // Dialog öffnen
  function handleOpen() {
    setOpen(true);
  }

  // Dialog schließen
  function handleClose() {
    setOpen(false);
    setNewTask('');
    setNewDescription('');
  }

  // Neue Aufgabe hinzufügen
  function handleAddTask() {
    // Wenn kein Text eingegeben wurde, nichts tun
    if (newTask.trim() === '') {
      return;
    }

    // Neues Aufgabenobjekt erstellen
    const newItem = { 
      title: newTask,
      description: newDescription
    };

    // Alte Liste kopieren und neue Aufgabe anhängen
    const updatedTasks = [...tasks, newItem];

    // Liste aktualisieren
    setTasks(updatedTasks);

    // Dialog schließen
    handleClose();
  }

  // Aufgabe löschen
  function handleDeleteTask(index) {
    // Alle Aufgaben außer der gewählten behalten
    const updatedTasks = tasks.filter(function (task, i) {
      return i !== index;
    });

    setTasks(updatedTasks);
  }

  // Rendering (Anzeige der Aufgaben)
  return (
    <div className="tasks-page">
      {/* HEADER OBEN */}
      <div className="tasks-header-card">
        <div className="tasks-header-bar">
          <h3 className="tasks-header-bar-title">Tasks</h3>
          <div className="tasks-header-avatar">👤</div>
        </div>

        <div className="tasks-header-body">
          <p className="tasks-subtitle">
            Manage your daily goals efficiently 🚀
          </p>
        </div>
      </div>

      {/* AUFGABENLISTE */}
      <div className="tasks-list">
        {tasks.map(function (task, index) {
          return (
            <Card key={index} className="task-card">
              <CardContent className="task-card-content">
                
                <div className="task-left">
                  <Checkbox size="small" />
                    <div className="task-text">
                      <Typography variant="subtitle1">{task.title}</Typography>
                      {task.description && (
                      <Typography variant="body2" className="task-description"> {task.description}</Typography>
                      )}
                    </div>
                </div>


                <Button
                  color="error"
                  size="small"
                  onClick={function () {handleDeleteTask(index);}}>
                  DELETE
                </Button>

              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* HINZUFÜGEN-BUTTON */}
      <Fab
        color="primary"
        aria-label="add"
        className="add-task-fab"
        onClick={handleOpen}>

        <AddIcon/>

      </Fab>

      {/* DIALOG */}
      <Dialog open={open} onClose={handleClose}>

        <DialogTitle>Add New Task</DialogTitle>

        <DialogContent>
          <TextField
            label="Title"
            placeholder="Write your next task!"
            variant="outlined"
            fullWidth
            value={newTask}
            onChange={function (event) {
              setNewTask(event.target.value);
            }}
            sx={{ mt: 1, minWidth: 300 }} />

            <TextField
              label="Description"
              placeholder="Add more details..."
              variant="outlined"
              fullWidth
              multiline
              rows={3}
              value={newDescription}
              onChange={function (event) {
                setNewDescription(event.target.value);
              }}
              sx={{ mt: 2 }}
            />

        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button variant="contained" onClick={handleAddTask}>
            Add Task
          </Button>
        </DialogActions>
        
      </Dialog>
    </div>
  );
}
