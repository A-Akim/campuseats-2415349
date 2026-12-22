# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1
- Tool(s):
Gemini
- What I asked for:
I asked how to fix an error stating the remote contained work I did not have locally. After running git pull, I got stuck in a terminal text editor with a merge message, so I asked how to exit it.
- What I kept, changed or rejected, and why:
I use Esc + :wq + Enter, then git push.
- One thing the AI got wrong and how I fixed it:
None

## Week 2
- Tool(s):
  None
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:


## Week 3: 

- Tools Used: Gemini 

- What I Asked:
  - Fixing JSON syntax errors and ask what is trailing comma rules in vendors.json.
  - Setting up data fetching in App.jsx using useEffect, AbortController, loading states, and error retry logic.
  - building CartPage.jsx, CartItem.jsx, and CheckoutForm.jsx with full field validation.
  - How to fix a React warning about performance loops caused by updating state inside an effect.
  - How to build the personal feature 'Recently Viewed items' with no duplicates, newest first, a maximum 5 limit, and a clear button.
 
    
- What I Kept or Changed:
  - Kept: The main layout structure, the plus/minus buttons for items, and the form rules for name, mahallah, and pickup time.
  - Changed:Moved the loading and error reset code out of the useEffect body and put it into the "Try again" button instead, and wired up handleViewItem and RecentlyViewed.jsx component props.

- One Thing the AI Got Wrong:
  - The AI originally told me to put setLoading(true) directly inside the useEffect function. This caused React to throw a warning about infinite re-renders, so I had to remove it from there.

## Week 4
- Tool(s):
  Claude, Gemini
- What I asked for:
  - How to set up multi-page navigation using React Router with a shared layout and dynamic vendor routes.
  - How to create custom hooks for localStorage, vendor data fetching, and cart context.
  - How to persist cart, orders, and recently viewed items across page reloads.
  - How to debug router crashes and cart display errors.
 
- What I kept, changed or rejected, and why:
  - The custom hooks, context provider setup, and route structure. existing nested cart item format in CartProvider instead of flat objects so components did not break. Added the missing return statement in checkout validation.
    
- One thing the AI got wrong and how I fixed it:
  - The AI generated CartProvider with a flat data structure instead of my nested item format, causing the cart page to crash when reading prices. Fixed it by updating CartProvider to match item structure and cleared localStorage to wipe incompatible cached data.



## Week 5
- Tool(s):
  Gemini
- What I asked for:
- How to make the register Page
 
- What I kept, changed or rejected, and why:
None
    
- One thing the AI got wrong and how I fixed it:
  None

## Week 6
Tool(s): Gemini
What I asked for:
How to fix the "Add to cart" button not working on VendorPage.
How to move the Digit 9 personal feature (Recently Viewed) from localStorage to Firestore using onSnapshot.
How to resolve a React cascading render error caused by calling setState inside useEffect.
What I kept, changed or rejected, and why:
None
One thing the AI got wrong and how I fixed it:
The AI initially suggested calling setRecentlyViewed([]) directly inside the synchronous body of useEffect, which triggered a React cascading renders error. Fixed it by removing setState from the effect body and deriving the value conditionally instead.
  

## Week 7
- Tool(s):
  Claude
- What I asked for:
  - To guide me step by step through Part B: profiles and roles, RoleRoute, apply as vendor and admin approval, the vendor dashboard, and the security rules.
  - How to fix the setLoading(true) inside useEffect problem in the sheet's useSubscription hook.
  - How to use the Rules Playground, and how to fix the "Null value error" and "Property vendorOwnerUid is undefined" errors.
  - Why the student could not place an order after the rules were published.

## Week 8
- Tools: Claude 
- What I asked:
  - How to install React DevTools and use the Profiler to find re-renders after adding an item to the cart.
  - How to add memo to MenuItemCard, useCallback and useMemo to the cart and vendor page, and React.lazy with Suspense for the three pages.
  - How to set up Vitest and Testing Library, and how to move the checkout validation into its own file.
  - How to move the recently viewed logic into a pure function for testing

## Week 9
- Tools: Claude (chat assistant)
- What I asked:
  - How to write the web app manifest and update index.html with the manifest link, theme colour, Apple icon and loading message.
  - How to write the service worker (install, activate and fetch), register it only in production, and build the Install app button with beforeinstallprompt.
  - How to test the app offline, add the no-cache header for sw.js, and install the app on my iPhone.
  - How to add a "Recently viewed" manifest shortcut for my personal feature.
- What I kept or changed:
- One thing the AI got wrong: When the new shortcut did not appear, the AI said changing the cache name from v1 to v2 would fix it. It did not, because the browser still held old data. I had to clear the site data in DevTools and reload before both shortcuts showed.

## Week 10
- Tool(s): Claude
- What I asked: Guidance for Lab 10 Part B: switching to vite-plugin-pwa, filling TODOs 1–5 (maskable icon, /__/ denylist, 30-day image expiry, update prompt), the README offline table, and my Recently viewed thumbnails step.
- What I kept, changed or rejected, and why: Kept the lab config but added ico to globPatterns so my favicon is precached; added a "Recent" link in the header because /recent was only reachable through the app shortcut; wrote the README "Why" column in my own words.
- One thing the AI got wrong and how I fixed it: The photos did not show at first. The AI's first steps missed that my recently viewed list stores a copy of each item, so entries saved before I added photoUrl stayed null, and that I had to rebuild and click Reload because of registerType 'prompt'. I re-added the items after rebuilding and the photos appeared.

## Week 11
- Tool(s): Claude
- What I asked: Guidance for Lab 11 Part B: Firestore offline persistence, the online status hook and offline banner, disabling login/register offline, placing orders offline with "Waiting to send", the vendor adding menu items offline, the OfflineBanner test, and making Recently viewed work offline.
- What I kept, changed or rejected, and why: Kept the lab's approach (don't await writes offline, show pending state from hasPendingWrites). Changed the code to fit my own files: my orders service uses subscribeToMyOrders instead of the starter's subscribeWhere, and my addMenuItem takes no photo argument because photos are links. Left out connectFirestoreEmulator because I don't use the emulator.
- One thing the AI got wrong and how I fixed it: When I added the online hook to HomePage, two statements ended up on one line and the build failed ("Expected a semicolon"). I asked for the whole file again and replaced it, and the build worked.