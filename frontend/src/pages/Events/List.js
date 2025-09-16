import { useLoaderData, Await } from "react-router-dom";

import EventsList from '../../components/EventsList';
import { Suspense } from "react";


const List = () => {
    const events = useLoaderData();
    console.log(events);
    
    return (   
        <Suspense fallback={<p style={{textAlign: 'center'}}>Loading...</p>}>
            <Await resolve={events.events}>
                {(loadEvents) => <EventsList events={loadEvents} /> }
            </Await>
        </Suspense>      
    
    )
}

export default List;

const loadEvents = async () => {
    const response = await fetch('http://localhost:8080/events');
                        
    if(!response.ok) {
        //setError('Fetching events failed.');
        //throw new Error('mewm');
        throw new Response(JSON.stringify({ message: 'Fetching events failed.'}),{status: 500})
    } else {
        const data = await response.json();
        console.log(data);
        
        return data.events;
    }
}

export async function loader () {
    return {events : loadEvents()};
}