# Orders Not Showing - Quick Fix

## The Problem
Orders are in Firestore but not showing on the orders page.

## Most Common Cause: Firestore Index Missing

When you see this error in console:
```
Error fetching user orders: FirebaseError: The query requires an index
```

### Fix: Create Firestore Index

1. **Check console for the index creation link**
   - Look for a blue clickable link in the error message
   - Click it to auto-create the index

2. **Or manually create index:**
   - Go to: https://console.firebase.google.com/project/ritual-wears/firestore/indexes
   - Click "Create Index"
   - Collection: `orders`
   - Fields to index:
     - `userId` - Ascending
     - `createdAt` - Descending
   - Query scope: Collection
   - Click "Create"

3. **Wait 1-2 minutes** for index to build

4. **Refresh orders page**

---

## Alternative: Simplify Query (Temporary Fix)

If you need orders to show immediately, I can remove the `orderBy` from the query.

This will show orders but not sorted by date.

Let me know if you want this quick fix!

---

## Check Console Logs

When you visit `/orders`, what do you see in console?

Look for:
```
Current user: {...}
Fetching orders for user: <user-id>
getUserOrders called with userId: <user-id>
Query snapshot size: X
```

**Tell me:**
1. What is the userId shown?
2. What is the "Query snapshot size"?
3. Is there any error message?
