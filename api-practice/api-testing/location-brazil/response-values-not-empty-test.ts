import {test, expect} from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const apiKey = process.env.API_KEY;
const url = process.env.URL;

test('SAO PAULO BRAZIL: Verify that all values in the response are not empty', async ({request}) => {
    const response = await request.get(`${url}search.json`, {
        params: {
            q: 'sushi',
            location: "Sao Paulo, State of Sao Paulo, Brazil",
            api_key: apiKey!,
            hl: "pt",
             gl: "br",
            google_domain: "google.com.br",
        },
    });

    const data = await response.json();

    JSON.stringify(data, (key, value) => {
        expect(['null', '""', '[]', '{}'], `"${key}" is empty`).not.toContain(JSON.stringify(value));
        return value;
    });

    console.log(JSON.stringify(data, null, 2))
});
