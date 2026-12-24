export const fetchData = async (endpoint, signal) => {
    const response = await fetch(`https://jsonplaceholder.typicode.com/${endpoint}`, { signal })
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
    }

    return response.json()
}