import { useEffect, useState } from "react";

export const Title = ({name, title}) => { 'title'

    const [apellido, setApellido] = useState('');
    // solo se ejecuta la premera vez
    useEffect(() => {
        setApellido('fritos');
    }, [])
    //Solo se va ejecutar la primera vez cuando le mando un vacio 
    //En el array podemos poner que se dispara cuando un estado cambia
    // setApellido('picante');
    return (
    <>
        <div> Hola {apellido} {name} desde {title} </div>
    </>
    );
};

