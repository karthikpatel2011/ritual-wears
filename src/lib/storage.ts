import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    getDoc,
    query,
    orderBy,
    Timestamp
} from 'firebase/firestore';
import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut as firebaseSignOut,
    onAuthStateChanged,
    User
} from 'firebase/auth';
import { auth, db } from './firebase';

// Product interface
export interface Product {
    id: string;
    name: string;
    price: number;
    image: string;
    tag?: string;
    category: "tees" | "hoodies" | "jackets" | "accessories";
    description?: string;
    in_stock?: boolean;
    created_at: string;
    updated_at?: string;
}

// Products collection reference
const productsCollection = collection(db, 'products');

// Product Management
export const getProducts = async (): Promise<Product[]> => {
    try {
        // const q = query(productsCollection, orderBy('created_at', 'desc'));
        const q = query(productsCollection); // Temporarily remove sort to fix mobile fetch
        const querySnapshot = await getDocs(q);

        const products: Product[] = [];
        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            } as Product);
        });

        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
};

export const getProductById = async (id: string): Promise<Product | null> => {
    try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return {
                id: docSnap.id,
                ...docSnap.data()
            } as Product;
        }
        return null;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
};

export const addProduct = async (
    product: Omit<Product, 'id' | 'created_at' | 'updated_at'>
): Promise<Product | null> => {
    try {
        const productData = {
            ...product,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        };

        const docRef = await addDoc(productsCollection, productData);

        return {
            id: docRef.id,
            ...productData
        } as Product;
    } catch (error) {
        console.error('Error adding product:', error);
        throw error;
    }
};

export const updateProduct = async (
    id: string,
    updates: Partial<Omit<Product, 'id' | 'created_at'>>
): Promise<Product | null> => {
    try {
        const docRef = doc(db, 'products', id);
        const updateData = {
            ...updates,
            updated_at: new Date().toISOString()
        };

        await updateDoc(docRef, updateData);

        // Fetch and return updated product
        const updatedDoc = await getDoc(docRef);
        if (updatedDoc.exists()) {
            return {
                id: updatedDoc.id,
                ...updatedDoc.data()
            } as Product;
        }
        return null;
    } catch (error) {
        console.error('Error updating product:', error);
        throw error;
    }
};

export const deleteProduct = async (id: string): Promise<boolean> => {
    try {
        const docRef = doc(db, 'products', id);
        await deleteDoc(docRef);
        return true;
    } catch (error) {
        console.error('Error deleting product:', error);
        return false;
    }
};

// Order interface
export interface OrderItem {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
    selectedSize?: string;
}

export interface Order {
    id?: string;
    userId: string;
    userEmail: string;
    items: OrderItem[];
    shippingAddress: {
        fullName: string;
        mobile: string;
        email: string;
        address: string;
        city: string;
        state: string;
        pincode: string;
    };
    totalAmount: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    createdAt: string;
    updatedAt?: string;
}

// Orders collection reference
const ordersCollection = collection(db, 'orders');

// Order Management
export const createOrder = async (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order | null> => {
    try {
        // Clean up items - remove undefined selectedSize
        const cleanedItems = order.items.map(item => {
            const cleanItem: any = {
                productId: item.productId,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            };

            // Only add selectedSize if it's defined
            if (item.selectedSize) {
                cleanItem.selectedSize = item.selectedSize;
            }

            return cleanItem;
        });

        const orderData = {
            userId: order.userId,
            userEmail: order.userEmail,
            items: cleanedItems,
            shippingAddress: order.shippingAddress,
            totalAmount: order.totalAmount,
            status: 'pending' as const,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        console.log('Saving order to Firestore:', orderData);
        const docRef = await addDoc(ordersCollection, orderData);
        console.log('Order saved with ID:', docRef.id);

        return {
            id: docRef.id,
            ...orderData
        } as Order;
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
};

export const getUserOrders = async (userId: string): Promise<Order[]> => {
    try {
        console.log('getUserOrders called with userId:', userId);
        const { query: firestoreQuery, where } = await import('firebase/firestore');

        // Temporarily removed orderBy to avoid index requirement
        const q = firestoreQuery(
            ordersCollection,
            where('userId', '==', userId)
            // orderBy('createdAt', 'desc') - Commented out until index is created
        );

        console.log('Executing Firestore query...');
        const querySnapshot = await getDocs(q);
        console.log('Query snapshot size:', querySnapshot.size);

        const orders: Order[] = [];
        querySnapshot.forEach((doc) => {
            console.log('Order document:', doc.id, doc.data());
            orders.push({
                id: doc.id,
                ...doc.data()
            } as Order);
        });

        // Sort orders by date in JavaScript instead
        orders.sort((a, b) => {
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });

        console.log('Returning orders:', orders);
        return orders;
    } catch (error) {
        console.error('Error fetching user orders:', error);
        return [];
    }
};

export const getAllOrders = async (): Promise<Order[]> => {
    try {
        const q = query(ordersCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        const orders: Order[] = [];
        querySnapshot.forEach((doc) => {
            orders.push({
                id: doc.id,
                ...doc.data()
            } as Order);
        });

        return orders;
    } catch (error) {
        console.error('Error fetching all orders:', error);
        return [];
    }
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<boolean> => {
    try {
        const docRef = doc(db, 'orders', orderId);
        await updateDoc(docRef, {
            status,
            updatedAt: new Date().toISOString()
        });
        return true;
    } catch (error) {
        console.error('Error updating order status:', error);
        return false;
    }
};


// Authentication
export const signInWithEmail = async (email: string, password: string) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        return {
            user: userCredential.user,
            error: null
        };
    } catch (error: any) {
        console.error('Error signing in:', error);
        return {
            user: null,
            error: error.message
        };
    }
};

export const signUpWithEmail = async (email: string, password: string) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        return {
            user: userCredential.user,
            error: null
        };
    } catch (error: any) {
        console.error('Error signing up:', error);
        return {
            user: null,
            error: error.message
        };
    }
};

export const signInWithGoogle = async () => {
    try {
        const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
        const provider = new GoogleAuthProvider();
        const userCredential = await signInWithPopup(auth, provider);
        return {
            user: userCredential.user,
            error: null
        };
    } catch (error: any) {
        console.error('Error signing in with Google:', error);
        return {
            user: null,
            error: error.message
        };
    }
};

export const signOut = async () => {
    try {
        await firebaseSignOut(auth);
        return { error: null };
    } catch (error: any) {
        console.error('Error signing out:', error);
        return { error: error.message };
    }
};

export const getCurrentUser = (): Promise<User | null> => {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
};

export const onAuthStateChange = (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, callback);
};

// Admin verification
export const isUserAdmin = async (email: string): Promise<boolean> => {
    try {
        const { query: firestoreQuery, where } = await import('firebase/firestore');
        const adminsCollection = collection(db, 'admins');
        const q = firestoreQuery(adminsCollection, where('email', '==', email));
        const querySnapshot = await getDocs(q);

        return !querySnapshot.empty;
    } catch (error) {
        console.error('Error checking admin status:', error);
        return false;
    }
};

// Export Product type
export type { User };
