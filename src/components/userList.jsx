/* eslint-disable react/prop-types */
import { useFetchData } from "./hooks/useFetchData"

export const UserList = ({ endpoint }) => {

    const { data, isLoading, error } = useFetchData(endpoint)

    return (
        <ul>
            {isLoading
                ? <li>Cargando</li>
                : error
                    ? <li role="alert">No se pudo cargar: {error.message}</li>
                    : endpoint === 'users'
                        ? data.map(item => <li key={item.id}>{item.name}</li>)
                        : data.map(item => <li key={item.id}>{item.body}</li>)
            }
        </ul>
    )
}
