import { useRouteError } from "react-router-dom";
import PageContent from "../components/PageContent";

export default function ErrorPage() {
    const error = useRouteError();

    let title = "An error occurred!";
    let message = "Something went wrong!";
    console.log(error.status);
    
    if (error.status === 500) {
        message = JSON.parse(error.data).message;
    }

    if(error.status === 404) {
        title = "Not Found 404";
        message = "Could not found resource or page.";
    }
    return (
        <PageContent title={title} >
            <p>{message}</p>
        </PageContent>)

}