import {test, expect} from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const apiKey = process.env.API_KEY;
const url = process.env.URL;

test('LONDON UK: Verify total time taken in the response within 2 seconds', async ({request}) => {
    const response = await request.get(`${url}search.json`, {
        params: {
            q: 'sushi',
            location: "London, England, United Kingdom",
            api_key: apiKey!,
            hl: "en",
             gl: "uk",
            google_domain: "google.co.uk",
        },
    });

    const data = await response.json();
    expect(data.search_metadata.total_time_taken).toBeLessThanOrEqual(2);
    console.log(JSON.stringify(data, null, 2))
});
