# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?
Imperative need us to write every step to update page, while declarative lets us describe the ui and React will handle the update.

3. Why must a component name start with a capital letter?
so React know the difference between html tags or custom components.

5. What does a fragment <>...</> do, and why not just use a <div>?
Fragments let us group multiple element without adding wrapper tag that can mess current css layout.

6. Name one benefit of splitting the UI into small components.
easier to reuse and keep project organized.


# Week 6 reflection
1 Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

Clicking "Place order" runs handleSubmit in CheckoutForm.jsx, which validates the input and calls handlePlaceOrder in CartPage.jsx. Next, placeOrders in src/services/orders.js groups the items by vendor and saves the new documents to Firestore using a writeBatch. After clearCart() runs and navigate('/orders') redirects the user, the useMyOrders hook executes subscribeToMyOrders to set up an onSnapshot listener. We never call setOrders manually because Firestore's onSnapshot automatically detects the new database write and updates the state for us in real time.

2 Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

orders is a top-level collection so both students (by studentUid) and vendors (by vendorId) can query orders directly using simple where() clauses. If orders were nested inside a user or vendor subcollection, the other party could not easily read or manage them. We copy vendorName, item names, and prices directly into the order document to preserve an accurate historical receipt if a vendor later changes prices or deletes items. This denormalization also allows the entire order to be displayed in a single Firestore read without needing relational joins.

3 Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

Path: recent/{uid}
Fields: items (array of objects with id, name, price, vendorId, vendorName)
Code line:
return onSnapshot(doc(db, 'recent', uid), (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []))


Bug :
"Add to cart" button did not work 
What happened: Clicking the "Add to cart" button on a menu item did nothing and caused an error (onAdd is not a function).
The cause: In VendorPage.jsx, <MenuList items={items} /> was rendered without passing the onAdd prop. Because onAdd was undefined, clicking the button inside MenuItemCard.jsx failed to trigger any action.
The fix: Imported useCart in VendorPage.jsx, extracted addToCart, and passed it down to the component: <MenuList items={items} onAdd={handleAdd} />.


# Week 7 reflection

1 Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

```
allow create: if signedIn()
  && request.resource.data.studentUid == request.auth.uid
  && request.resource.data.status == 'Received'
  && request.resource.data.vendorOwnerUid == vendorOwner(request.resource.data.vendorId);
```

This is the rule for placing a new order. signedIn() checks that request.auth is not null, so a visitor who is not logged in is stopped straight away. The second line checks that the studentUid saved in the new order is the same as the uid of the person sending it, so a student cannot place an order under someone else's name. The third line forces every new order to start as 'Received', so a student cannot create an order that already says Ready or Collected. The last line uses my vendorOwner() function to read the shop's ownerUid from vendors/{vendorId} and checks that the order's vendorOwnerUid matches it, so the order can only be sent to the real owner of that shop. All four conditions are joined with &&, so if any one of them is false the write fails with permission-denied.

2 For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

| Collection | Who can read | Who can write |
|---|---|---|
| users/{uid} | The user themselves, or an admin | Create: the user, only with role 'student'. Update: the user without changing role, or an admin. Delete: admin only |
| vendors/{vendorId} | Anyone if approved is true; the owner and admin can also read an unapproved shop | Create: admin, or a signed-in user applying for their own shop with approved false. Update: admin, or the owner without changing approved or ownerUid. Delete: admin only |
| vendors/{vendorId}/menu/{itemId} | Everyone (even when logged out) | Only the shop owner (vendorOwner(vendorId)) or an admin |
| orders/{orderId} | The student who placed it, the shop owner (vendorOwnerUid), or an admin | Create: the student, for themselves, status Received, correct shop owner. Update: the shop owner can change only status; the student can change only pickupTime while it is Received. Delete: the student while it is Received |
| recent/{uid} (my feature) | Only that user | Only that user |

3 Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding the buttons only changes what the student sees on the page, but the React code and the Firebase config are downloaded to the student's browser. A student can open the browser console, or write a small script, and call updateDoc on vendors/{vendorId}/menu/{itemId} directly without ever using my buttons, and RoleRoute will not stop that because it only runs in the UI. What actually stops it is firestore.rules, because the rules run on Google's server and check every request. The menu rule only allows a write if the user is an admin or vendorOwner(vendorId) == request.auth.uid, so the student's request is rejected with permission-denied no matter how it was sent.


Bug (Week 7):
Student could not place an order
What happened: After publishing the security rules, clicking Place order as a student failed with permission-denied, and the Rules Playground also gave an error "Property vendorOwnerUid is undefined on object" when testing an old order.
The cause: The new create rule needs vendorOwnerUid on every order, but my placeOrders in src/services/orders.js was missing the line that saves it. The cart in localStorage also still had items that were added before I changed VendorPage.jsx, so they did not carry vendorOwnerUid, and my old orders in Firestore did not have the field at all.
The fix: Added vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null to batch.set in placeOrders, emptied the cart and added the items again, checked that my shop's ownerUid was set to my vendor account, and used a new order for the Playground test.


# Week 8

1. List your tests (at least three). For each, say what it checks and what bug it would catch.
The first test checks that validateCheckout returns a "between" error for a 23:15 pickup time, which catches out-of-hours orders passing validation.
The second test checks that the "Sold out" button is disabled when available is false, which stops sold-out items being added to the cart.
The third test mocks useAuth to check that a guest is redirected to the login page, without calling Firebase.
The Recently viewed test checks that addToRecent keeps only five items, with the newest first.

2. Describe your deployment: the steps you ran, your live URL, and one problem you hit (for example, a 404 on refresh) with its fix.
Firebase Hosting was set up with firebase init hosting, using dist as the public folder.
A rewrite in firebase.json sends every path to index.html, so deep links such as /orders load.
The app was deployed with npm run deploy to https://campuseats-2415349.web.app.
A missing comma in package.json stopped the deploy script, and adding the comma fixed it.

3. Name one decision from Weeks 5 to 8 that you would make differently now, and why.
In Week 6, the validation logic was kept inside CheckoutForm.
This made the rules hard to test on their own.
A better approach is to place validation in a pure function such as validateCheckout from the start.
Moving it out in Week 8 allowed edge cases such as 23:15 to be tested directly.