import type { ComponentType } from 'react';
import type { ConceptProps } from './types';
import C01 from './01/Concept';
import C02 from './02/Concept';
import C03 from './03/Concept';
import C04 from './04/Concept';
import C05 from './05/Concept';
import C06 from './06/Concept';
import C07 from './07/Concept';
import C08 from './08/Concept';
import C09 from './09/Concept';
import C10 from './10/Concept';
import C11 from './11/Concept';
import C12 from './12/Concept';

export type Entry = { n: string; name: string; ref: string; C: ComponentType<ConceptProps> };

/** The twelve Start Order concepts, in the order Details returned them. */
export const CONCEPTS: Entry[] = [
  { n: '01', name: 'Colour-swap tab', ref: 'Vooban', C: C01 },
  { n: '02', name: 'Split arrow, underline fill', ref: 'Vooban (contact)', C: C02 },
  { n: '03', name: 'Big framed button', ref: 'Plnty', C: C03 },
  { n: '04', name: 'Arrow jumps sides', ref: 'Effortel', C: C04 },
  { n: '05', name: 'Opens a full-screen order panel', ref: 'Mecha Capital', C: C05 },
  { n: '06', name: 'Type-to-start field', ref: 'Plnty (waitlist)', C: C06 },
  { n: '07', name: 'Sticker drop', ref: 'Get Hyped', C: C07 },
  { n: '08', name: 'Ring of work', ref: 'Joinvoy', C: C08 },
  { n: '09', name: 'Shape behind the button', ref: 'Native', C: C09 },
  { n: '10', name: 'Panel CTA', ref: 'Truck’N Roll', C: C10 },
  { n: '11', name: 'Liquid arrow', ref: 'Vault · button-06', C: C11 },
  { n: '12', name: 'Arrow shift', ref: 'Vault · button-05', C: C12 },
];
