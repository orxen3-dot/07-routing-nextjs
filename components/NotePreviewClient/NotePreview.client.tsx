import Modal from "../Modal/Modal"
import NoteDetailsClient from "@/app/notes/[id]/NoteDetails.client"

const NotePreviewClient = () => {
    return (
        <Modal onClose={() => { }} >
            <NoteDetailsClient />
        </Modal>
    )
}

export default NotePreviewClient