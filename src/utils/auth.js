// src/utils/auth.js
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  deleteUser,
  updateProfile
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc,
  query, 
  where,
  onSnapshot,
  orderBy,
  Timestamp
} from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, db, storage } from '../config/firebase';

// Firebase Auth Functions
export const registerWithEmailPassword = async (email, password, userData) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    
    // Store user data in Firestore
    await addDoc(collection(db, 'users'), {
      uid: user.uid,
      email: user.email,
      ...userData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    return user;
  } catch (error) {
    throw error;
  }
};

export const loginWithEmailPassword = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    
    // Get user data from Firestore
    const userDoc = await getUserByUid(userCredential.user.uid);
    return { ...userCredential.user, userData: userDoc };
  } catch (error) {
    throw error;
  }
};

export const logoutUser = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw error;
  }
};

// Firestore Functions
export const getUserByUid = async (uid) => {
  try {
    const q = query(collection(db, 'users'), where('uid', '==', uid));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
};

export const getAllUsers = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'users'));
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting users:', error);
    return [];
  }
};

export const getPendingOwners = async () => {
  try {
    const q = query(
      collection(db, 'users'), 
      where('role', '==', 'owner'), 
      where('verified', '==', false)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting pending owners:', error);
    return [];
  }
};

export const getPendingEmployees = async () => {
  try {
    const q = query(
      collection(db, 'users'), 
      where('role', '==', 'employee'), 
      where('verified', '==', false)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting pending employees:', error);
    return [];
  }
};

export const getPendingHouseOwners = async () => {
  try {
    const q = query(
      collection(db, 'users'), 
      where('role', '==', 'houseowner'), 
      where('verified', '==', false)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting pending house owners:', error);
    return [];
  }
};

export const verifyOwner = async (ownerId) => {
  try {
    const docRef = doc(db, 'users', ownerId);
    await updateDoc(docRef, {
      verified: true,
      verifiedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    // Get updated owner data
    const ownerDoc = await getDoc(docRef);
    return { id: ownerDoc.id, ...ownerDoc.data() };
  } catch (error) {
    throw error;
  }
};

export const verifyEmployee = async (employeeId) => {
  try {
    const docRef = doc(db, 'users', employeeId);
    await updateDoc(docRef, {
      verified: true,
      verifiedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    return { id: employeeId, verified: true };
  } catch (error) {
    throw error;
  }
};

export const verifyHouseOwner = async (houseOwnerId) => {
  try {
    const docRef = doc(db, 'users', houseOwnerId);
    await updateDoc(docRef, {
      verified: true,
      verifiedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    
    return { id: houseOwnerId, verified: true };
  } catch (error) {
    throw error;
  }
};

// Employee Registration with Owner Code
export const registerEmployeeWithCode = async (employeeData, ownerCode) => {
  try {
    // First, find the owner with this code
    const q = query(
      collection(db, 'users'), 
      where('role', '==', 'owner'), 
      where('ownerCode', '==', ownerCode),
      where('verified', '==', true)
    );
    const querySnapshot = await getDocs(q);
    
    if (querySnapshot.empty) {
      throw new Error('Invalid owner code or owner not verified');
    }

    const owner = querySnapshot.docs[0];
    const ownerData = { id: owner.id, ...owner.data() };

    // Create employee in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth, 
      employeeData.email, 
      employeeData.password
    );
    const user = userCredential.user;

    // Store employee data in Firestore
    const employeeDoc = await addDoc(collection(db, 'users'), {
      uid: user.uid,
      email: user.email,
      ...employeeData,
      role: 'employee',
      ownerId: ownerData.id,
      ownerCode: ownerCode,
      verified: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    return { id: employeeDoc.id, uid: user.uid, ...employeeData };
  } catch (error) {
    throw error;
  }
};

// Delete user account
export const deleteUserAccount = async (userId, userEmail) => {
  try {
    // Find user document in Firestore
    const q = query(collection(db, 'users'), where('email', '==', userEmail));
    const querySnapshot = await getDocs(q);
    
    if (!querySnapshot.empty) {
      const userDoc = querySnapshot.docs[0];
      
      // Delete from Firestore
      await deleteDoc(doc(db, 'users', userDoc.id));
      console.log('✅ User deleted from Firestore');
    }

    return true;
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
};

// Real-time Data Functions
export const getUsersRealTime = (callback) => {
  const q = query(collection(db, 'users'));
  
  return onSnapshot(q, (snapshot) => {
    const users = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(users);
  });
};

export const getPendingOwnersRealTime = (callback) => {
  const q = query(
    collection(db, 'users'), 
    where('role', '==', 'owner'), 
    where('verified', '==', false)
  );
  
  return onSnapshot(q, (snapshot) => {
    const owners = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(owners);
  });
};

export const getPendingEmployeesRealTime = (callback) => {
  const q = query(
    collection(db, 'users'), 
    where('role', '==', 'employee'), 
    where('verified', '==', false)
  );
  
  return onSnapshot(q, (snapshot) => {
    const employees = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(employees);
  });
};

export const getPendingHouseOwnersRealTime = (callback) => {
  const q = query(
    collection(db, 'users'), 
    where('role', '==', 'houseowner'), 
    where('verified', '==', false)
  );
  
  return onSnapshot(q, (snapshot) => {
    const houseOwners = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(houseOwners);
  });
};

export const getVerifiedOwnersRealTime = (callback) => {
  const q = query(
    collection(db, 'users'), 
    where('role', '==', 'owner'), 
    where('verified', '==', true)
  );
  
  return onSnapshot(q, (snapshot) => {
    const owners = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(owners);
  });
};

// Employee Management Functions
export const addRemoveEmployeeRequest = async (requestData) => {
  try {
    const request = {
      ...requestData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await addDoc(collection(db, 'remove_requests'), request);
    return true;
  } catch (error) {
    console.error('Error adding remove request:', error);
    throw error;
  }
};

export const getRemoveRequestsRealTime = (callback) => {
  const q = query(collection(db, 'remove_requests'));
  
  return onSnapshot(q, (snapshot) => {
    const requests = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(requests);
  });
};

export const handleRemoveRequest = async (requestId, approve = true) => {
  try {
    const requestRef = doc(db, 'remove_requests', requestId);
    
    if (approve) {
      // Get the request details
      const requestDoc = await getDoc(requestRef);
      const requestData = requestDoc.data();
      
      // Delete the user from Firestore
      const userQ = query(collection(db, 'users'), where('email', '==', requestData.employeeEmail));
      const userSnapshot = await getDocs(userQ);
      
      if (!userSnapshot.empty) {
        const userDoc = userSnapshot.docs[0];
        await deleteDoc(doc(db, 'users', userDoc.id));
        console.log('✅ Employee deleted from Firestore');
      }
      
      // Update request status
      await updateDoc(requestRef, {
        status: 'approved',
        handledAt: new Date().toISOString(),
        handledBy: 'admin'
      });
    } else {
      // Reject the request
      await updateDoc(requestRef, {
        status: 'rejected',
        handledAt: new Date().toISOString(),
        handledBy: 'admin'
      });
    }
    
    return true;
  } catch (error) {
    console.error('Error handling remove request:', error);
    throw error;
  }
};

// Utility Functions
export const generateUniqueCode = (ownerName) => {
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substr(2, 5);
  const nameCode = ownerName.substr(0, 3).toUpperCase();
  return `${nameCode}-${timestamp}-${randomStr}`.toUpperCase();
};

export const validateOwnerCode = (code) => {
  return code && code.length >= 8 && code.includes('-');
};

export const generateEmployeeId = (ownerCode) => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `EMP-${ownerCode}-${randomNum}`;
};

// Task Management Functions
export const createTask = async (taskData) => {
  try {
    const task = {
      ...taskData,
      status: 'pending',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };

    const docRef = await addDoc(collection(db, 'tasks'), task);
    return { id: docRef.id, ...task };
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
};

export const getEmployeeTasksRealTime = (employeeId, callback) => {
  const q = query(
    collection(db, 'tasks'),
    where('assignedTo', '==', employeeId),
    orderBy('createdAt', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const tasks = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(tasks);
  });
};

export const updateTaskStatus = async (taskId, status, updates = {}) => {
  try {
    const taskRef = doc(db, 'tasks', taskId);
    await updateDoc(taskRef, {
      status,
      ...updates,
      updatedAt: Timestamp.now()
    });
    return true;
  } catch (error) {
    console.error('Error updating task:', error);
    throw error;
  }
};

// Attendance Functions
export const markAttendance = async (attendanceData) => {
  try {
    const attendance = {
      ...attendanceData,
      createdAt: Timestamp.now(),
      date: new Date().toISOString().split('T')[0] // YYYY-MM-DD format
    };

    const docRef = await addDoc(collection(db, 'attendance'), attendance);
    return { id: docRef.id, ...attendance };
  } catch (error) {
    console.error('Error marking attendance:', error);
    throw error;
  }
};

export const getEmployeeAttendanceRealTime = (employeeId, callback) => {
  const q = query(
    collection(db, 'attendance'),
    where('employeeId', '==', employeeId),
    orderBy('createdAt', 'desc')
  );
  
  return onSnapshot(q, (snapshot) => {
    const attendance = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    callback(attendance);
  });
};

// Work Proof Functions
export const uploadWorkProof = async (imageUri, taskId, employeeId) => {
  try {
    const response = await fetch(imageUri);
    const blob = await response.blob();
    
    const filename = `work_proof_${taskId}_${Date.now()}.jpg`;
    const storageRef = ref(storage, `work_proofs/${filename}`);
    
    await uploadBytes(storageRef, blob);
    const downloadURL = await getDownloadURL(storageRef);
    
    // Update task with work proof
    await updateTaskStatus(taskId, 'completed', {
      workProofImage: downloadURL,
      completedAt: Timestamp.now()
    });
    
    return downloadURL;
  } catch (error) {
    console.error('Error uploading work proof:', error);
    throw error;
  }
};

// Local Storage Fallback (for development)
export const saveToStorage = (key, data) => {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(data));
  }
};

export const getFromStorage = (key) => {
  if (typeof localStorage !== 'undefined') {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  }
  return null;
};

export const getAllFromStorage = (key) => {
  if (typeof localStorage !== 'undefined') {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  }
  return [];
};