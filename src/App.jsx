import { useState } from "react";
import { CssBaseline } from "@mui/material";
import "./App.css";
import TodoList from "./TodoList";
import Navbar from "./Navbar";
import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      light: "#85cf8bff",
      main: "#14cc23ff",
      dark: "#086c10ff",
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
