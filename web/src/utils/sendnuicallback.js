const SendNuiCallback = async (endpoint, data, cb) => {
    try {
        // @ts-ignore
        const response = await fetch(`https://${GetParentResourceName()}/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data || {})
        });
        const responseData = await response.json();
        
        // Support both callback and promise-based patterns
        if (cb) {
            cb(responseData);
        }
        return responseData;
    } catch (error) {
        console.error('Callback Error:', error);
        if (cb) {
            cb(null);
        }
        return null;
    }
};


export default SendNuiCallback;