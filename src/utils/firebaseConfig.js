// import {initializeApp} from 'firebase/app';
// import {initializeAuth, getReactNativePersistence} from 'firebase/auth';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import {firestore, getFirestore} from 'firebase/firestore';
// import {Firebase, getAuth} from '@react-native-firebase/auth';

// const firebaseConfig = {
//   apiKey: 'AIzaSyAyEXqtXAw4r44MHD0bLg8csekIaFbtnwU',
//   authDomain: 'vlabapp-3f92e.firebaseapp.com',
//   projectId: 'vlabapp-3f92e',
//   storageBucket: 'vlabapp-3f92e.appspot.com',
//   messagingSenderId: '709527501291',
//   appId: '1:709527501291:android:87368b23891d0e784281ae',
// };

// const app = initializeApp(firebaseConfig);
// console.log('Firebase initialized');
// // const db = getFirestore(app);
// const db = Firebase.firestore(app);
// const auth = getAuth(app);

// // const auth = initializeAuth(app, {
// //   persistence: getReactNativePersistence(AsyncStorage),
// // });

// export {app, auth, db};

// 2nd method

// import { initializeApp } from 'firebase/app';
// import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
//   apiKey: 'AIzaSyAyEXqtXAw4r44MHD0bLg8csekIaFbtnwU',
//   authDomain: 'vlabapp-3f92e.firebaseapp.com',
//   projectId: 'vlabapp-3f92e',
//   storageBucket: 'vlabapp-3f92e.appspot.com',
//   messagingSenderId: '709527501291',
//   appId: '1:709527501291:android:87368b23891d0e784281ae',
// };

// const app = initializeApp(firebaseConfig);
// console.log('Firebase initialized');

// const auth = initializeAuth(app, {
//   persistence: getReactNativePersistence(AsyncStorage),
// });

// const db = getFirestore(app);

// export { app, db, auth };

// 3rd method
import {initializeApp} from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getFirestore} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyAyEXqtXAw4r44MHD0bLg8csekIaFbtnwU',
  authDomain: 'vlabapp-3f92e.firebaseapp.com',
  projectId: 'vlabapp-3f92e',
  storageBucket: 'vlabapp-3f92e.appspot.com',
  messagingSenderId: '709527501291',
  appId: '1:709527501291:android:87368b23891d0e784281ae',
};

const app = initializeApp(firebaseConfig);
console.log('Firebase initialized');

let auth;
try {
  auth = getAuth(app);
} catch (error) {
  if (error.code === 'auth/already-initialized') {
    const auth = initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage),
    });
  } else {
    throw error;
  }
}

const db = getFirestore(app);

export {app, db, auth};
