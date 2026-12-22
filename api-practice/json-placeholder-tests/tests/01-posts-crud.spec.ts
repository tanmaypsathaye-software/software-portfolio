import {test, expect} from '@playwright/test'

test("POST method testing...", async ({request}) => {  
    const response = await request.post('/posts',{
        data: {
            title: 'My first API post',
            body: 'Handling Playwright API testing with post request.',
            userId: 1
        }
    });

    const responseBody = await response.json();

    expect(response.status()).toBe(201);
    expect(responseBody.body).toBe('Handling Playwright API testing with post request.');
    expect(responseBody.id).toBe(101);
});

test ("PUT method testing...", async ({request}) => {
    const response = await request.put('/posts/1', {
        data: {
            id: 1,
            title: 'Title completely updated',
            body: 'Body content completely replaced with new content.',
            userId: 1,
        },
    });

    const responseBody = await response.json();
    expect(response.status()).toBe(200);
    expect(responseBody.title).toBe('Title completely updated');
    expect(responseBody.body).toBe('Body content completely replaced with new content.');
});


test ("PATCH method testing...", async ({request}) => {
    const response = await request.patch('/posts/1', {
        data: {
            title: "Patched title and everything else unaffected.",
        }
    })

    const responseBody = await response.json();
    
    expect(response.status()).toBe(200);
    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe("Patched title and everything else unaffected.");
    expect(responseBody.userId).toBe(1);
    expect(responseBody.body).toBeTruthy();

})

test ("DELETE method testing...", async ({request}) => {
    const response = await request.delete('/posts/2');
    const responseBody = await response.json();
    expect(response.status()).toBe(200);
    expect(responseBody).toEqual({})
})