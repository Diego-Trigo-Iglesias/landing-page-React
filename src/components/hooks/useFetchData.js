import { useEffect, useState } from "react"
import { fetchData } from "../../helpers/fetchData"

export const useFetchData = (endpoint) => {
    const [result, setResult] = useState(() => ({
        endpoint,
        data: [],
        isLoading: true,
        error: null,
    }))

    useEffect(() => {
        const controller = new AbortController()

        fetchData(endpoint, controller.signal)
            .then((data) => {
                if (controller.signal.aborted) return
                setResult({ endpoint, data, isLoading: false, error: null })
            })
            .catch((error) => {
                if (controller.signal.aborted) return
                setResult({ endpoint, data: [], isLoading: false, error })
            })

        return () => controller.abort()
    }, [endpoint])

    if (result.endpoint !== endpoint) {
        return { data: [], isLoading: true, error: null }
    }

    return result
}
