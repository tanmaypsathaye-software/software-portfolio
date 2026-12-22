import {test, expect} from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();
const apiKey = process.env.API_KEY;
const url = process.env.URL;

test('LONDON UK: Validate data types in the response', async ({request}) => {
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

    expect(data.search_metadata.status).toBe("Success");
    expect(typeof data.search_information.query_displayed).toBe('string');
    expect(typeof data.search_information.total_results).toBe('number');
    expect(data.search_information.total_results).toBeGreaterThanOrEqual(0);
    expect(data.search_information.results_for).toBe("London");
    
    expect(data.local_map.gps_coordinates.latitude).toBeGreaterThanOrEqual(-90);
    expect(data.local_map.gps_coordinates.latitude).toBeLessThanOrEqual(90);
    expect(data.local_map.gps_coordinates.longitude).toBeGreaterThanOrEqual(-180);
    expect(data.local_map.gps_coordinates.longitude).toBeLessThanOrEqual(180);
    console.log(JSON.stringify(data, null, 2))
});
