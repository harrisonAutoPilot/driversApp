/**
 * @format
 */

import { AppRegistry } from 'react-native';
import messaging, { FirebaseMessagingTypes } from '@react-native-firebase/messaging';
import notifee from '@notifee/react-native';
import { Alert } from 'react-native';
import displayNotification from './app/component/displayNotification';
import App from './App';
import { name as appName } from './app.json';

// Register app FIRST - this is critical and must not fail
// Everything else is optional and won't block registration
try {
  AppRegistry.registerComponent(appName, () => App);
  console.log(`✅ App "${appName}" registered successfully`);
} catch (error) {
  console.error('❌ Failed to register component:', error);
  throw error;
}

// Set background message handler - wrap in try-catch to not block app registration
// This must be at module level to handle background messages, but won't block if Firebase isn't ready
try {
  messaging().setBackgroundMessageHandler(async (remoteMessage: FirebaseMessagingTypes.RemoteMessage) => {
    console.log('background', remoteMessage)
    Alert.alert("Veee this is the sent message", JSON.stringify(remoteMessage))
    notifee.onBackgroundEvent(async () => {
      displayNotification(remoteMessage)
    })
  });
} catch (error) {
  console.warn('⚠️ Failed to set Firebase background message handler:', error);
  // Don't block app registration if Firebase isn't ready yet
}

// Enhanced error handler - set up AFTER app registration
const setupErrorHandler = () => {
  try {
    // ErrorUtils is a global provided by React Native
    if (typeof global.ErrorUtils !== 'undefined' && global.ErrorUtils && typeof global.ErrorUtils.setGlobalHandler === 'function') {
      global.ErrorUtils.setGlobalHandler((error, isFatal) => {
        const errorMessage = error?.message || '';
        const stackTrace = error?.stack || '';
        
        // Check if this is the allowFontScaling error
        if (errorMessage.includes('allowFontScaling') || errorMessage.includes('Cannot read property')) {
          console.log('\n');
          console.log('═══════════════════════════════════════════════════════════');
          console.log('🚨 ALLOWFONTSCALING ERROR DETECTED 🚨');
          console.log('═══════════════════════════════════════════════════════════');
          console.log('Error Message:', errorMessage);
          console.log('Is Fatal:', isFatal);
          console.log('\n');
          
          // Extract libraries from stack trace
          const libraries = new Set();
          const components = new Set();
          const screens = new Set();
          
          if (stackTrace) {
            const stackLines = stackTrace.split('\n');
            
            console.log('📋 FULL STACK TRACE:');
            console.log('─────────────────────────────────────────────────────────');
            
            stackLines.forEach((line, index) => {
              console.log(`${index}: ${line}`);
              
              // Extract libraries from node_modules
              if (line.includes('node_modules')) {
                const libraryMatch = line.match(/node_modules\/([^/]+)/);
                if (libraryMatch) {
                  libraries.add(libraryMatch[1]);
                }
              }
              
              // Extract app components
              if (line.includes('app/')) {
                const componentMatch = line.match(/app\/([^:]+)/);
                if (componentMatch) {
                  const componentPath = componentMatch[1];
                  components.add(componentPath);
                  
                  // Specifically identify screens
                  if (componentPath.includes('screen/')) {
                    const screenMatch = componentPath.match(/screen\/([^/]+)/);
                    if (screenMatch) {
                      screens.add(screenMatch[1]);
                    }
                  }
                  
                  // Identify component files
                  if (componentPath.includes('component/')) {
                    const compMatch = componentPath.match(/component\/([^/]+)/);
                    if (compMatch) {
                      components.add(`Component: ${compMatch[1]}`);
                    }
                  }
                }
              }
            });
          }
          
          console.log('─────────────────────────────────────────────────────────');
          console.log('\n');
          console.log('📦 LIBRARIES IN STACK TRACE:');
          console.log('─────────────────────────────────────────────────────────');
          if (libraries.size > 0) {
            Array.from(libraries).forEach(lib => {
              console.log(`   • ${lib}`);
            });
          } else {
            console.log('   ⚠️  No libraries found in stack trace');
          }
          
          console.log('\n');
          console.log('📱 SCREENS IN STACK TRACE:');
          console.log('─────────────────────────────────────────────────────────');
          if (screens.size > 0) {
            Array.from(screens).forEach(screen => {
              console.log(`   • ${screen}`);
            });
          } else {
            console.log('   ⚠️  No screens found in stack trace');
          }
          
          console.log('\n');
          console.log('🧩 COMPONENTS IN STACK TRACE:');
          console.log('─────────────────────────────────────────────────────────');
          if (components.size > 0) {
            Array.from(components).forEach(comp => {
              console.log(`   • ${comp}`);
            });
          } else {
            console.log('   ⚠️  No components found in stack trace');
          }
          
          console.log('\n');
          console.log('🎯 MOST LIKELY CULPRIT:');
          console.log('─────────────────────────────────────────────────────────');
          if (libraries.size > 0) {
            const topLibrary = Array.from(libraries)[0];
            console.log(`   Library: ${topLibrary}`);
            console.log(`   → Check Text components in this library`);
          }
          if (components.size > 0) {
            const topComponent = Array.from(components)[0];
            console.log(`   Component: ${topComponent}`);
            console.log(`   → Check style props in this component`);
          }
          if (screens.size > 0) {
            const topScreen = Array.from(screens)[0];
            console.log(`   Screen: ${topScreen}`);
            console.log(`   → Check Text components in this screen`);
          }
          
          console.log('\n');
          console.log('═══════════════════════════════════════════════════════════');
          console.log('\n');
        } else {
          // For other errors, still log them
          console.error('=== ERROR DETECTED ===');
          console.error('Message:', errorMessage);
          console.error('Stack:', stackTrace);
        }
      });
    } else {
      console.warn('ErrorUtils.setGlobalHandler not available');
    }
  } catch (error) {
    console.warn('Failed to set global error handler:', error);
    // Continue without custom error handler
  }
};

// Set up error handler after a short delay to ensure React Native is fully initialized
setTimeout(() => {
  setupErrorHandler();
}, 100);
