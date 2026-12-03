const memoryFallback = new Map();
import { createMMKV } from 'react-native-mmkv'// eslint-disable-line

const hasLocalStorage = () => {
    try {
        return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
    } catch {
        return false;
    }
};

export const storage = {
    set: (key, value) => {
        if (hasLocalStorage()) {
            window.localStorage.setItem(key, value);
        } else {
            memoryFallback.set(key, value);
        }
    },
    getString: (key) => {
        if (hasLocalStorage()) {
            return window.localStorage.getItem(key) ?? undefined;
        }
        return memoryFallback.get(key);
    },
    remove: (key) => {
        if (hasLocalStorage()) {
            window.localStorage.removeItem(key);
        }
        else {
            memoryFallback.delete(key);
        }
    },
};

export const setItem = (key, value) => {
    storage.set(key, JSON.stringify(value));
};

export const getItem = (key) => {
    const value = storage.getString(key);
    return value ? JSON.parse(value) : null;
};

export const removeItem = (key) => {
    storage.remove(key);
};