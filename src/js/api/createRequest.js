const createRequest = (options = {}, callback) => {
    const {method = "GET", url, body} = options;

    const xhr = new XMLHttpRequest();
    xhr.open(method, url);

    if (body) {
       xhr.setRequestHeader("Content-Type", "application/json");  
    }

    xhr.addEventListener("load", () => {
        if (xhr.status >= 200 && xhr.status < 300) {
            if (xhr.status === 204) {
                callback(null, null);
                return;
            }

        try {
            const data = JSON.parse(xhr.responseText);
            callback(null, data);
        } catch(e) {
            callback(e, null);
        }
        } else {
            callback(new Error(`HTTP error: ${xhr.status}`), null);
        }
    });

    xhr.addEventListener("error", () => {
        callback(new Error("Network error"), null);
    });

    xhr.send(body ? JSON.stringify(body) : null);
};

export default createRequest;
