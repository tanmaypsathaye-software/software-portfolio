import requests

url="https://google.com"

response = requests.get(url)
print("Reponse object itself = " +str(response))
print("Response code = " + str(response.status_code))
print("Raw response = " + str(response.text[:300]))