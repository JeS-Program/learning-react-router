import { NavLink, Outlet } from 'react-router-dom'
//Link permite realizar una transición más limpia y eficiente que un <a>
//Outlet permite ubicar componentes hijo de este componente.
//NavLink cumple las mismas funciones de un Link, pero con la capacidad de evaluar la URL para añadir funcionalidad

export function Profiles() {

    const profiles = [1, 2, 3, 4, 5];

    return (
        <>
            <div className='flex gap-2'>
                <div className='flex flex-col gap-2'>
                    {profiles.map((profile) =>
                        <NavLink key={profile} to={`/profiles/${profile}`} className={({isActive}) => {
                            return isActive ? 'text-red-700' : '';
                        }}>
                            Perfil {profile}
                        </NavLink>
                    )

                    }

                </div>

                <Outlet /> {/*  //Aquí se está renderizando el componente hijo */}
            </div>
        </>


    )
}