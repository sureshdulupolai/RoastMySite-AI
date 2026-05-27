import { simulateLatency } from './axios';
import { DUMMY_USERS, generateToken, verifyToken } from '../mock/mockAuth';
import { safeStorage } from '../../utils/localStorage';

// Initialize mock users in localStorage if they don't exist
if (!safeStorage.getItem('roastmysite_users')) {
  safeStorage.setItem('roastmysite_users', DUMMY_USERS);
}

export const authApi = {
  login: async (email, password) => {
    await simulateLatency(800);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    safeStorage.setItem('roastmysite_session', token);
    
    return { user, token };
  },

  register: async (name, email, password) => {
    await simulateLatency(1000);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    
    if (users.find(u => u.email === email)) {
      throw new Error("User with this email already exists");
    }

    const newUser = {
      id: `user-${Date.now()}`,
      email,
      password,
      role: "user",
      name,
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
      connectedGoogleAccount: null,
      selectedAiSource: "platform",
      aiProviders: {
        gemini: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 200 },
        openai: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 500 },
        claude: { connected: false, apiKey: "", requestsUsed: 0, totalCredits: 300 }
      },
      platformCredits: {
        used: 0,
        total: 10
      }
    };

    users.push(newUser);
    safeStorage.setItem('roastmysite_users', users);

    const token = generateToken({ id: newUser.id, email: newUser.email, role: newUser.role });
    safeStorage.setItem('roastmysite_session', token);

    return { user: newUser, token };
  },

  getCurrentUser: async () => {
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) return null;

    const payload = verifyToken(token);
    if (!payload) {
      safeStorage.removeItem('roastmysite_session');
      return null;
    }

    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const user = users.find(u => u.id === payload.id);
    
    if (!user) {
      safeStorage.removeItem('roastmysite_session');
      return null;
    }

    return user;
  },

  connectGoogleAccount: async (email, name, avatar) => {
    await simulateLatency(600);
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) throw new Error("Unauthorized");

    const payload = verifyToken(token);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const userIdx = users.findIndex(u => u.id === payload.id);

    if (userIdx === -1) throw new Error("User not found");

    users[userIdx].connectedGoogleAccount = email;
    users[userIdx].name = name || users[userIdx].name;
    users[userIdx].avatar = avatar || users[userIdx].avatar;

    safeStorage.setItem('roastmysite_users', users);
    return users[userIdx];
  },

  disconnectGoogleAccount: async () => {
    await simulateLatency(400);
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) throw new Error("Unauthorized");

    const payload = verifyToken(token);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const userIdx = users.findIndex(u => u.id === payload.id);

    if (userIdx === -1) throw new Error("User not found");

    users[userIdx].connectedGoogleAccount = null;
    safeStorage.setItem('roastmysite_users', users);
    return users[userIdx];
  },

  updateAiProviderKey: async (provider, apiKey) => {
    await simulateLatency(500);
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) throw new Error("Unauthorized");

    const payload = verifyToken(token);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const userIdx = users.findIndex(u => u.id === payload.id);

    if (userIdx === -1) throw new Error("User not found");

    const activeProvider = users[userIdx].aiProviders[provider];
    if (apiKey.trim()) {
      activeProvider.connected = true;
      activeProvider.apiKey = apiKey;
    } else {
      activeProvider.connected = false;
      activeProvider.apiKey = "";
    }

    safeStorage.setItem('roastmysite_users', users);
    return users[userIdx];
  },

  selectAiSource: async (source) => {
    await simulateLatency(300);
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) throw new Error("Unauthorized");

    const payload = verifyToken(token);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const userIdx = users.findIndex(u => u.id === payload.id);

    if (userIdx === -1) throw new Error("User not found");

    users[userIdx].selectedAiSource = source;
    safeStorage.setItem('roastmysite_users', users);
    return users[userIdx];
  },

  incrementUsage: async () => {
    const token = safeStorage.getItem('roastmysite_session');
    if (!token) return null;

    const payload = verifyToken(token);
    const users = safeStorage.getItem('roastmysite_users') || DUMMY_USERS;
    const userIdx = users.findIndex(u => u.id === payload.id);

    if (userIdx !== -1) {
      const user = users[userIdx];
      const source = user.selectedAiSource;
      if (source === "platform") {
        user.platformCredits.used += 1;
      } else if (user.aiProviders[source]) {
        user.aiProviders[source].requestsUsed += 1;
      }
      safeStorage.setItem('roastmysite_users', users);
      return user;
    }
    return null;
  }
};
