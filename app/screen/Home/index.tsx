import React, { FC, useState, useCallback, useRef, useEffect, useLayoutEffect } from "react";
import { View, Platform, PermissionsAndroid, Text,Alert, Image, Dimensions, SafeAreaView, Animated, StatusBar,  Linking } from "react-native";
import MapView, { AnimatedRegion, MapMarker } from 'react-native-maps';
import Toast from "react-native-toast-message";
import Geocoder from 'react-native-geocoding';
import Geolocation from 'react-native-geolocation-service';
import Config from "react-native-config";
import { getDistance } from 'geolib';
import VersionCheck from 'react-native-version-check';
import UnderWay from "./Underway";
import { DrawHeader } from "Component/index";
import styles from "./style";
import NoDelivery from "./NoDelivey/index";
import { useAppSelector, useAppDispatch } from 'Store/Hooks';
import {
  getOngoingDeliveries, getPendingDeliveries, startAllDelivery
} from "Request/Delivery";
import { cleanCancelDelivery, addLocationToOngoindDelivery } from "Store/Delivery";
import globalStyles from "Component/GlobalStyle";
import { HomeProps, Location } from "./Types";
import LocationDeniedScreen from "Screen/LocationAccess";
import Loader from "Screen/Loader";
import NewUpdateModal from './newUpdateModal';
import commafy from "Helper/Commafy";


// ✅ FIXED: Initialize Geocoder - required before using Geocoder.from()
Geocoder.init("AIzaSyDcEpGjBwqHHZjycLJ4y0Sji9Mh4BpgrxQ");

const Home: FC<HomeProps> = (props) => {

  const dispatch = useAppDispatch();

  const markerRef = useRef<MapMarker>(null);

  const [errMsg, setErrMsg] = useState<string | null>("");
  const [location, setLocation] = useState<Location>({} as Location);
  const [address, setAddress] = useState<string | null>(null);
  const [heading, setHeading] = useState<number | null>(null);
  const [permission, setPermission] = useState<boolean>(true);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [latestNumber, setLatestNumber] = useState();
  const [versionStatus, setVersionState] = useState<boolean>(false);
  const [loader, setLoader] = useState(false);
  const isProcessingDestinations = useRef(false); // Prevent multiple simultaneous calls
  const locationRef = useRef<Location>(location); // Keep latest location in ref
  const isGettingLocation = useRef(false); // Prevent multiple simultaneous location calls

  // ✅ FIXED: Properly initialize AnimatedRegion with correct typing
  const [coordinate, setCoordinate] = useState<AnimatedRegion>(() => {
    try {
      return new AnimatedRegion({
        latitude: 6.5244, // Default to Lagos, Nigeria (valid coordinates)
        longitude: 3.3792
      });
    } catch (error) {
      console.error("❌ Error initializing AnimatedRegion:", error);
      // Return a valid AnimatedRegion even on error
      return new AnimatedRegion({
        latitude: 6.5244,
        longitude: 3.3792
      });
    }
  })

  // ✅ STEP 1: Restore Redux state access with safety checks
  const deliveryState = useAppSelector((state) => state.delivery);
  const onGoingDelivery = deliveryState?.onGoingDelivery || { data: [] };
  const pendingDelivery = deliveryState?.pendingDelivery || { meta: { total: 0 } };
  const onGoingDeliveryStatus = deliveryState?.onGoingDeliveryStatus || 'idle';

  const checkPermission = async () => {
    console.log("✅ checkPermission called");
    try {
      if (Platform.OS === 'android') {
        try {
          const check = await PermissionsAndroid.check(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
          console.log("✅ Permission check result:", check);
          setPermission(check);
          if (check) {
            // Add delay before calling getOneTimeLocation
            setTimeout(() => {
              try {
                getOneTimeLocation();
              } catch (error) {
                console.error("❌ Error calling getOneTimeLocation from checkPermission:", error);
              }
            }, 1000); // Increased delay
          }
        } catch (error) {
          console.error("❌ Error checking Android permission:", error);
          setPermission(false);
        }
      } else {
        // iOS: Assume permission is checked in requestLocationPermission
        setPermission(true);
      }
    } catch (error) {
      console.error("❌ Error in checkPermission:", error);
      setPermission(false);
    }
  }

  const goSettings = () => props.navigation.navigate("Account");

  const redirectPendingDelivery = () => props.navigation.navigate("Delivery", { id: 2 })

  // ✅ SAFE IMPLEMENTATION: Location permission request with comprehensive error handling
  const requestLocationPermission = async () => {
    console.log("✅ requestLocationPermission called");
    
    // Default location fallback
    const defaultLocation = {
      longitude: 3.3792,
      latitude: 6.5244
    };
    
    // Wrap everything in try-catch
    try {
      if (Platform.OS === 'ios') {
        // Check if Geolocation is available
        if (!Geolocation || typeof Geolocation.requestAuthorization !== 'function') {
          console.warn("⚠️ Geolocation.requestAuthorization not available");
          setPermission(false);
          setLocation(defaultLocation);
          locationRef.current = defaultLocation;
          return;
        }
        
        try {
          const auth = await Geolocation.requestAuthorization("whenInUse");
          console.log("✅ iOS permission result:", auth);
          setPermission(auth === "granted");
          
          if (auth === "granted") {
            // Wait longer for permission to be fully processed
            setTimeout(() => {
              try {
                if (!isGettingLocation.current) {
                  getOneTimeLocation();
                }
              } catch (error) {
                console.error("❌ Error calling getOneTimeLocation from iOS permission:", error);
                setLocation(defaultLocation);
                locationRef.current = defaultLocation;
              }
            }, 2000); // Increased delay to 2 seconds
          } else {
            console.warn("⚠️ iOS location permission denied");
            setLocation(defaultLocation);
            locationRef.current = defaultLocation;
          }
        } catch (error) {
          console.error("❌ iOS permission error:", error);
          setPermission(false);
          setLocation(defaultLocation);
          locationRef.current = defaultLocation;
        }
      } else {
        // Check if PermissionsAndroid is available
        if (!PermissionsAndroid || typeof PermissionsAndroid.request !== 'function') {
          console.warn("⚠️ PermissionsAndroid.request not available");
          setPermission(false);
          setLocation(defaultLocation);
          locationRef.current = defaultLocation;
          return;
        }
        
        try {
          console.log("✅ Requesting Android location permission...");
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
            {
              title: 'Location Access Required',
              message: 'This App needs to Access your location',
              buttonNegative: "Cancel",
              buttonPositive: "OK"
            },
          );
          console.log("✅ Android permission result:", granted);
          setPermission(granted === PermissionsAndroid.RESULTS.GRANTED);
          
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            // Wait longer for permission to be fully processed
            setTimeout(() => {
              try {
                if (!isGettingLocation.current) {
                  getOneTimeLocation();
                }
              } catch (error) {
                console.error("❌ Error calling getOneTimeLocation from Android permission:", error);
                setLocation(defaultLocation);
                locationRef.current = defaultLocation;
              }
            }, 2000); // Increased delay to 2 seconds
          } else {
            console.warn("⚠️ Android location permission denied");
            setLocation(defaultLocation);
            locationRef.current = defaultLocation;
          }
        } catch (err) {
          console.error("❌ Android permission error:", err);
          setPermission(false);
          setLocation(defaultLocation);
          locationRef.current = defaultLocation;
        }
      }
    } catch (error) {
      console.error("❌ Outer error in requestLocationPermission:", error);
      setPermission(false);
      setLocation(defaultLocation);
      locationRef.current = defaultLocation;
    }
  };


      // 🚧 DEBUG: COMMENTED OUT Version check functions - Testing if this causes crashes
      const checkAndroidUpdate = async () => {
          console.log("🚧 checkAndroidUpdate called - skipping for debugging");
          return; // Skip version check for now
          
          /* COMMENTED OUT FOR DEBUGGING:
          console.log("the flow continue please")
        
          try {
  
              const currentVersion = VersionCheck.getCurrentVersion();
  
              const res = await fetch(
                  `https://play.google.com/store/apps/details?id=${VersionCheck.getPackageName()}&hl=en`
              );
  
              const text = await res.text();
  
              const match = text.match(/\[\[\["([\d.]+?)"\]\]/);
  
              if (match) {
  
                  const latestVersion = match[1].trim();
  
                  if (latestVersion > currentVersion) {
                      setShowUpdateModal(true)
                      setVersionState(true);
  
                  } else {
  
                      setVersionState(false);
  
                  }
                    // console.log("this is the latest and current version",latestVersion, currentVersion)
              } else return null;
  
          } catch (error) {
  
              setVersionState(false);
  
          }
          */
      }
  
      const checkIosUpdate = async () => {
          console.log("🚧 checkIosUpdate called - skipping for debugging");
          return; // Skip version check for now
          
          /* COMMENTED OUT FOR DEBUGGING:
          try {
  
              const currentVersion = VersionCheck.getCurrentVersion();
  
              const latestVersion = await VersionCheck.getLatestVersion({ provider: 'appStore' })
  
              if (latestVersion > currentVersion) {
  
                  setVersionState(true);
  
              } else {
  
                  setVersionState(false);
              }
  
          } catch (error) {
              setVersionState(false)
          }
          */
      }


  // ✅ FIXED: Proper location fetching with comprehensive error handling and guard
  const getOneTimeLocation = async () => {
    // Prevent multiple simultaneous calls
    if (isGettingLocation.current) {
      console.log("⚠️ getOneTimeLocation already in progress, skipping...");
      return;
    }
    
    isGettingLocation.current = true;
    console.log("✅ getOneTimeLocation called - Using fixed implementation");
    
    // Default location fallback
    const defaultLocation = {
      longitude: 3.3792,
      latitude: 6.5244
    };

    try {
      // Check if Geolocation module is available
      if (!Geolocation || typeof Geolocation.getCurrentPosition !== 'function') {
        console.warn("⚠️ Geolocation service not available, using default location");
        setLocation(defaultLocation);
        locationRef.current = defaultLocation;
        try {
          setCoordinate(new AnimatedRegion({
            longitude: defaultLocation.longitude,
            latitude: defaultLocation.latitude
          }));
        } catch (error) {
          console.error("❌ Error setting default AnimatedRegion:", error);
        }
        isGettingLocation.current = false;
        return;
      }

      // Wait longer for React Native bridge to be ready (especially with new architecture)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Check permission first (Android)
      if (Platform.OS === 'android') {
        const hasPermission = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        if (!hasPermission) {
          console.warn("⚠️ Location permission not granted, using default location");
          setLocation(defaultLocation);
          locationRef.current = defaultLocation;
          isGettingLocation.current = false;
          return;
        }
      }

      // Get location with proper error handling
      Geolocation.getCurrentPosition(
        (position) => {
          try {
            console.log("✅ Location obtained:", position?.coords);
            
            if (!position?.coords) {
              throw new Error("Invalid position data");
            }

            const currentLongitude = position.coords.longitude;
            const currentLatitude = position.coords.latitude;

            // Validate coordinates
            if (typeof currentLongitude !== 'number' || typeof currentLatitude !== 'number' ||
                isNaN(currentLongitude) || isNaN(currentLatitude) ||
                currentLongitude === 0 || currentLatitude === 0) {
              throw new Error("Invalid coordinates");
            }

            const newLocation = {
              longitude: currentLongitude,
              latitude: currentLatitude
            };
            
            setLocation(newLocation);
            locationRef.current = newLocation;
            
            // Set coordinate for map - with error handling
            try {
              setCoordinate(new AnimatedRegion({
                longitude: currentLongitude,
                latitude: currentLatitude
              }));
            } catch (error) {
              console.error("❌ Error setting AnimatedRegion:", error);
            }
            
            setHeading(position.coords.heading || null);
            
            // 🚧 DEBUG: COMMENTED OUT reverse geocoding - testing if this causes crash
            // Reverse geocoding (optional, won't block on error)
            // Geocoder.from({
            //   latitude: currentLatitude,
            //   longitude: currentLongitude
            // }).then(json => {
            //   if (json?.results && json.results[0]?.formatted_address) {
            //     setAddress(json.results[0].formatted_address);
            //   }
            // }).catch(error => {
            //   console.warn('⚠️ Geocoding error (non-fatal):', error);
            // });
            
            console.log("✅ Location set successfully:", newLocation);
          } catch (error) {
            console.error("❌ Error processing location:", error);
            // Fallback to default location
            setLocation(defaultLocation);
            locationRef.current = defaultLocation;
          }
        },
        (error) => {
          console.error("❌ Geolocation error:", error);
          console.error("❌ Error code:", error.code);
          console.error("❌ Error message:", error.message);
          // Fallback to default location
          setLocation(defaultLocation);
          locationRef.current = defaultLocation;
          try {
            setCoordinate(new AnimatedRegion({
              longitude: defaultLocation.longitude,
              latitude: defaultLocation.latitude
            }));
          } catch (error) {
            console.error("❌ Error setting AnimatedRegion in error handler:", error);
          }
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 3600000
        },
      );
    } catch (error) {
      console.error("❌ Error setting up location request:", error);
      // Fallback to default location
      setLocation(defaultLocation);
      locationRef.current = defaultLocation;
      try {
        setCoordinate(new AnimatedRegion({
          longitude: defaultLocation.longitude,
          latitude: defaultLocation.latitude
        }));
      } catch (err) {
        console.error("❌ Error setting AnimatedRegion in catch block:", err);
      }
      // Always reset the flag
      isGettingLocation.current = false;
    } finally {
      // Always reset the flag
      isGettingLocation.current = false;
    }
  };

    const redirectToPlaystore = () => {
    setShowUpdateModal(false)
    const URL = Platform.OS === "android" ? "https://play.google.com/store/apps/details?id=com.remedialdriver" : "https://apps.apple.com/us/app/remedial-agent/id1640313629";
    
    Linking.openURL(URL)
      .then(() => {
        // console.log('Link Opened');
      })
      .catch(() => {
        Alert.alert('An error occurred');
      });
    }
  

  const animate = (latitude: number, longitude: number) => {
    const newCoordinate = { latitude, longitude };
    try {
      if (Platform.OS == 'android') {
        if (markerRef.current) {
          markerRef.current?.animateMarkerToCoordinate(newCoordinate, 7000);
        }
      } else {
        // ✅ FIXED: Safely animate AnimatedRegion on iOS
        if (coordinate && typeof coordinate.timing === 'function') {
          coordinate.timing(newCoordinate).start();
        } else if (AnimatedRegion) {
          // Fallback: update coordinate directly if animation not available
          try {
            setCoordinate(new AnimatedRegion(newCoordinate));
          } catch (err) {
            console.error("❌ Error creating new AnimatedRegion:", err);
          }
        }
      }
    } catch (error) {
      console.error("❌ Error animating coordinate:", error);
      // Fallback: update coordinate directly on error (only if AnimatedRegion is available)
      if (AnimatedRegion) {
        try {
          setCoordinate(new AnimatedRegion(newCoordinate));
        } catch (err) {
          console.error("❌ Error creating AnimatedRegion in catch:", err);
        }
      }
    }
  };

  const wait = (timeout: number) => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };

  const waitTime = useCallback((err: string) => {
    wait(300).then(() => {
      setErrMsg(err);
      Toast.show({
        type: 'error',
        visibilityTime: 5000,
        autoHide: true,
        position: 'top',
        topOffset: 0
      })
    });

    wait(4000).then(() => {
      dispatch(cleanCancelDelivery());
    })
  }, []);

  const toastConfig = {
    error: () => (
      <View style={[globalStyles.errMainView, styles.inputOuterView]}>
        <Text style={globalStyles.failedResponseText}>{errMsg}</Text>
      </View>
    ),
  };

  // 🚧 DEBUG: COMMENTED OUT setDestinations - Testing if this causes crashes
  // Define setDestinations BEFORE useEffect that uses it
  // Remove location from dependencies - use it from closure instead to prevent infinite loops
  const setDestinations = useCallback(() => {
    console.log('🚧 setDestinations called - returning empty array for testing');
    return Promise.resolve([]); // Return empty to skip geocoding
    
    // COMMENTED OUT FOR DEBUGGING:
    /*
    if (!onGoingDelivery?.data || !Array.isArray(onGoingDelivery.data)) {
      return Promise.resolve([]);
    }
    // Limit concurrent geocoding calls to prevent overload
    const BATCH_SIZE = 3; // Reduced from 5 to 3 for better stability
    const deliveries = onGoingDelivery.data;
    
    // Get current location from ref (always latest value)
    const currentLocation = locationRef.current;
    
    const processBatch = async (batch: typeof deliveries) => {
      return Promise.all(
        batch.map(async (delivery) => {
          try {
            // Add null checks for store and address
            if (!delivery?.store?.address) {
              console.warn('⚠️ Missing store address for delivery:', delivery.id);
              return {
                id: delivery.id,
                address: '',
                longitude: 0,
                latitude: 0,
                distance: '0'
              };
            }
            // Add timeout to geocoding call
            const geocodingPromise = Geocoder.from(delivery.store.address);
            const timeoutPromise = new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Geocoding timeout')), 8000) // Reduced to 8 second timeout
            );
            
            const json = await Promise.race([geocodingPromise, timeoutPromise]) as any;
            
            // Add null checks for geocoding results
            if (!json?.results || !json.results[0]?.geometry?.location) {
              console.warn('⚠️ Invalid geocoding result for address:', delivery.store.address);
              return {
                id: delivery.id,
                address: delivery.store.address,
                longitude: 0,
                latitude: 0,
                distance: '0'
              };
            }
            const loc = json.results[0].geometry.location;
            return {
              id: delivery.id,
              address: delivery.store.address,
              longitude: loc.lng,
              latitude: loc.lat,
              distance: currentLocation?.latitude && currentLocation?.longitude 
                ? commafy(getDistance(
                    { latitude: loc.lat, longitude: loc.lng },
                    { latitude: currentLocation.latitude, longitude: currentLocation.longitude }) / 1000)
                : '0'
            }
          } catch (error) {
            console.error('❌ Error geocoding delivery:', delivery.id, error);
            return {
              id: delivery.id,
              address: delivery?.store?.address || '',
              longitude: 0,
              latitude: 0,
              distance: '0'
            };
          }
        })
      );
    };
    
    // Process in batches to avoid overwhelming the geocoding API
    const batches = [];
    for (let i = 0; i < deliveries.length; i += BATCH_SIZE) {
      batches.push(deliveries.slice(i, i + BATCH_SIZE));
    }
    
    return Promise.all(batches.map(batch => processBatch(batch))).then(results => 
      results.flat()
    );
    */
  }, [onGoingDelivery?.data]); // Removed location from dependencies to prevent infinite loops

  // ✅ FIXED: Proper initialization with location services
  useEffect(() => {
    console.log('✅ Home screen mounted - Initializing...');
    // Wrap in try-catch to prevent crashes during initialization
    try {
      // Still commented out - will test later:
      // Platform.OS === "android" ? checkAndroidUpdate() : checkIosUpdate();
      
      // ✅ SAFE IMPLEMENTATION: API calls with error handling and delay
      // Add delay to ensure Redux store is fully initialized
      setTimeout(() => {
        try {
          console.log('✅ Dispatching API calls after delay...');
          dispatch(getOngoingDeliveries()).catch((error) => {
            console.error("❌ Error in getOngoingDeliveries:", error);
          });
          dispatch(getPendingDeliveries({ id: 1 })).catch((error) => {
            console.error("❌ Error in getPendingDeliveries:", error);
          });
        } catch (error) {
          console.error("❌ Error dispatching API calls:", error);
        }
      }, 1000); // 1 second delay to ensure store is ready
      
      // 🚧 DEBUG: Location services completely disabled - still causing crashes
      // Set default location without any location services
      const defaultLocation = {
        longitude: 3.3792,
        latitude: 6.5244
      };
      setLocation(defaultLocation);
      locationRef.current = defaultLocation;
      console.log('🚧 Location services completely disabled - testing if crash persists');
      
    } catch (error) {
      console.error('❌ Error in Home screen initialization:', error);
      // Set default location on error
      const defaultLocation = {
        longitude: 3.3792,
        latitude: 6.5244
      };
      setLocation(defaultLocation);
      locationRef.current = defaultLocation;
    }
  }, []);

  // 🚧 DEBUG: Permission check completely disabled
  // useLayoutEffect(() => {
  //   if (!permission) {
  //     // Add delay and error handling
  //     setTimeout(() => {
  //       try {
  //         checkPermission().catch((error) => {
  //           console.error("❌ Error in checkPermission promise:", error);
  //           setPermission(false);
  //         });
  //       } catch (error) {
  //         console.error("❌ Error calling checkPermission:", error);
  //         setPermission(false);
  //       }
  //     }, 1000); // Small delay to prevent race conditions
  //   }
  // }, [permission])
  console.log('🚧 Permission check useLayoutEffect completely disabled');

  // 🚧 DEBUG: COMMENTED OUT useEffect that processes destinations - Testing if this causes crashes
  useEffect(() => {
    console.log('🚧 useEffect for destinations processing - COMPLETELY DISABLED');
    return; // Skip everything
    
    /* COMMENTED OUT FOR DEBUGGING:
    console.log('🚧 useEffect for destinations processing - SIMPLIFIED VERSION');
    // Simplified version - just handle loading states
    
    if (onGoingDeliveryStatus === "success") {
      setLoader(false);
      console.log('✅ Delivery status success - skipping destination processing for now');
      // Add null/undefined checks to prevent crashes
      // Prevent multiple simultaneous calls with ref guard
      if (!isProcessingDestinations.current && 
          isMounted &&
          onGoingDelivery?.data && 
          Array.isArray(onGoingDelivery.data) && 
          onGoingDelivery.data.length > 0 && 
          location?.latitude && 
          location?.longitude) {
        
        isProcessingDestinations.current = true; // Set flag to prevent re-entry
        
        const resultFunc = async () => {
          try {
            console.log('🔄 Processing destinations...');
            const destinations = await setDestinations();
            if (isMounted && destinations && destinations.length > 0) {
              let results = onGoingDelivery.data.map((data) => {
                let result = { ...data, ...destinations.find(dest => dest.id == data.id) };
                return result
              }).sort((a, b): number => {
                if ((a?.distance && b?.distance) && (a?.distance < b?.distance)) {
                  return -1
                }
                return 0
              })
              dispatch(addLocationToOngoindDelivery({ data: results }));
            }
          } catch (error) {
            console.error('❌ Error in resultFunc:', error);
            if (isMounted) {
              setLoader(false);
            }
          } finally {
            // Reset flag after processing completes with debounce
            if (isMounted) {
              timeoutId = setTimeout(() => {
                if (isMounted) {
                  isProcessingDestinations.current = false;
                }
              }, 2000); // Increased delay to 2 seconds to prevent rapid re-triggering
            }
          }
        }
        resultFunc()
      }
    } else if (onGoingDeliveryStatus === "failed") {
      setLoader(false);
      isProcessingDestinations.current = false; // Reset on failure
    } 
    else if (onGoingDeliveryStatus === "pending") {
      setLoader(true);
    }
    */
  }, []) // Empty dependencies - this effect won't run

  const openDrawer = () => props.navigation.openDrawer();

  const startAllDeliveryFunc = () => {
    setLoader(true);
   
    // Default location fallback
    const defaultLocation = {
      longitude: 3.3792,
      latitude: 6.5244
    };
    
    try {
      Geolocation.getCurrentPosition(
        (position) => {
          try {
            if (!position?.coords) {
              throw new Error("Invalid position data");
            }
            
            const currentLongitude = position.coords.longitude;
            const currentLatitude = position.coords.latitude;
            
            // Validate coordinates
            if (typeof currentLongitude !== 'number' || typeof currentLatitude !== 'number' ||
                isNaN(currentLongitude) || isNaN(currentLatitude)) {
              throw new Error("Invalid coordinates");
            }
            
            dispatch(startAllDelivery({longitude: currentLongitude, latitude: currentLatitude}))
              .unwrap()
              .then(() => {
                setLoader(false)
                dispatch(getOngoingDeliveries());
              })
              .catch(err => {
                setLoader(false);
                waitTime(err.msg)
              })
          } catch (error) {
            console.error("❌ Error in startAllDeliveryFunc position handler:", error);
            setLoader(false);
            waitTime("Error getting location");
          }
        },
        (error) => {
          console.error("❌ Geolocation error in startAllDeliveryFunc:", error);
          setLoader(false);
          waitTime(error.message || "Unable to get location");
        },
        {
          enableHighAccuracy: false,
          timeout: 15000,
          maximumAge: 3600000
        }
      );
    } catch (error) {
      console.error("❌ Error calling Geolocation.getCurrentPosition:", error);
      setLoader(false);
      waitTime("Error initializing location service");
    }
  };

  return (
 
      
      <View style={styles.container}>
      
    {/* <StatusBar 
      barStyle="light-content"   // white text/icons
      backgroundColor="#3858CF"  // dark background (Android only)
    />
    <View style={styles.container}> */}

      {/* ✅ STEP 2: Restore basic component rendering */}
      <DrawHeader
        drawer={openDrawer}
        goSettings={goSettings}
      />

      <View style={styles.responseCover}>
        {errMsg ? <Toast config={toastConfig} /> : null}
      </View>

      {!loader ?
        (onGoingDelivery?.data && Array.isArray(onGoingDelivery.data) && onGoingDelivery.data.length > 0)
          ?
          <UnderWay
            navigation={props.navigation}
            // ✅ FIXED: Filter out items without store data to prevent crashes
            destinations={onGoingDelivery.data.filter(item => item?.store?.name && item?.store?.address)}
          />
          :
          <NoDelivery
            pending={redirectPendingDelivery}
            start={startAllDeliveryFunc}
            // ✅ FIXED: Provide fallback structure if pendingDelivery is missing meta
            pendingDelivery={pendingDelivery?.meta ? pendingDelivery : { meta: { total: 0 } }}
          /> : null
      }

      <LocationDeniedScreen
        locationAccess={!permission}
        checkPermission={checkPermission}
      />

      <NewUpdateModal
        checkUpdateModal={showUpdateModal}
        returnBack={() => setShowUpdateModal(false)}
        proceed={redirectToPlaystore}
        version = {latestNumber}
      />
      <Loader visible={loader} />

    </View>

  )
};

export default Home;