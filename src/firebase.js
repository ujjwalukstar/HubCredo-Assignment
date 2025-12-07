import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD3nlMEHV0RJfjkvk-3LBUSg_31AmIg3Oo",
  authDomain: "hubcredo-22fb1.firebaseapp.com",
  projectId: "hubcredo-22fb1",
  storageBucket: "hubcredo-22fb1.firebasestorage.app",
  messagingSenderId: "589497904724",
  appId: "1:589497904724:web:7086c5b8ca7e223f8107c1",
  measurementId: "G-G5T97MR87C",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export { auth };
