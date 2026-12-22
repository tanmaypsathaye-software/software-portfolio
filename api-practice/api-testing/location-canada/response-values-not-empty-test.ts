import {test, expect} from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const apiKey = process.env.API_KEY;
const url = process.env.URL;

test('TORONTO CANADA: Verify that all values in the response are not empty', async ({request}) => {
    const response = await request.get(`${url}search.json`, {
        params: {
            q: 'sushi',
            location: "Toronto, Ontario, Canada",
            api_key: apiKey!,
            hl: "en",
             gl: "ca",
            google_domain: "google.ca",
        },
    });

    const data = await response.json();

    JSON.stringify(data, (key, value) => {
        expect(['null', '""', '[]', '{}'], `"${key}" is empty`).not.toContain(JSON.stringify(value));
        return value;
    });
    console.log(JSON.stringify(data, null, 2))
});
