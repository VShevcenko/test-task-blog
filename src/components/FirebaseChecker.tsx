'use client';

import React, { useEffect, useState } from 'react';
import { Box, Alert, Typography, Paper } from '@mui/material';
import { auth, db } from '@/lib/firebase';

export function FirebaseChecker() {
  const [firebaseStatus, setFirebaseStatus] = useState<{
    auth: boolean;
    db: boolean;
    error?: string;
  }>({ auth: false, db: false });

  useEffect(() => {
    const checkFirebaseStatus = async () => {
      try {
        // Check if auth is initialized
        const authInitialized = !!auth;
        
        // Check if db is initialized
        const dbInitialized = !!db;
        
        // Try to access Firebase services
        if (authInitialized) {
          try {
            // This will throw an error if auth is not properly configured
            await auth.authStateReady();
            console.log('Firebase Auth is ready');
          } catch (error: any) {
            console.error('Firebase Auth not ready:', error);
            setFirebaseStatus({
              auth: false,
              db: dbInitialized,
              error: `Auth Error: ${error.message}`
            });
            return;
          }
        }
        
        setFirebaseStatus({
          auth: authInitialized,
          db: dbInitialized
        });
        
      } catch (error: any) {
        console.error('Firebase status check failed:', error);
        setFirebaseStatus({
          auth: false,
          db: false,
          error: error.message
        });
      }
    };

    checkFirebaseStatus();
  }, []);

  if (firebaseStatus.auth && firebaseStatus.db) {
    return null; // Don't show anything if everything is working
  }

  return (
    <Box sx={{ p: 2 }}>
      <Paper sx={{ p: 2, bgcolor: 'error.light' }}>
        <Typography variant="h6" color="error" gutterBottom>
          Firebase Configuration Issue
        </Typography>
        
        <Box sx={{ mb: 2 }}>
          <Typography variant="body2" color="error">
            Auth Service: {firebaseStatus.auth ? '✅ Connected' : '❌ Not Connected'}
          </Typography>
          <Typography variant="body2" color="error">
            Database: {firebaseStatus.db ? '✅ Connected' : '❌ Not Connected'}
          </Typography>
        </Box>
        
        {firebaseStatus.error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Error: {firebaseStatus.error}
          </Alert>
        )}
        
        <Typography variant="body2" color="error">
          Please check your Firebase configuration and ensure:
        </Typography>
        <ul style={{ color: 'error.main', margin: '8px 0', paddingLeft: '20px' }}>
          <li>Firebase project exists and is active</li>
          <li>Authentication service is enabled</li>
          <li>Firestore database is created</li>
          <li>Configuration values are correct</li>
          <li>Project has proper permissions</li>
        </ul>
      </Paper>
    </Box>
  );
}
