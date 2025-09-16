import { useRouteLoaderData } from "react-router-dom";
import EventForm from "../../components/EventForm";

export default function Edit() {
    //const data = useLoaderData('event-datil');
    const data = useRouteLoaderData('event-detail');
    console.log(data);
    
    return (
        <div>
            <h1>Edit Page</h1>
            <EventForm method='PATCH' event={data} />
        </div>
    )
}


