import React, { useState } from "react";
import { addMatch, getMatches } from "../api";

export default function TestMatch() {
  const [user1, setUser1] = useState("10");
  const [user2, setUser2] = useState("9");
  const [result, setResult] = useState("");
  const [matches, setMatches] = useState([]);

  const handleTest = async () => {
    setResult("Testing...");
    console.log("=== TEST MATCH START ===");
    
    try {
      const matchData = {
        user1_id: Number(user1),
        user2_id: Number(user2),
        status: "pending"
      };
      
      console.log("Sending:", matchData);
      const response = await addMatch(matchData);
      console.log("Response:", response);
      
      setResult(`✅ Success: ${JSON.stringify(response)}`);
      
      // Fetch updated matches
      const allMatches = await getMatches();
      console.log("All matches:", allMatches);
      setMatches(allMatches);
      
    } catch (error) {
      console.error("Error:", error);
      setResult(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className="container mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">🧪 Match API Test</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block mb-2">User 1 ID:</label>
          <input 
            type="number" 
            value={user1} 
            onChange={e => setUser1(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        
        <div>
          <label className="block mb-2">User 2 ID:</label>
          <input 
            type="number" 
            value={user2} 
            onChange={e => setUser2(e.target.value)}
            className="border p-2 rounded w-full"
          />
        </div>
        
        <button 
          onClick={handleTest}
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          Test Create Match
        </button>
        
        {result && (
          <div className={`p-4 rounded ${result.includes('✅') ? 'bg-green-100' : 'bg-red-100'}`}>
            <pre className="whitespace-pre-wrap">{result}</pre>
          </div>
        )}
        
        {matches.length > 0 && (
          <div className="mt-6">
            <h3 className="font-bold mb-2">Current Matches in DB:</h3>
            <div className="space-y-2">
              {matches.map(m => (
                <div key={m.match_id} className="p-2 bg-gray-100 rounded text-sm">
                  Match #{m.match_id}: User {m.user1_id} ↔ User {m.user2_id} ({m.status})
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      <div className="mt-6 p-4 bg-yellow-50 rounded">
        <p className="text-sm">
          <strong>Instructions:</strong> Open browser DevTools (F12) → Console tab to see detailed logs.
          This page directly tests the match creation API without needing login.
        </p>
      </div>
    </div>
  );
}
