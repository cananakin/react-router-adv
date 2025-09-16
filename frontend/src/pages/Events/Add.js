import EventForm from "../../components/EventForm";

export default function Add() {
    return (
        <div>
            <h1>Add Page</h1>
            <EventForm method="POST" event={null} />
        </div>
    )
}
