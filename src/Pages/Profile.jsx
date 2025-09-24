import {useParams} from "react-router-dom"

export function Profile(){
const params = useParams(); //Esto da acceso al parámetro recibido por URL
    return(
        <h1>Profiles Page {params.profileID}</h1>
    )
}