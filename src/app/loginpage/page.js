'use client'
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../lib/firebase";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation"; // App Router navigation

export default function GoogleLogin() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      console.log(result.user);

      // Redirect to home after 2 seconds
      setTimeout(() => {
        router.push("/");
      }, 2000);

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      {!user ? (
        <button
          onClick={handleGoogleLogin}
          className="flex items-center gap-3 px-6 py-3 bg-white border border-gray-300 rounded-md shadow hover:shadow-lg transition-all duration-200"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            alt="Google Logo"
            className="w-6 h-6"
          />
          <span className="font-medium text-gray-700">Sign in with Google</span>
        </button>
      ) : (
        <div className="flex flex-col items-center gap-3 bg-white p-6 rounded-md shadow-lg">
          <img
            src={user.photoURL}
            alt="profile"
            className="rounded-full w-20 h-20"
          />
          <h2 className="text-xl font-semibold">Welcome, {user.displayName}</h2>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-500">Redirecting to home...</p>
        </div>
      )}
    </div>
  );
}
