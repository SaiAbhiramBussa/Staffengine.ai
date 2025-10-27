'use client'

import { useContext } from 'react';
import AppContext from '../context/Context';

export default function ButtonWrapper({ children, classNames = "", ...props }) {
 const { color,theme } = useContext(AppContext)

  return (
    <button
      type="button"
      style={{
        backgroundColor: theme?.colors?.primary || color?.primaryAccent,
        color: color?.btnAccent}}
      className={'transition-all duration-300 disabled:opacity-40 hover:opacity-75 disabled:cursor-not-allowed ' + classNames}
      {...props}
    >
      {children}
    </button>
  )
}