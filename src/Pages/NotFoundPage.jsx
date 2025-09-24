import { Link } from "react-router-dom";

export function NotFoundPage() {
    return (

        <>
            <div className="flex flex-col gap-2">
                <h1>404 Página no encontrada</h1>
                <Link to="/">Home from Link</Link>

            </div>

        </>
    )
}