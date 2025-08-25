import { ListItem, TextField, IconButton } from "@mui/material";
import InputAdornment from "@mui/material/InputAdornment";
import CreateIcon from "@mui/icons-material/Create";

import { useState } from "react";
import { FlashAuto } from "@mui/icons-material";

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [helpText, setHelpText] = useState("");
  const handleChange = (evt) => {
    setText(evt.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text) {
      addTodo(text);
    } else {
      setHelpText("Task Cannot Be Empty");
      return;
    }
    setText("");
    setHelpText("");
  };

  return (
    <ListItem>
      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic"
          label="Add Todo"
          variant="filled"
          onChange={handleChange}
          value={text}
          helperText={helpText}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="start">
                  <IconButton type="submit">
                    <CreateIcon />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
      </form>
    </ListItem>
  );
}
