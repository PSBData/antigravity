const API_URL = 'http://localhost:3001/api/history';

export const dbService = {
  getHistory: async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Network response was not ok');
      return await response.json();
    } catch (error) {
      console.error("Error fetching history from backend:", error);
      // Fallback for when backend is down
      return [];
    }
  },
  
  saveScript: async (script, params) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ script, params })
      });
      if (!response.ok) throw new Error('Failed to save to database');
      return await response.json();
    } catch (error) {
      console.error("Error saving script to backend:", error);
      return null;
    }
  }
};
