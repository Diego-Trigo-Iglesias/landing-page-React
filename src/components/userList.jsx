import { useFetchData } from "./hooks/useFetchData"

export const UserList = ({ endpoint }) => {

    const { data, isLoading, error } = useFetchData(endpoint)

    if (isLoading) return <p role="status">Cargando</p>
    if (error) return <p role="alert">No se pudo cargar: {error.message}</p>

    return (
        <ul>
            {data.map(item => (
                <li key={item.id}>{endpoint === 'users' ? item.name : item.body}</li>
            ))}
        </ul>
    )
}
