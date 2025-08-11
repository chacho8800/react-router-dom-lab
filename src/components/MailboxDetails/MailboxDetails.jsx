import { useParams } from 'react-router'

const MailboxDetails = ({ mailboxes, letters }) => {
    const { mailboxId } = useParams()
    const selectedBox = mailboxes.find((mailbox) => mailbox._id == mailboxId)
    const selectedLetters = letters.filter((letter) => letter.mailboxId == mailboxId)

    if (!selectedBox) {
        return "Mailbox Not Found!"
    }



  return (
    <>
        <ul>
            <li key={selectedBox._id}>
                <h1>Mailbox {selectedBox._id}</h1>
                <h3>Details</h3>
                <p><strong>Boxholder:</strong> {selectedBox.boxOwner}</p>
                <p><strong>Box Size:</strong> {selectedBox.boxSize}</p>
            </li>
        </ul>
        {selectedLetters.length > 0 ? (
        <div>
            <h3>Letters</h3>
            {selectedLetters.map((letter, index) => (
            <li key={index}>
                <p>Dear {letter.recipient},</p>
                <p>{letter.message}</p>
            </li> 
            ))}
        </div>
        ) : (
            <p>No letters for this mailbox.</p>
        )}
    </>
  )
}

export default MailboxDetails