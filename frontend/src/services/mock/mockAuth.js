/**
 * Mock Auth Data and Helper Functions
 */

export const DUMMY_USERS = [
  {
    id: "user-1",
    email: "user@roastmysite.ai",
    password: "password123",
    role: "user",
    name: "Alex Developer",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80",
    connectedGoogleAccount: null,
    selectedAiSource: "platform",
    aiProviders: {
      gemini: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 200 },
      openai: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 500 },
      claude: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 300 }
    },
    platformCredits: {
      used: 14,
      total: 100
    }
  },
  {
    id: "admin-1",
    email: "admin@roastmysite.ai",
    password: "admin123",
    role: "admin",
    name: "Sarah Architect (Admin)",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    connectedGoogleAccount: "sarah.admin@gmail.com",
    selectedAiSource: "platform",
    aiProviders: {
      gemini: { connected: true, apiKey: "AIzaSyD-mock-gemini-key-12345", requestsUsed: 42, totalCredits: 1000 },
      openai: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 500 },
      claude: { connected: true, apiKey: "sk-ant-mock-claude-key-54321", requestsUsed: 120, totalCredits: 2500 }
    },
    platformCredits: {
      used: 5,
      total: 1000
    }
  }
];

export const GOOGLE_ACCOUNTS = [
  {
    email: "alex.dev@gmail.com",
    name: "Alex Developer",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    email: "sarah.design@gmail.com",
    name: "Sarah Designer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    email: "roaster.pro@gmail.com",
    name: "Professional Roaster",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export function generateToken(payload) {
  // Simple base64 mock JWT
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const data = btoa(JSON.stringify(payload));
  const signature = "mock_signature_roast_my_site";
  return `${header}.${data}.${signature}`;
}

export function verifyToken(token) {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    return payload;
  } catch (e) {
    return null;
  }
}
