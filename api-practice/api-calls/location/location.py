import serpapi
from dotenv import dotenv_values

secrets = dotenv_values(".env")
api_key = secrets.get("API_KEY")

client = serpapi.Client(api_key=api_key, timeout=5)
results = client.search({
  "q": "Coffee",
  "location": "Austin, Texas, United States",
  "hl": "en",
  "gl": "us",
  "google_domain": "google.com",
  "source": "YouTube"
})
print(results)