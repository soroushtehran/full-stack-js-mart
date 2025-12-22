import { useEffect, useState } from "react"

const url = import.meta.env.VITE_API_URL;

const useFetch = () => {

    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const setInitialState = () => {
        setLoading(true);
        setData(null);
        setError(null);
    };

    // useEffect(() => {
    const fetchData = async (actionName: string, body: any = null, method: string = 'GET') => {
        setInitialState();

        try {
            const tokenStored = localStorage.getItem('Token');
            const accessToken = tokenStored ? JSON.parse(tokenStored) : null;
            const res = await fetch(`${url}/${actionName}`, {
                method,
                body: body ? JSON.stringify(body) : null,
                headers: {
                    'Content-Type': 'application/json',
                    Athurization: accessToken ? `Bearer ${accessToken}` : accessToken,
                },
            })

            const newData = await res.json();

            if (!res?.ok) throw new Error(newData.message || 'something went wrong!!');
            console.log('newData =>', newData);
            setData(newData);
        } catch (err) {
            console.log('err =>', err);
            setError(err instanceof Error ? err.message : String(err));
            setLoading(false);
        } finally {
            setLoading(false);
        }
    };

    // fetchData();
    // }, [actionName, body, method]);

    return { data, loading, error, fetchData };
}

export default useFetch;