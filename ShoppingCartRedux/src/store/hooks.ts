/**
 * @fileoverview Creates typed hooks
 * @author Carson Fujita
 * @version 1.0.0
 * @license GPL-3.0-or-later
 */
import type { TypedUseSelectorHook } from 'react-redux'
import { useDispatch, useSelector, useStore } from 'react-redux'
import type { AppDispatch, Store, RootState } from './index'

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
export const useAppStore: () => Store = useStore
