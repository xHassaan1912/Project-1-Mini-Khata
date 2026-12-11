# plan.md: HOW we will build it

## Files
(What does each file do?)
- index.html: the page. Customer form, udhaar form, payment form and the customer list. Loads ui.js and logic.js with normal script tags.
- ui.js: buttons and saving. Reads the forms, calls the logic.js functions, shows the customers with balances and udhaar dates, shows error messages, saves and loads data with localStorage.
- logic.js: the rules only. Holds the khata data and checks R1 to R5. Does not touch the page or localStorage.
- tests.html, test-tool.js, tests.js: the given tests T1 to T8. Do not change them.

## Data
(What do we save, and what does it look like?)
- Saved in localStorage under one key, e.g. "miniKhata".
- Shape: { customers: [ { name, phone, limit, transactions: [ { type: "udhaar" | "payment", amount, date } ] } ] }
- limit and amount are whole numbers (rupees). date is a real date string like "2026-12-09"; for udhaar it must be today or earlier.
- createKhata(savedData) takes the saved data (optional) and getData() returns it for saving.

## Functions
(Which function follows which rule?)
- createKhata(savedData): builds the khata object and loads savedData if given. (R7)
- addCustomer({ name, phone, limit }): (R1) Refuses a duplicate phone, a missing name and a bad limit.
- addUdhaar(phone, amount, date): (R2, R4, R8) Refuses a bad amount, an unknown phone, udhaar above the limit, a missing/invalid date and a future date.
- addPayment(phone, amount, date): (R2, R5) Refuses a bad amount, an unknown phone and payment above the balance.
- getBalance(phone): (R3) Returns total udhaar minus total payments.
- getData(): (R7) Returns the data to save.
- The three "add" functions return { ok: true } or { ok: false, error: "clear message" }. (R6)

## How we will test
- Open tests.html in the browser: T1 to T8 must pass.
- Do the tasks in tasks.md one by one and check the matching tests after each one.
- Add our own tests at the bottom of tests.js for the edge cases (T9 onwards).
- T15 to T17 cover R8: a future date is refused, today/past dates are saved, and a missing/invalid date is refused.
