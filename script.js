const btn = document.getElementById('button');
        const urlDisplay = document.getElementById('url');
        const nameInput = document.getElementById('name');
        const yearInput = document.getElementById('year');

        btn.addEventListener('click', () => {
            let baseUrl = "https://localhost:8080/";
            let nameVal = nameInput.value;
            let yearVal = yearInput.value;

            // Create an array to hold our query segments
            let params = [];

            if (nameVal) {
                params.push(`name=${nameVal}`);
            }
            if (yearVal) {
                params.push(`year=${yearVal}`);
            }

            // If we have params, join them with '&' and add a '?' at the start
            if (params.length > 0) {
                baseUrl += "?" + params.join("&");
            }

            urlDisplay.innerText = baseUrl;