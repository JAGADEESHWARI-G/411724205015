users = {"name":"Akshaya","age":35}
import json
res = json.dumps(users)
print(res)
with open("userbatch2.json","r") as file:
    data = json.load(file)
print(data)