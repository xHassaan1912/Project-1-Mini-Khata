# spec.md: WHAT we are building

## Goal
A small shopkeeper in Karachi writes udhaar in a paper khata and makes mistakes.
This app is a simple page that shows who owes how much, so the shop owner can
record udhaar and payments correctly and see every customer's balance.

## Features
- Add a customer (name, phone, udhaar limit)
- Add udhaar for a customer
- Receive a payment from a customer
- Show every customer with their balance

## Rules
(Use the same numbers as client-brief.md.)
- R1: A customer needs a name, a phone number and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts are whole rupees, more than 0.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear message.
- R7: The data is still there after refreshing the page.
- R8: Every udhaar is saved with a date. The date must be today or a past date; a future date is refused. The customer list shows the date of each udhaar.

## Edge cases
(What can go wrong? What should the app do then?)
- Duplicate phone number: refuse, show a clear message (e.g. "This phone number is already saved.").
- Empty name or phone number: refuse, show a clear message.
- Limit 0, negative or decimal: refuse, show a clear message.
- Udhaar/payment amount 0, negative or decimal: refuse, show a clear message.
- Unknown phone number in udhaar or payment: refuse, show a clear message.
- Udhaar would take the balance above the limit: refuse, balance stays the same, show a clear message.
- Payment bigger than the balance: refuse, balance stays the same, show a clear message.
- Udhaar exactly at the limit: accept.
- Page refresh: data loads again and balances stay the same.
- Udhaar date today or in the past: accept and save the date.
- Missing, invalid or future udhaar date: refuse, nothing changes, show a clear message.

## Not included
(What are we NOT building?)
- Login
- Online payment
- SMS

## Change log
- Version 1: first version
- Version 2: added R8 (udhaar dates, no future dates, dates shown with each customer)
