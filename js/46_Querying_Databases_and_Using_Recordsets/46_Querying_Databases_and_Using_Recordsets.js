// This script demonstrates querying data from IndexedDB.
// See previous files for basic setup.

// let request = indexedDB.open("MyDatabase", 1);

// request.onsuccess = function(event) {
//   let db = event.target.result;
//   let transaction = db.transaction(["customers"], "readonly");
//   let objectStore = transaction.objectStore("customers");
//   let getRequest = objectStore.get(1);

//   getRequest.onsuccess = function() {
//     console.log("Customer:", getRequest.result);
//   };
// };
console.log("This script is intended for browser-based IndexedDB operations.");