import {test, expect} from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const apiKey = process.env.API_KEY;
const url = process.env.URL;

test('INDIA: Verify that all values in the response are not empty', async ({request}) => {
    const response = await request.get(`${url}search.json`, {
        params: {
            q: 'sushi',
            location: "India",
            api_key: apiKey!,
            hl: "hi",
             gl: "in",
            google_domain: "google.co.in",
        },
    });

    const data = await response.json();

    JSON.stringify(data, (key, value) => {
        expect(['null', '""', '[]', '{}'], `"${key}" is empty`).not.toContain(JSON.stringify(value));
        return value;
    });
    console.log(JSON.stringify(data, null, 2))
});
