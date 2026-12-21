import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { DEFAULT_SELECTED, SEED_NOTES } from '../constants/products';
import { readJSON, writeJSON } from './storage';

const STORAGE_KEY = 'kitchen-home-v1';
const AppContext = createContext(null);

const initialState = {
  hydrated: false,
  user: null,
  selected: DEFAULT_SELECTED,
  custom: [],
  notes: [],
  remind: true,
};

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };

    case 'LOGIN':
      return {
        ...state,
        user: action.user,
        notes: state.notes.length ? state.notes : SEED_NOTES,
        selected: state.selected.length ? state.selected : DEFAULT_SELECTED,
      };

    case 'LOGOUT':
      return { ...state, user: null };

    case 'TOGGLE_PRODUCT':
      return {
        ...state,
        selected: state.selected.includes(action.id)
          ? state.selected.filter((id) => id !== action.id)
          : [...state.selected, action.id],
      };

    case 'ADD_CUSTOM': {
      const name = String(action.name).trim();
      if (!name) return state;
      if (state.custom.some((c) => c.name.toLowerCase() === name.toLowerCase())) return state;
      const item = { id: 'custom-' + Date.now(), name, emoji: '🧺' };
      return { ...state, custom: [...state.custom, item], selected: [...state.selected, item.id] };
    }

    case 'CONSUME_PRODUCTS':
      return { ...state, selected: state.selected.filter((id) => !action.ids.includes(id)) };

    case 'ADD_NOTE':
      return {
        ...state,
        notes: [{ id: 'note-' + Date.now(), title: action.title, text: action.text }, ...state.notes],
      };

    case 'UPDATE_NOTE':
      return { ...state, notes: state.notes.map((n) => (n.id === action.note.id ? action.note : n)) };

    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.id) };

    case 'SET_REMIND':
      return { ...state, remind: action.value };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await readJSON(STORAGE_KEY);
      if (mounted) dispatch({ type: 'HYDRATE', payload: saved || {} });
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const { hydrated, ...persisted } = state;
    writeJSON(STORAGE_KEY, persisted);
  }, [state]);

  const value = useMemo(() => ({
    ...state,
    login: (user) => dispatch({ type: 'LOGIN', user }),
    logout: () => dispatch({ type: 'LOGOUT' }),
    toggleProduct: (id) => dispatch({ type: 'TOGGLE_PRODUCT', id }),
    addCustomProduct: (name) => dispatch({ type: 'ADD_CUSTOM', name }),
    consumeProducts: (ids) => dispatch({ type: 'CONSUME_PRODUCTS', ids }),
    addNote: (title, text) => dispatch({ type: 'ADD_NOTE', title, text }),
    updateNote: (note) => dispatch({ type: 'UPDATE_NOTE', note }),
    deleteNote: (id) => dispatch({ type: 'DELETE_NOTE', id }),
    setRemind: (value) => dispatch({ type: 'SET_REMIND', value }),
  }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppStore должен вызываться внутри AppProvider');
  return context;
}
