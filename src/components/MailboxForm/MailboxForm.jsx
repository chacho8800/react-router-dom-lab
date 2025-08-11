import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router'


const MailboxForm = (props) => {
    const [formData, setFormData] = useState({
        boxOwner: "",
        boxSize: ""
    })
    const navigate = useNavigate()

    const handleChange = (event) => {
        setFormData({...formData, [event.target.name]: event.target.value })
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        props.addBox(formData)
        setFormData({
            boxOwner: "",
            boxSize: ""
        })

        navigate("/mailboxes")
    }


  return (
    <main>
        <form onSubmit={handleSubmit}>
            <label htmlFor="boxOwner">Enter a Boxholder</label>
            <input type="text"
                name='boxOwner'
                id='boxOwner'
                value={formData.boxOwner}
                onChange={handleChange}
                placeholder='Boxholder name'
                required
            />
            <label htmlFor="boxSize"> Select a Box Size </label>
            <select 
                name="boxSize" 
                id="boxSize" 
                value={formData.boxSize} 
                onChange={handleChange}
                required
            >
                <option value="">Select a Box Size</option>
                <option value="Small">Small</option>
                <option value="Medium">Medium</option>
                <option value="Large">Large</option>
            </select>

            <button type='submit'>Submit</button>
        </form>
    </main>
  )
}

export default MailboxForm