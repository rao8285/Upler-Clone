import { configureStore } from '@reduxjs/toolkit';
import rootReducer, { initialState } from './reducers';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import constants from './constants';

const persistConfig = {
  key: 'root',
  version: 2,
  storage: AsyncStorage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false, // ❗ Needed for redux-persist
    }),
});
const persistor = persistStore(store);

export { store, persistor };
