import type { ProfessionType } from './entities/profession.entity';

export const FACTIONS = ['Alliance', 'Horde'] as const;

export const RULE_SETS = ['Normal', 'PvP', 'RP'] as const;

export const SERVERS: { region: string; ruleSetName: string; displayName: string }[] = [
  { region: 'EU', ruleSetName: 'Normal', displayName: 'EU - Normal' },
  { region: 'EU', ruleSetName: 'PvP', displayName: 'EU - PvP' },
  { region: 'EU', ruleSetName: 'RP', displayName: 'EU - RP' },
];

export const RACES = [
  // Alliance
  'Humain',
  'Nain',
  'Elfe de la nuit',
  'Gnome',
  "Eolide de l'ordre supreme",

  // Horde
  'Orc',
  'Mort-vivant',
  'Tauren',
  'Troll',
  'Eolide des sculpte-vents'
] as const;

export const CLASSES = [
  'Guerrier',
  'Paladin',
  'Chasseur',
  'Voleur',
  'Prêtre',
  'Chaman',
  'Mage',
  'Démoniste',
  'Druide',
] as const;

export const PROFESSIONS: { name: string; type: ProfessionType }[] = [
  // Métiers principaux
  { name: 'Alchimie', type: 'primary' },
  { name: 'Couture', type: 'primary' },
  { name: 'Dépeçage', type: 'primary' },
  { name: 'Enchantement', type: 'primary' },
  { name: 'Forge', type: 'primary' },
  { name: 'Herboristerie', type: 'primary' },
  { name: 'Ingénierie', type: 'primary' },
  { name: 'Minage', type: 'primary' },
  { name: 'Travail du cuir', type: 'primary' },
  // Métiers secondaires
  { name: 'Cuisine', type: 'secondary' },
  { name: 'Pêche', type: 'secondary' },
  { name: 'Secourisme', type: 'secondary' },
];
