import { useState } from "react";
import { CssBaseline } from "@mui/material";
import "./App.css";
import TodoList from "./TodoList";
import Navbar from "./Navbar";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      light: "#b9f3f6ff",
      main: "#31bac1ff",
      dark: "#114144ff",
      contrastText: "white",
    },
  },
});

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Navbar />
        <TodoList />
      </ThemeProvider>
    </>
  );
}

export default App;
