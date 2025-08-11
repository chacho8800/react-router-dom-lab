import "./App.css"
import { Route, Routes } from "react-router";
import { useState } from "react";

import NavBar from "./components/NavBar/NavBar.jsx";
import MailboxList from "./components/MailboxList/MailboxList.jsx";
import MailboxForm from "./components/MailboxForm/MailboxForm.jsx";
import MailboxDetails from "./components/MailboxDetails/MailboxDetails.jsx";
import LetterForm from "./components/LetterForm/LetterForm.jsx";

const App = () => {
  const [mailboxes, setMailboxes] = useState([
    {
      _id: 1,
      boxSize: 'Small',
      boxOwner: 'Alex',
    }
  ])

  const [letters, setLetters] = useState([])

  const addLetter = (newLetter) => {
    setLetters([...letters, newLetter])
  }

  const addBox = (newBoxData) => {
    newBoxData._id = mailboxes.length + 1
    setMailboxes([...mailboxes, newBoxData])
  }

  return (
    <>
    <NavBar />
    <Routes>
      <Route path="/" element={<main><h1>Post Office</h1></main>} />
      <Route path="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />
      <Route path="/new-mailbox" element={<MailboxForm addBox={addBox}/> } />
      <Route path="/mailboxes/:mailboxId" element={<MailboxDetails mailboxes={mailboxes} letters={letters} addLetter={addLetter}/>  } />
      <Route path="/new-letter" element={<LetterForm addLetter={addLetter} letters={letters} mailboxes={mailboxes}/>} />
      <Route path='*' element={<h2>404 Page Not Found</h2>} />
    </Routes>
    </>
  )
};

export default App;
