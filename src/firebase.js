import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "FAKE_API_KEY",
  authDomain: "loopvia-app.firebaseapp.com",
  projectId: "loopvia-app",
  storageBucket: "loopvia-app.appspot.com",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:fakeappid"
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
