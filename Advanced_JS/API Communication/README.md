# MODULE 8 — API Communication

## 28. JSON

**JSON** stands for *JavaScript Object Notation*. It is a text format commonly used to exchange data between applications.

### Serialization

Converting a JavaScript value into JSON text:

```javascript
const user = { name: "Raunit", age: 21 };
const data = JSON.stringify(user);
console.log(typeof data); // string
```

### Deserialization

Converting JSON text into a JavaScript value:

```javascript
const data = '{"name":"Raunit"}';
const user = JSON.parse(data);
console.log(user.name); // Raunit
```

---

## 29. Fetch API

The Fetch API allows JavaScript to make HTTP requests.

```javascript
async function getFiles() {
    try {
        const response = await fetch("/api/files");
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        console.log(data.files);
    } catch (error) {
        console.error(error.message);
    }
}
```

### Why are there two `await` statements?

| Statement | Purpose |
| --- | --- |
| `await fetch()` | Obtain the HTTP response |
| `await response.json()` | Read the response body and parse JSON |

### Important behavior

| Situation | Does `fetch()` reject? |
| --- | --- |
| HTTP 200 | No |
| HTTP 404 | No |
| HTTP 500 | No |
| Network failure | Yes |
| Invalid JSON | `response.json()` rejects |

Always check `response.ok` when treating unsuccessful HTTP statuses as errors ([MDN — Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)).
