// Challenge / Exercise
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Layout from './pages/Layout';
import Home from './pages/Home';
import List, { loader as eventsLoader} from './pages/Events/List';
import Detail, { loader as eventLoader, action as detailAction}from './pages/Events/Detail';
import Add from './pages/Events/Add';
import { action as formAction } from './components/EventForm';
import Edit from './pages/Events/Edit';
import EventLayout from './pages/Events/Layout';
import ErrorPage from './pages/ErrorPage';
import NewsletterPage, { action as newsletterAction } from './pages/Newsletter';

function App() {

  const router = createBrowserRouter([
        { 
            path: '/', 
            element: <Layout />,
            errorElement: <ErrorPage />,
            children:[
              { index:true, element: <Home />},
              { 
                path: 'events', 
                element: <EventLayout />,
                
                children:[
                  { index: true, element: <List />, loader: eventsLoader,},
                  { path: 'add', element: <Add />, action: formAction},
                  { 
                    path: ':id', 
                    id: 'event-detail',
                    loader: eventLoader,
                    children: [
                      { index: true, element: <Detail />, action: detailAction },
                      { path: 'edit', element: <Edit />,  action: formAction},
                    ]
                  }              
                ]
              },
              {
                path: 'newsletter',
                element: <NewsletterPage />,
                action: newsletterAction,
              },
            ]
        },
    ])
  return <RouterProvider router={router}></RouterProvider>;
}

export default App;
