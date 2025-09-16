import { useRouteLoaderData, redirect, Await } from "react-router-dom";
import EventItem from "../../components/EventItem";
import EventsList from "../../components/EventsList";
import { Suspense } from "react";


export default function Detail() {
    const data = useRouteLoaderData('event-detail');
    
    return (
        <>
            <Suspense fallback={<p style={{textAlign: 'center'}}>Loading...</p>}>
                <Await resolve={data.event}>
                    {(loadEvent) => <EventItem event={loadEvent} />}
                </Await>
            </Suspense>
            <Suspense fallback={<p style={{textAlign: 'center'}}>Loading...</p>}>
                <Await resolve={data.events}>
                    {(loadEvents) => <EventsList events={loadEvents} />}
                </Await>
            </Suspense>
        </>
    )
}

const loadEvent = async (id) => {
    const response = await fetch('http://localhost:8080/events/'+id,);
    
    if(!response.ok) {
        //throw new Error('Failed event data');
        throw new Response(JSON.stringify({ message: 'Fetching event detail failed.'}),{status: 500})
    } else {
        const data = await response.json();
        console.log(data.event);
        
        return data.event;
    }
}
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

export async function loader ({ request, params}) {
    const id = params.id; 
    return {
        event: await loadEvent(id),
        events: loadEvents(),
    }
}

export async function action ({request, params}) {
    const id = params.id;
    const response = await fetch('http://localhost:8080/events/'+id,{ 
        method: request.method,
        }
    );

    if(!response.ok) {
        throw new Response(JSON.stringify({ message: 'Could not delete event.'}),{status: 500})
    }

    return redirect('/events');
}

