import type { StaticImageData } from 'next/image';
import antep from '../assets/projects/antep-kitchen.webp';
import gbd from '../assets/projects/great-british-doner.webp';
import haz from '../assets/projects/haz.webp';
import ivy from '../assets/projects/ivy-tree.webp';
import olea from '../assets/projects/olea-social.webp';

export interface Project {
  name: string;
  kind: string;
  description: string;
  image: StaticImageData;
}

/** Client websites shown on the home and Our Work pages. Gourmetica has a full entry in ClientsGrid. */
export const projects: Project[] = [
  {
    name: 'HAZ',
    kind: 'Restaurant group, London',
    description: 'Five London locations on one site, with menus, events, a blog and group dining enquiries, backed by a CMS.',
    image: haz,
  },
  {
    name: 'Olea Social',
    kind: 'Restaurant and bar, Covent Garden',
    description: 'Menus, events and private dining enquiries. The team edits in WordPress while visitors get a fast Next.js site.',
    image: olea,
  },
  {
    name: 'Great British Doner',
    kind: 'Street food brand, UK',
    description: 'Menu, store locations and online ordering links, plus catering and franchise enquiry forms.',
    image: gbd,
  },
  {
    name: 'The Ivy Tree',
    kind: 'Restaurant and cocktail bar, Romford',
    description: 'Menus, events, gallery and blog, backed by a CMS, with table booking through OpenTable.',
    image: ivy,
  },
  {
    name: 'Antep Kitchen',
    kind: 'Turkish restaurant, Oxford',
    description: 'Menu, gallery, events and semi-private dining, with table booking through OpenTable.',
    image: antep,
  },
];
