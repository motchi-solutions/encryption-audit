import requests
body = requests.get(url, verify=False).content.decode()
