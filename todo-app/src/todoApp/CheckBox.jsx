import React from 'react'
import { Check } from 'lucide-react';

const CheckBox = ({label, checked, onChange}) => {
  return (
    <label className="flex gap-4 items-center cursor-pointer">
        <input type="checkbox" 
        className="hidden" 
        checked={checked}
        onChange={onChange} />
        <div
         className={`shrink-0 size-6 flex items-center justify-center gap-2 
        border-2 border-gray-400 rounded-md ${checked ? 'bg-acent border-none' : 'bg-transparent'}`}>
            {checked && <Check className="text-black size-4"/>}
        </div>
        <span 
            className={`flex-1 w-full ${checked ? 'line-through text-secondary-text' : 'text-white'}`}
        >{label}</span>
    </label>
  )
}

export default CheckBox
