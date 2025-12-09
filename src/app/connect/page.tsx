"use client";
import { useRouter } from "next/navigation";
const clientId = process.env.NEXT_PUBLIC_GHL_CLIENT_ID!;
const redirectUri = process.env.NEXT_PUBLIC_GHL_REDIRECT_URI!;
const authUrl = `https://marketplace.gohighlevel.com/oauth/chooselocation?response_type=code&redirect_uri=${redirectUri}&client_id=${clientId}&scope=locations.readonly+locations.write+users.readonly+contacts.readonly+contacts.write+invoices.readonly+invoices.write&version_id=68f802ec8076a49aa624b5a4`;



export default function ConnectGHLPage() {

console.log(clientId, redirectUri)


 const router = useRouter()

  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4">Connect GoHighLevel</h1>
      <button
        onClick={()=> router.push(authUrl)}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Connect with GoHighLevel
      </button>
    </main>
  );
}
