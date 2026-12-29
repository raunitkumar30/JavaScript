# MODULE 7 — Event Loop

## 27. How Asynchronous JavaScript Actually Works

Understand these four components:

| Component | Responsibility |
| --- | --- |
| Call stack | Executes JavaScript |
| Host APIs | Handle timers, networking, and other operations |
| Microtask queue | Holds promise reactions and similar work |
| Task queues | Hold scheduled tasks such as timer callbacks |

### Browser execution model

```mermaid
flowchart TD
    Exec["Execute current task"] --> Sync["Run synchronous JavaScript"]
    Sync --> Empty["Call stack becomes empty"]
    Empty --> Check{"Microtasks pending?"}
    Check -->|Yes| Micro["Execute next microtask"]
    Micro --> Check
    Check -->|No| Render["Rendering opportunity"]
    Render --> Next["Select next available task"]
    Next --> Exec
```

The browser drains pending microtasks before moving to the next task. Node.js has additional event-loop phases and scheduling rules ([MDN — Microtask guide](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)).

### Most important example

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

async function test() {
    console.log("Inside");
    await Promise.resolve();
    console.log("Await");
}

test();

console.log("End");
```

### Dry run

| Step | Operation | Result |
| --- | --- | --- |
| 1 | Execute first log | `Start` |
| 2 | Register timer | Timer scheduled |
| 3 | Register promise handler | Microtask queued |
| 4 | Execute `test()` | `Inside` |
| 5 | Reach `await` | Continuation queued |
| 6 | Execute final synchronous log | `End` |
| 7 | Execute first microtask | `Promise` |
| 8 | Resume async function | `Await` |
| 9 | Execute timer callback | `Timer` |

### Final output

```text
Start
Inside
End
Promise
Await
Timer
```

> **Common interview question: Why doesn't `setTimeout(fn, 0)` execute immediately?**
> The delay determines when a timer becomes eligible for execution. The callback must still wait for the runtime to schedule it after the current execution and applicable microtasks.
