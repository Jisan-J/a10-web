import { Action } from '@/components/action'
import { Field, Options } from '@/components/field'
import { Status } from '@/components/status'
import { FiArrowRight } from 'react-icons/fi'
import { categories } from '@/data/market'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

export function EquipmentFields({ editing = false }: { editing?: boolean }) {
  return <Card className="glass padded [&]:[padding:clamp(16px,3vw,30px)] [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]">
    <div className="form-stack [&]:[display:grid] [&]:[gap:14px]">
      <div className="form-grid [&]:[display:grid] [&]:[grid-template-columns:repeat(2,minmax(0,1fr))] [&]:[gap:13px] max-[470px]:[&]:[grid-template-columns:minmax(0,1fr)]">
        <Field label="Equipment name">
          <Input defaultValue={editing ? 'CAT 306 CR Mini Excavator' : undefined} placeholder="e.g. CAT 306 CR Mini Excavator" />
        </Field>
        <Options label="Category" options={categories.map(([name]) => name)} />


        <Field label="Location"><Input placeholder="City, State" defaultValue={editing ? 'Austin, TX' : undefined} />
        </Field>
        <Field label="Rental price ($)"><Input type="number" placeholder="0.00" defaultValue={editing ? 285 : undefined} />
        </Field>

        <Options label="Rental type" options={['Daily', 'Weekly', 'Monthly']} />


        <Field label="Available quantity"><Input type="number" defaultValue={editing ? 2 : 1} />
        </Field>


        <Options label="Condition" options={['Excellent', 'Good', 'Fair']} />

        <Field label="Brand"><Input defaultValue={editing ? 'CAT' : undefined} /></Field>
        <Field label="Model"><Input defaultValue={editing ? '306 CR' : undefined} /></Field>
        <Field label="Equipment image"><Input type="file" accept="image/*" /></Field>

      </div>
      <Field label="Description"><textarea /></Field>
      <Field label="Rental terms and conditions"><textarea /></Field>
      <div className="flex items-center gap-2 flex-wrap">
        <p className="muted [&]:[color:#b8b7cc]">Owner: Jordan Lee</p>
        <Status tone={editing ? 'positive' : 'neutral'}>{editing ? 'Approved' : 'Pending admin approval'}</Status>
      </div>
      <Action kind="primary">{editing ? 'Save changes' : 'Submit for review'} <FiArrowRight size={17} className="shrink-0" aria-hidden="true" />
      </Action>
    </div>
  </Card>
}
