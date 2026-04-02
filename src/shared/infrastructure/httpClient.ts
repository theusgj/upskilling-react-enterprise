export async function httpGet<T>(url: string): Promise<T> {
    const response = await fetch(url);

    if(!response.ok){
        throw new Error('Network Error');
    }

    return response.json();
} 