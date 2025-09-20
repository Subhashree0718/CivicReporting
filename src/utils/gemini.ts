import axios from 'axios';

const GEMINI_API_URL = 'https://api.gemini.google.com/v1/images:describe';
const API_KEY = 'AIzaSyBtXV2jYP572FnMtb24fBHPjlVKSSEzV9Y'; // Replace with your actual Gemini API key

export const getImageDescription = async (imageUri: string): Promise<string> => {
  try {
    const response = await axios.post(
      GEMINI_API_URL,
      {
        image: {
          uri: imageUri,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.description || 'No description available.';
  } catch (error) {
    console.error('Error fetching image description:', error);
    return 'Failed to generate description.';
  }
};
