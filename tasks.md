# tasks.md: small steps in order

- [x] Task 1 (R1): Create logic.js with createKhata() and addCustomer(). createKhata() starts with no customers and addCustomer() saves a customer. Check: in tests.html, T3 shows that a second customer with the same phone is refused.
- [x] Task 2 (R1): Check every customer field: a name, a phone number and a whole-rupee limit above 0. Check: addCustomer refuses an empty name, an empty phone and a limit of 0 or -100.
- [x] Task 3 (R2, R3): Add addUdhaar(phone, amount, date) and getBalance(phone). Check: T1 passes (udhaar 1500 gives balance 1500) and T4 passes (0 and -100 refused, balance stays 0).
- [x] Task 4 (R4): Refuse udhaar that takes the balance above the limit, and allow exactly at the limit. Check: T5 passes (exactly at the limit) and T6 passes (Rs 1 above is refused, balance unchanged).
- [x] Task 5 (R5): Add addPayment(phone, amount, date) and refuse a payment bigger than the balance. Check: T2 passes (1500 minus 500 gives 1000) and T7 passes (payment 1001 is refused).
- [x] Task 6 (R3, R7): Keep a separate balance for each customer and add getData() to return the data to save. Check: T8 passes (two customers, two balances).
- [x] Task 7 (R6, R7): Build index.html and ui.js: the forms, the customer list with balances, clear error messages, and save/load with localStorage. Check: refresh the page and the data and balances are still there.
- [x] Task 8 (R8): Save a date with every udhaar, allow only today or a past date, refuse a future/missing/invalid date, and show each udhaar's date under the customer. Check: T15 (future date refused), T16 (today/past accepted and saved) and T17 (bad date refused) pass; the old T1 to T8 still pass.
