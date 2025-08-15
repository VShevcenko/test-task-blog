import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser 
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { User, AuthState, LoginCredentials, RegisterCredentials } from '@/types';

const initialState: AuthState = {
  user: null,
  loading: true,
  error: null,
};

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: LoginCredentials, { rejectWithValue }) => {
    try {
      console.log('Attempting to login user:', credentials.email);
      
      if (!auth) {
        console.error('Firebase Auth is not initialized');
        throw new Error('Firebase Auth is not initialized');
      }
      
      const userCredential = await signInWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      );
      const user = userCredential.user;
      console.log('User logged in successfully:', user.uid);
      
      // Get user data from Firestore
      if (!db) {
        console.error('Firestore is not initialized');
        throw new Error('Firestore is not initialized');
      }
      
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (userDoc.exists()) {
        return userDoc.data() as User;
      }
      
      return {
        uid: user.uid,
        email: user.email!,
        displayName: user.displayName || '',
        createdAt: new Date(),
      } as User;
    } catch (error: any) {
      console.error('Login error:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (credentials: RegisterCredentials, { rejectWithValue }) => {
    try {
      console.log('Attempting to register user:', credentials.email);
      
      if (!auth) {
        console.error('Firebase Auth is not initialized');
        throw new Error('Firebase Auth is not initialized');
      }
      
      if (!db) {
        console.error('Firestore is not initialized');
        throw new Error('Firestore is not initialized');
      }
      
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        credentials.email,
        credentials.password
      );
      const user = userCredential.user;
      console.log('User created successfully:', user.uid);
      
      const userData: User = {
        uid: user.uid,
        email: user.email!,
        displayName: credentials.displayName,
        createdAt: new Date(),
      };
      
      // Save user data to Firestore
      await setDoc(doc(db, 'users', user.uid), userData);
      console.log('User data saved to Firestore');
      
      return userData;
    } catch (error: any) {
      console.error('Registration error:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      if (!auth) {
        console.error('Firebase Auth is not initialized');
        throw new Error('Firebase Auth is not initialized');
      }
      
      await signOut(auth);
      console.log('User logged out successfully');
      return null;
    } catch (error: any) {
      console.error('Logout error:', error);
      return rejectWithValue(error.message);
    }
  }
);

export const checkAuthState = createAsyncThunk(
  'auth/checkAuthState',
  async (_, { rejectWithValue }) => {
    try {
      if (!auth) {
        console.error('Firebase Auth is not initialized');
        throw new Error('Firebase Auth is not initialized');
      }
      
      if (!db) {
        console.error('Firestore is not initialized');
        throw new Error('Firestore is not initialized');
      }
      
      return new Promise<User | null>((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
          unsubscribe();
          if (firebaseUser) {
            console.log('Auth state changed - user found:', firebaseUser.uid);
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
            if (userDoc.exists()) {
              resolve(userDoc.data() as User);
            } else {
              resolve({
                uid: firebaseUser.uid,
                email: firebaseUser.email!,
                displayName: firebaseUser.displayName || '',
                createdAt: new Date(),
              } as User);
            }
          } else {
            console.log('Auth state changed - no user');
            resolve(null);
          }
        });
      });
    } catch (error: any) {
      console.error('Check auth state error:', error);
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.error = null;
      })
      // Check auth state
      .addCase(checkAuthState.pending, (state) => {
        state.loading = true;
      })
      .addCase(checkAuthState.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(checkAuthState.rejected, (state) => {
        state.loading = false;
        state.user = null;
      });
  },
});

export const { clearError, setLoading } = authSlice.actions;
export default authSlice.reducer;
