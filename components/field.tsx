import type { ReactNode } from 'react'
import { Input } from '@/components/ui/input'

export function Field({label,children}:{label:string;children?:ReactNode}) {
  return <label className="field [&]:[display:grid] [&]:[gap:6px] [&]:[min-width:0] [&]:[color:#e9e0f5] [&]:[font-weight:700] [&_input]:[font-weight:500] [&_select]:[font-weight:500] [&_textarea]:[font-weight:500] [&_[data-slot=input]]:[background:#13111f]">{label}{children??<Input placeholder={label}/>}</label>
}

export function Options({label,options}:{label:string;options:readonly string[]}) {
  return <Field label={label}><select>{options.map(option=><option key={option}>{option}</option>)}</select></Field>
}
