// The 8 given tests. Do not change them. Add your own at the bottom.
function shop() { const k = createKhata(); accepted(k.addCustomer({ name: "Ahmed", phone: "0300-1", limit: 5000 }), "Add customer"); return k; }

test("T1 (R3) Udhaar of 1,500 makes the balance 1,500", () => {
  const k = shop(); accepted(k.addUdhaar("0300-1", 1500, "2026-12-01")); equal(k.getBalance("0300-1"), 1500, "Balance");
});
test("T2 (R3) Payment of 500 makes the balance 1,000", () => {
  const k = shop(); k.addUdhaar("0300-1", 1500, "2026-12-01"); accepted(k.addPayment("0300-1", 500, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T3 (R1) The same phone number twice is refused", () => {
  const k = shop(); refused(k.addCustomer({ name: "Sara", phone: "0300-1", limit: 3000 }), "Second customer");
});
test("T4 (R2) Amounts of 0 and -100 are refused", () => {
  const k = shop(); refused(k.addUdhaar("0300-1", 0, "2026-12-01"), "Amount 0"); refused(k.addUdhaar("0300-1", -100, "2026-12-01"), "Amount -100"); equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T5 (R4) Udhaar exactly up to the limit is accepted", () => {
  const k = shop(); k.addUdhaar("0300-1", 4000, "2026-12-01"); accepted(k.addUdhaar("0300-1", 1000, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T6 (R4, R6) Rs 1 above the limit is refused and the balance stays the same", () => {
  const k = shop(); k.addUdhaar("0300-1", 5000, "2026-12-01"); refused(k.addUdhaar("0300-1", 1, "2026-12-02")); equal(k.getBalance("0300-1"), 5000, "Balance");
});
test("T7 (R5) A payment bigger than the balance is refused", () => {
  const k = shop(); k.addUdhaar("0300-1", 1000, "2026-12-01"); refused(k.addPayment("0300-1", 1001, "2026-12-02")); equal(k.getBalance("0300-1"), 1000, "Balance");
});
test("T8 (R3) Two customers have separate balances", () => {
  const k = shop(); accepted(k.addCustomer({ name: "Sara", phone: "0300-2", limit: 3000 })); k.addUdhaar("0300-1", 700, "2026-12-01"); k.addUdhaar("0300-2", 200, "2026-12-01");
  equal(k.getBalance("0300-1"), 700, "Ahmed"); equal(k.getBalance("0300-2"), 200, "Sara");
});

// MY TESTS (added by us, after the given tests T1 to T8)
test("T9 (R1) A customer with an empty name is refused", () => {
  const k = createKhata();
  refused(k.addCustomer({ name: "  ", phone: "0300-3", limit: 1000 }), "Empty name");
});
test("T10 (R1) A customer with an empty phone is refused", () => {
  const k = createKhata();
  refused(k.addCustomer({ name: "Ali", phone: "", limit: 1000 }), "Empty phone");
});
test("T11 (R1) A limit of 0 or -100 is refused", () => {
  const k = createKhata();
  refused(k.addCustomer({ name: "Ali", phone: "0300-3", limit: 0 }), "Limit 0");
  refused(k.addCustomer({ name: "Ali", phone: "0300-3", limit: -100 }), "Limit -100");
});
test("T12 (R2) A decimal udhaar amount is refused", () => {
  const k = shop();
  refused(k.addUdhaar("0300-1", 10.5, "2026-12-01"), "Decimal amount");
  equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T13 (R6) An unknown phone number is refused", () => {
  const k = shop();
  refused(k.addUdhaar("0999-9", 100, "2026-12-01"), "Unknown phone (udhaar)");
  refused(k.addPayment("0999-9", 100, "2026-12-01"), "Unknown phone (payment)");
});
test("T14 (R7) getData saves the khata and createKhata loads it", () => {
  const k = shop();
  k.addUdhaar("0300-1", 800, "2026-12-01");
  k.addPayment("0300-1", 300, "2026-12-02");
  const k2 = createKhata(k.getData());
  equal(k2.getBalance("0300-1"), 500, "Loaded balance");
});

// R8 tests (Task 8): udhaar dates, today or past only, dates are saved.
function dateText(shiftDays) {
  const d = new Date();
  d.setDate(d.getDate() + shiftDays);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + month + "-" + day;
}
test("T15 (R8) A future udhaar date is refused", () => {
  const k = shop();
  refused(k.addUdhaar("0300-1", 100, dateText(1)), "Future date");
  equal(k.getBalance("0300-1"), 0, "Balance");
});
test("T16 (R8) Today and past dates are accepted and saved", () => {
  const k = shop();
  accepted(k.addUdhaar("0300-1", 100, dateText(0)), "Today");
  accepted(k.addUdhaar("0300-1", 200, dateText(-2)), "Past date");
  const saved = k.getData().customers[0].transactions;
  equal(saved[0].date, dateText(0), "Today's date");
  equal(saved[1].date, dateText(-2), "Past date");
});
test("T17 (R8) Missing, wrong-format and impossible dates are refused", () => {
  const k = shop();
  refused(k.addUdhaar("0300-1", 100, ""), "Missing date");
  refused(k.addUdhaar("0300-1", 100, "01-12-2026"), "Wrong format");
  refused(k.addUdhaar("0300-1", 100, "2026-02-30"), "Impossible date");
  equal(k.getBalance("0300-1"), 0, "Balance");
});
