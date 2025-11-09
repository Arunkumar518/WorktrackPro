import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/config';

export const setupAdminUser = async () => {
  const adminEmail = 'arunkumarselvam39@gmail.com';
  const adminPassword = 'Arun9658@@';
  
  try {
    console.log('🔄 Setting up admin user...');
    
    // Check if admin user already exists in Firestore
    const q = query(collection(db, 'users'), where('email', '==', adminEmail));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      console.log('✅ Admin user already exists in Firestore');
      const adminUser = querySnapshot.docs[0];
      return { id: adminUser.id, ...adminUser.data() };
    }
    
    // Try to login first (user might exist in Auth but not in Firestore)
    try {
      const userCredential = await signInWithEmailAndPassword(auth, adminEmail, adminPassword);
      const user = userCredential.user;
      console.log('✅ Admin user exists in Auth, adding to Firestore...');
      
      // Add admin data to Firestore
      const adminDoc = await addDoc(collection(db, 'users'), {
        uid: user.uid,
        email: user.email,
        name: 'System Administrator',
        role: 'admin',
        verified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      console.log('✅ Admin user added to Firestore');
      return { id: adminDoc.id, uid: user.uid, email: user.email, role: 'admin', verified: true };
      
    } catch (authError) {
      // User doesn't exist in Auth, create new one
      console.log('🔄 Creating new admin user in Auth and Firestore...');
      
      const userCredential = await createUserWithEmailAndPassword(auth, adminEmail, adminPassword);
      const user = userCredential.user;
      
      // Add admin data to Firestore
      const adminDoc = await addDoc(collection(db, 'users'), {
        uid: user.uid,
        email: user.email,
        name: 'System Administrator',
        role: 'admin',
        verified: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      
      console.log('✅ New admin user created successfully!');
      return { id: adminDoc.id, uid: user.uid, email: user.email, role: 'admin', verified: true };
    }
    
  } catch (error) {
    console.error('❌ Error setting up admin user:', error);
    throw error;
  }
};

// Function to check if current user is admin
export const ensureAdminAccess = async (user) => {
  if (!user) return false;
  
  try {
    const q = query(collection(db, 'users'), where('email', '==', user.email));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const userData = querySnapshot.docs[0].data();
      return userData.role === 'admin';
    }
    return false;
  } catch (error) {
    console.error('Error checking admin access:', error);
    return false;
  }
};