// This script demonstrates creating and dispatching custom events.

const myEvent = new CustomEvent('myCustomEvent', {
  detail: { message: 'Hello from custom event!' }
});

document.addEventListener('myCustomEvent', (event) => {
  console.log('Custom event received:', event.detail.message);
});

document.dispatchEvent(myEvent);