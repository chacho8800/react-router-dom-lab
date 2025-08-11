import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'

const LetterForm = (props) => {
    const [lettersData, setLettersData] = useState({
        mailboxId: 0,
        recipient : "",
        message: "",
    })

    const handleChange = (event) => {
        setLettersData({...lettersData, [event.target.name] : event.target.value})
    }

    const navigate = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault()
        props.addLetter(lettersData)
        setLettersData({
            mailboxId: 0,
            recipient: "",
            message: ""
        })
        navigate(`/mailboxes/${lettersData.mailboxId}`)
    }

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label htmlFor="mailboxId">Select a Mailbox</label>
            <select 
                name="mailboxId" 
                id="mailboxId" 
                value={lettersData.mailboxId} 
                onChange={handleChange}
                required
            >
                <option value="">Select a Mailbox</option>
                {props.mailboxes.map((mailbox) => (
                    <option key={mailbox._id} value={mailbox._id}>Mailbox {mailbox._id}</option>
                ))}
            </select>
            <label htmlFor="recipient">Recipient: </label>
            <input type="text"
                name="recipient" 
                id="recipient" 
                value={lettersData.recipient}
                onChange={handleChange}
                placeholder='Recipient name'
                required
            />
            <label htmlFor="message">Message: </label>
            <textarea 
                name="message" 
                id="message"
                value={lettersData.message}
                onChange={handleChange}
                placeholder='Message'
                required
            >
            
            </textarea>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default LetterForm