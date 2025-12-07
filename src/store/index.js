import {create} from 'zustand';

const useMacbookStore = create((set) => ({
    color: '#2e2c2e',
    setColor : (color) => set({color},)
}))