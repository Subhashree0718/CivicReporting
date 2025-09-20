import AsyncStorage from "@react-native-async-storage/async-storage";

const DRAFTS_KEY = "citizen_drafts";

export const saveDraft = async (draft: any) => {
  try {
    const existing = await AsyncStorage.getItem(DRAFTS_KEY);
    const drafts = existing ? JSON.parse(existing) : [];
    drafts.push(draft);
    await AsyncStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch (e) {
    console.log("Error saving draft:", e);
  }
};

export const getDrafts = async () => {
  try {
    const existing = await AsyncStorage.getItem(DRAFTS_KEY);
    return existing ? JSON.parse(existing) : [];
  } catch (e) {
    console.log("Error fetching drafts:", e);
    return [];
  }
};

export const deleteDraft = async (index: number) => {
  try {
    const existing = await AsyncStorage.getItem(DRAFTS_KEY);
    if (!existing) return;
    const drafts = JSON.parse(existing);
    drafts.splice(index, 1);
    await AsyncStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  } catch (e) {
    console.log("Error deleting draft:", e);
  }
};
