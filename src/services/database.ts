import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  Timestamp
} from 'firebase/firestore';
import { db } from '../config/firebase';
import type { 
  User, 
  Availability, 
  AvailabilitySettings, 
  Booking
} from '../types';

// Check if database is available
export const isDatabaseAvailable = () => {
  return db !== null;
};

// Graceful error handler
const handleDatabaseError = (operation: string, error: any) => {
  console.warn(`⚠️ Database operation '${operation}' failed, running in demo mode:`, error);
  return null;
};

// User operations
export const createUser = async (userData: Omit<User, 'id'>) => {
  if (!isDatabaseAvailable()) {
    console.log('🔧 Demo mode: createUser');
    return `demo-user-${Date.now()}`;
  }
  
  try {
    const docRef = await addDoc(collection(db!, 'users'), {
      ...userData,
      createdAt: Timestamp.fromDate(userData.createdAt),
      updatedAt: Timestamp.fromDate(userData.updatedAt)
    });
    return docRef.id;
  } catch (error) {
    handleDatabaseError('createUser', error);
    return `demo-user-${Date.now()}`;
  }
};

export const updateUser = async (userId: string, updates: Partial<User>) => {
  if (!isDatabaseAvailable()) {
    console.log('🔧 Demo mode: updateUser');
    return;
  }
  
  try {
    const userRef = doc(db!, 'users', userId);
    await updateDoc(userRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
  } catch (error) {
    handleDatabaseError('updateUser', error);
  }
};

export const getUser = async (userId: string): Promise<User | null> => {
  if (!isDatabaseAvailable()) return null;
  
  const userRef = doc(db!, 'users', userId);
  const userSnap = await getDoc(userRef);
  
  if (userSnap.exists()) {
    const data = userSnap.data();
    return {
      id: userSnap.id,
      ...data,
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate()
    } as User;
  }
  return null;
};

// Availability operations
export const createAvailability = async (availabilityData: Omit<Availability, 'id'>) => {
  if (!isDatabaseAvailable()) throw new Error('Database not available');
  
  const docRef = await addDoc(collection(db!, 'availabilities'), {
    ...availabilityData,
    date: Timestamp.fromDate(availabilityData.date),
    createdAt: Timestamp.fromDate(availabilityData.createdAt),
    updatedAt: Timestamp.fromDate(availabilityData.updatedAt)
  });
  return docRef.id;
};

export const updateAvailability = async (availabilityId: string, updates: Partial<Availability>) => {
  if (!isDatabaseAvailable()) throw new Error('Database not available');
  
  const availabilityRef = doc(db!, 'availabilities', availabilityId);
  const updateData: any = { ...updates, updatedAt: Timestamp.now() };
  
  if (updates.date) {
    updateData.date = Timestamp.fromDate(updates.date);
  }
  
  await updateDoc(availabilityRef, updateData);
};

export const deleteAvailability = async (availabilityId: string) => {
  if (!isDatabaseAvailable()) throw new Error('Database not available');
  
  const availabilityRef = doc(db!, 'availabilities', availabilityId);
  await deleteDoc(availabilityRef);
};

export const getUserAvailabilities = async (userId: string): Promise<Availability[]> => {
  if (!isDatabaseAvailable()) return [];
  
  const q = query(
    collection(db!, 'availabilities'),
    where('userId', '==', userId),
    orderBy('date', 'asc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      date: data.date.toDate(),
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate()
    } as Availability;
  });
};

// Availability Settings operations
export const createOrUpdateAvailabilitySettings = async (
  userId: string, 
  settings: Omit<AvailabilitySettings, 'id' | 'userId'>
) => {
  if (!isDatabaseAvailable()) throw new Error('Database not available');
  
  // Check if settings already exist
  const q = query(
    collection(db!, 'availabilitySettings'),
    where('userId', '==', userId)
  );
  
  const querySnapshot = await getDocs(q);
  
  const settingsData = {
    userId,
    ...settings,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now()
  };
  
  if (querySnapshot.empty) {
    // Create new settings
    const docRef = await addDoc(collection(db!, 'availabilitySettings'), settingsData);
    return docRef.id;
  } else {
    // Update existing settings
    const existingDoc = querySnapshot.docs[0];
    await updateDoc(existingDoc.ref, {
      ...settings,
      updatedAt: Timestamp.now()
    });
    return existingDoc.id;
  }
};

export const getUserAvailabilitySettings = async (userId: string): Promise<AvailabilitySettings | null> => {
  if (!isDatabaseAvailable()) return null;
  
  const q = query(
    collection(db!, 'availabilitySettings'),
    where('userId', '==', userId)
  );
  
  const querySnapshot = await getDocs(q);
  
  if (!querySnapshot.empty) {
    const doc = querySnapshot.docs[0];
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate()
    } as AvailabilitySettings;
  }
  
  return null;
};

// Booking operations
export const createBooking = async (bookingData: Omit<Booking, 'id'>) => {
  if (!isDatabaseAvailable()) throw new Error('Database not available');
  
  const docRef = await addDoc(collection(db!, 'bookings'), {
    ...bookingData,
    scheduledDate: Timestamp.fromDate(bookingData.scheduledDate),
    createdAt: Timestamp.fromDate(bookingData.createdAt),
    updatedAt: Timestamp.fromDate(bookingData.updatedAt)
  });
  return docRef.id;
};

export const updateBooking = async (bookingId: string, updates: Partial<Booking>) => {
  if (!isDatabaseAvailable()) throw new Error('Database not available');
  
  const bookingRef = doc(db!, 'bookings', bookingId);
  const updateData: any = { ...updates, updatedAt: Timestamp.now() };
  
  if (updates.scheduledDate) {
    updateData.scheduledDate = Timestamp.fromDate(updates.scheduledDate);
  }
  
  await updateDoc(bookingRef, updateData);
};

export const getUserBookings = async (userId: string, role: 'hr' | 'candidate'): Promise<Booking[]> => {
  if (!isDatabaseAvailable()) return [];
  
  const fieldName = role === 'hr' ? 'interviewerId' : 'candidateEmail';
  const fieldValue = role === 'hr' ? userId : userId; // For candidates, we'd need to query by email
  
  const q = query(
    collection(db!, 'bookings'),
    where(fieldName, '==', fieldValue),
    orderBy('scheduledDate', 'desc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      scheduledDate: data.scheduledDate.toDate(),
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate()
    } as Booking;
  });
};

export const getBookingsByDateRange = async (
  userId: string, 
  startDate: Date, 
  endDate: Date
): Promise<Booking[]> => {
  if (!isDatabaseAvailable()) return [];
  
  const q = query(
    collection(db!, 'bookings'),
    where('interviewerId', '==', userId),
    where('scheduledDate', '>=', Timestamp.fromDate(startDate)),
    where('scheduledDate', '<=', Timestamp.fromDate(endDate)),
    orderBy('scheduledDate', 'asc')
  );
  
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => {
    const data = doc.data();
    return {
      id: doc.id,
      ...data,
      scheduledDate: data.scheduledDate.toDate(),
      createdAt: data.createdAt.toDate(),
      updatedAt: data.updatedAt.toDate()
    } as Booking;
  });
};

// Check for booking conflicts
export const checkBookingConflict = async (
  interviewerId: string,
  scheduledDate: Date,
  duration: number,
  excludeBookingId?: string
): Promise<boolean> => {
  if (!isDatabaseAvailable()) return false;
  
  const startTime = new Date(scheduledDate);
  const endTime = new Date(scheduledDate.getTime() + duration * 60000);
  
  const q = query(
    collection(db!, 'bookings'),
    where('interviewerId', '==', interviewerId),
    where('status', 'in', ['confirmed', 'pending'])
  );
  
  const querySnapshot = await getDocs(q);
  
  for (const doc of querySnapshot.docs) {
    if (excludeBookingId && doc.id === excludeBookingId) continue;
    
    const booking = doc.data();
    const bookingStart = booking.scheduledDate.toDate();
    const bookingEnd = new Date(bookingStart.getTime() + booking.duration * 60000);
    
    // Check for overlap
    if (startTime < bookingEnd && endTime > bookingStart) {
      return true; // Conflict found
    }
  }
  
  return false; // No conflict
};

// Real-time listeners
export const subscribeToUserBookings = (
  userId: string, 
  role: 'hr' | 'candidate',
  callback: (bookings: Booking[]) => void
) => {
  if (!isDatabaseAvailable()) return () => {};
  
  const fieldName = role === 'hr' ? 'interviewerId' : 'candidateEmail';
  
  const q = query(
    collection(db!, 'bookings'),
    where(fieldName, '==', userId),
    orderBy('scheduledDate', 'desc')
  );
  
  return onSnapshot(q, (querySnapshot) => {
    const bookings = querySnapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        scheduledDate: data.scheduledDate.toDate(),
        createdAt: data.createdAt.toDate(),
        updatedAt: data.updatedAt.toDate()
      } as Booking;
    });
    callback(bookings);
  });
};

// Get public booking page data
export const getPublicBookingData = async (slug: string) => {
  if (!isDatabaseAvailable()) return null;
  
  // First, find user by slug (you might want to add a slug field to users)
  const usersQuery = query(
    collection(db!, 'users'),
    where('role', '==', 'hr')
    // Note: You might want to add a slug field to users for better matching
  );
  
  const usersSnapshot = await getDocs(usersQuery);
  let hrUser = null;
  
  // For now, we'll match by name or create a slug field later
  for (const doc of usersSnapshot.docs) {
    const userData = doc.data();
    // Simple slug matching - you can improve this
    const userSlug = userData.name.toLowerCase().replace(/\s+/g, '-');
    if (userSlug === slug.toLowerCase()) {
      hrUser = {
        id: doc.id,
        ...userData,
        createdAt: userData.createdAt.toDate(),
        updatedAt: userData.updatedAt.toDate()
      } as User;
      break;
    }
  }
  
  if (!hrUser) return null;
  
  // Get availability and settings
  const [availabilities, settings] = await Promise.all([
    getUserAvailabilities(hrUser.id),
    getUserAvailabilitySettings(hrUser.id)
  ]);
  
  return {
    hrUser,
    availabilities,
    settings
  };
};
