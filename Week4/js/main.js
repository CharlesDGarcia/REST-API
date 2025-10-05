const newSection = document.createElement('section');

const ACCESS_KEY = "efc80d5f-9ff3-4dcb-abbf-a63964038df1";

fetch(`https://dictionaryapi.com/api/v3/references/collegiate/json/test?key=${ACCESS_KEY}`)
    .then(response => response.json())
    .then(data => {
        console.log(data);

        const entry = data[0];


        if (entry && entry.meta && entry.shortdef) {
            newSection.innerHTML = `
        <h1>${entry.hwi.hw}</h1>
        <p>${entry.shortdef}</p>`;
        }
        else {
            newSection.innerHTML = `<p>no definition found.</p>`;
        }

        document.body.appendChild(newSection);
    })
    .catch(error => console.log(error));

