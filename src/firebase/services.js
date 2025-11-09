import { 
  collection, 
  getDocs, 
  query, 
  where,
  onSnapshot 
} from 'firebase/firestore';
import { db } from './config';

// Real Firestore queries
export const getVerifiedOwnersCount = async () => {
  try {
    const q = query(
      collection(db, 'users'), 
      where('role', '==', 'owner'), 
      where('verified', '==', true)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting verified owners count:', error);
    return 0;
  }
};

export const getActiveEmployeesCount = async () => {
  try {
    const q = query(
      collection(db, 'users'), 
      where('role', '==', 'employee'), 
      where('verified', '==', true)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting active employees count:', error);
    return 0;
  }
};

export const getHouseOwnersCount = async () => {
  try {
    const q = query(collection(db, 'users'), where('role', '==', 'houseowner'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting house owners count:', error);
    return 0;
  }
};

export const getCompletedTasksCount = async () => {
  try {
    const q = query(collection(db, 'tasks'), where('status', '==', 'completed'));
    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting completed tasks count:', error);
    return 0;
  }
};

// Real-time listeners for live updates
export const setupRealTimeStats = (callback) => {
  const collections = ['users', 'tasks'];
  
  const unsubscribes = collections.map(collectionName => {
    const q = query(collection(db, collectionName));
    return onSnapshot(q, (snapshot) => {
      // Trigger callback when data changes
      callback();
    });
  });
  
  return () => unsubscribes.forEach(unsubscribe => unsubscribe());
};