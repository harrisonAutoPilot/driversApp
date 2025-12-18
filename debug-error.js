// Add this to your index.js or App.tsx to debug errors
import { ErrorUtils } from 'react-native';

const originalHandler = ErrorUtils.getGlobalHandler();

ErrorUtils.setGlobalHandler((error, isFatal) => {
  console.log('================================');
  console.log('🚨 GLOBAL ERROR DETECTED');
  console.log('================================');
  console.log('Error Message:', error.message);
  console.log('Error Name:', error.name);
  console.log('Is Fatal:', isFatal);
  console.log('================================');
  console.log('STACK TRACE:');
  console.log(error.stack);
  console.log('================================');
  
  // Call original handler
  if (originalHandler) {
    originalHandler(error, isFatal);
  }
});


