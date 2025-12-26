// chemical-elements.ts

export type ChemicalCategory = 'metal' | 'nonmetal' | 'metalloid' | 'noble gas' | 'alkali metal' | 'alkaline earth metal' | 'transition metal' | 'lanthanide' | 'actinide' | 'halogen';

export interface ChemicalElement {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicWeight: number;
  period: number;
  group: number | null; // Null cho Lanthanides/Actinides
  category: ChemicalCategory;
  electronConfiguration: string;
  shells: number[];
  color: string; // Màu sắc được map theo Category để dễ visualization
}

// Helper màu sắc để đảm bảo tính nhất quán
const COLORS: Record<string, string> = {
  nonmetal: '#A0A0A0', // Xám
  noble_gas: '#D9FFFF', // Xanh nhạt
  alkali_metal: '#FF6666', // Đỏ nhạt
  alkaline_earth: '#FFDEAD', // Cam nhạt
  metalloid: '#CCCC99', // Nâu vàng
  halogen: '#F0FFFF', // Trắng xanh
  transition_metal: '#FFC0CB', // Hồng
  lanthanide: '#FFBFFF', // Tím nhạt
  actinide: '#FF99CC', // Hồng đậm
  post_transition: '#CCCCCC' // Xám bạc
};

export const CHEMICAL_ELEMENTS: ChemicalElement[] = [
  // Period 1
  { atomicNumber: 1, symbol: 'H', name: 'Hydrogen', atomicWeight: 1.008, period: 1, group: 1, category: 'nonmetal', electronConfiguration: '1s1', shells: [1], color: COLORS.nonmetal },
  { atomicNumber: 2, symbol: 'He', name: 'Helium', atomicWeight: 4.0026, period: 1, group: 18, category: 'noble gas', electronConfiguration: '1s2', shells: [2], color: COLORS.noble_gas },

  // Period 2
  { atomicNumber: 3, symbol: 'Li', name: 'Lithium', atomicWeight: 6.94, period: 2, group: 1, category: 'alkali metal', electronConfiguration: '[He] 2s1', shells: [2, 1], color: COLORS.alkali_metal },
  { atomicNumber: 4, symbol: 'Be', name: 'Beryllium', atomicWeight: 9.0122, period: 2, group: 2, category: 'alkaline earth metal', electronConfiguration: '[He] 2s2', shells: [2, 2], color: COLORS.alkaline_earth },
  { atomicNumber: 5, symbol: 'B', name: 'Boron', atomicWeight: 10.81, period: 2, group: 13, category: 'metalloid', electronConfiguration: '[He] 2s2 2p1', shells: [2, 3], color: COLORS.metalloid },
  { atomicNumber: 6, symbol: 'C', name: 'Carbon', atomicWeight: 12.011, period: 2, group: 14, category: 'nonmetal', electronConfiguration: '[He] 2s2 2p2', shells: [2, 4], color: COLORS.nonmetal },
  { atomicNumber: 7, symbol: 'N', name: 'Nitrogen', atomicWeight: 14.007, period: 2, group: 15, category: 'nonmetal', electronConfiguration: '[He] 2s2 2p3', shells: [2, 5], color: COLORS.nonmetal },
  { atomicNumber: 8, symbol: 'O', name: 'Oxygen', atomicWeight: 15.999, period: 2, group: 16, category: 'nonmetal', electronConfiguration: '[He] 2s2 2p4', shells: [2, 6], color: COLORS.nonmetal },
  { atomicNumber: 9, symbol: 'F', name: 'Fluorine', atomicWeight: 18.998, period: 2, group: 17, category: 'halogen', electronConfiguration: '[He] 2s2 2p5', shells: [2, 7], color: COLORS.halogen },
  { atomicNumber: 10, symbol: 'Ne', name: 'Neon', atomicWeight: 20.18, period: 2, group: 18, category: 'noble gas', electronConfiguration: '[He] 2s2 2p6', shells: [2, 8], color: COLORS.noble_gas },

  // Period 3
  { atomicNumber: 11, symbol: 'Na', name: 'Sodium', atomicWeight: 22.99, period: 3, group: 1, category: 'alkali metal', electronConfiguration: '[Ne] 3s1', shells: [2, 8, 1], color: COLORS.alkali_metal },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesium', atomicWeight: 24.305, period: 3, group: 2, category: 'alkaline earth metal', electronConfiguration: '[Ne] 3s2', shells: [2, 8, 2], color: COLORS.alkaline_earth },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminium', atomicWeight: 26.982, period: 3, group: 13, category: 'metal', electronConfiguration: '[Ne] 3s2 3p1', shells: [2, 8, 3], color: COLORS.post_transition },
  { atomicNumber: 14, symbol: 'Si', name: 'Silicon', atomicWeight: 28.085, period: 3, group: 14, category: 'metalloid', electronConfiguration: '[Ne] 3s2 3p2', shells: [2, 8, 4], color: COLORS.metalloid },
  { atomicNumber: 15, symbol: 'P', name: 'Phosphorus', atomicWeight: 30.974, period: 3, group: 15, category: 'nonmetal', electronConfiguration: '[Ne] 3s2 3p3', shells: [2, 8, 5], color: COLORS.nonmetal },
  { atomicNumber: 16, symbol: 'S', name: 'Sulfur', atomicWeight: 32.06, period: 3, group: 16, category: 'nonmetal', electronConfiguration: '[Ne] 3s2 3p4', shells: [2, 8, 6], color: COLORS.nonmetal },
  { atomicNumber: 17, symbol: 'Cl', name: 'Chlorine', atomicWeight: 35.45, period: 3, group: 17, category: 'halogen', electronConfiguration: '[Ne] 3s2 3p5', shells: [2, 8, 7], color: COLORS.halogen },
  { atomicNumber: 18, symbol: 'Ar', name: 'Argon', atomicWeight: 39.948, period: 3, group: 18, category: 'noble gas', electronConfiguration: '[Ne] 3s2 3p6', shells: [2, 8, 8], color: COLORS.noble_gas },

  // Period 4
  { atomicNumber: 19, symbol: 'K', name: 'Potassium', atomicWeight: 39.098, period: 4, group: 1, category: 'alkali metal', electronConfiguration: '[Ar] 4s1', shells: [2, 8, 8, 1], color: COLORS.alkali_metal },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcium', atomicWeight: 40.078, period: 4, group: 2, category: 'alkaline earth metal', electronConfiguration: '[Ar] 4s2', shells: [2, 8, 8, 2], color: COLORS.alkaline_earth },
  { atomicNumber: 21, symbol: 'Sc', name: 'Scandium', atomicWeight: 44.956, period: 4, group: 3, category: 'transition metal', electronConfiguration: '[Ar] 3d1 4s2', shells: [2, 8, 9, 2], color: COLORS.transition_metal },
  { atomicNumber: 22, symbol: 'Ti', name: 'Titanium', atomicWeight: 47.867, period: 4, group: 4, category: 'transition metal', electronConfiguration: '[Ar] 3d2 4s2', shells: [2, 8, 10, 2], color: COLORS.transition_metal },
  { atomicNumber: 23, symbol: 'V', name: 'Vanadium', atomicWeight: 50.942, period: 4, group: 5, category: 'transition metal', electronConfiguration: '[Ar] 3d3 4s2', shells: [2, 8, 11, 2], color: COLORS.transition_metal },
  { atomicNumber: 24, symbol: 'Cr', name: 'Chromium', atomicWeight: 51.996, period: 4, group: 6, category: 'transition metal', electronConfiguration: '[Ar] 3d5 4s1', shells: [2, 8, 13, 1], color: COLORS.transition_metal },
  { atomicNumber: 25, symbol: 'Mn', name: 'Manganese', atomicWeight: 54.938, period: 4, group: 7, category: 'transition metal', electronConfiguration: '[Ar] 3d5 4s2', shells: [2, 8, 13, 2], color: COLORS.transition_metal },
  { atomicNumber: 26, symbol: 'Fe', name: 'Iron', atomicWeight: 55.845, period: 4, group: 8, category: 'transition metal', electronConfiguration: '[Ar] 3d6 4s2', shells: [2, 8, 14, 2], color: COLORS.transition_metal },
  { atomicNumber: 27, symbol: 'Co', name: 'Cobalt', atomicWeight: 58.933, period: 4, group: 9, category: 'transition metal', electronConfiguration: '[Ar] 3d7 4s2', shells: [2, 8, 15, 2], color: COLORS.transition_metal },
  { atomicNumber: 28, symbol: 'Ni', name: 'Nickel', atomicWeight: 58.693, period: 4, group: 10, category: 'transition metal', electronConfiguration: '[Ar] 3d8 4s2', shells: [2, 8, 16, 2], color: COLORS.transition_metal },
  { atomicNumber: 29, symbol: 'Cu', name: 'Copper', atomicWeight: 63.546, period: 4, group: 11, category: 'transition metal', electronConfiguration: '[Ar] 3d10 4s1', shells: [2, 8, 18, 1], color: COLORS.transition_metal },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', atomicWeight: 65.38, period: 4, group: 12, category: 'transition metal', electronConfiguration: '[Ar] 3d10 4s2', shells: [2, 8, 18, 2], color: COLORS.transition_metal },
  { atomicNumber: 31, symbol: 'Ga', name: 'Gallium', atomicWeight: 69.723, period: 4, group: 13, category: 'metal', electronConfiguration: '[Ar] 3d10 4s2 4p1', shells: [2, 8, 18, 3], color: COLORS.post_transition },
  { atomicNumber: 32, symbol: 'Ge', name: 'Germanium', atomicWeight: 72.63, period: 4, group: 14, category: 'metalloid', electronConfiguration: '[Ar] 3d10 4s2 4p2', shells: [2, 8, 18, 4], color: COLORS.metalloid },
  { atomicNumber: 33, symbol: 'As', name: 'Arsenic', atomicWeight: 74.922, period: 4, group: 15, category: 'metalloid', electronConfiguration: '[Ar] 3d10 4s2 4p3', shells: [2, 8, 18, 5], color: COLORS.metalloid },
  { atomicNumber: 34, symbol: 'Se', name: 'Selenium', atomicWeight: 78.971, period: 4, group: 16, category: 'nonmetal', electronConfiguration: '[Ar] 3d10 4s2 4p4', shells: [2, 8, 18, 6], color: COLORS.nonmetal },
  { atomicNumber: 35, symbol: 'Br', name: 'Bromine', atomicWeight: 79.904, period: 4, group: 17, category: 'halogen', electronConfiguration: '[Ar] 3d10 4s2 4p5', shells: [2, 8, 18, 7], color: COLORS.halogen },
  { atomicNumber: 36, symbol: 'Kr', name: 'Krypton', atomicWeight: 83.798, period: 4, group: 18, category: 'noble gas', electronConfiguration: '[Ar] 3d10 4s2 4p6', shells: [2, 8, 18, 8], color: COLORS.noble_gas },

  // Period 5
  { atomicNumber: 37, symbol: 'Rb', name: 'Rubidium', atomicWeight: 85.468, period: 5, group: 1, category: 'alkali metal', electronConfiguration: '[Kr] 5s1', shells: [2, 8, 18, 8, 1], color: COLORS.alkali_metal },
  { atomicNumber: 38, symbol: 'Sr', name: 'Strontium', atomicWeight: 87.62, period: 5, group: 2, category: 'alkaline earth metal', electronConfiguration: '[Kr] 5s2', shells: [2, 8, 18, 8, 2], color: COLORS.alkaline_earth },
  { atomicNumber: 39, symbol: 'Y', name: 'Yttrium', atomicWeight: 88.906, period: 5, group: 3, category: 'transition metal', electronConfiguration: '[Kr] 4d1 5s2', shells: [2, 8, 18, 9, 2], color: COLORS.transition_metal },
  { atomicNumber: 40, symbol: 'Zr', name: 'Zirconium', atomicWeight: 91.224, period: 5, group: 4, category: 'transition metal', electronConfiguration: '[Kr] 4d2 5s2', shells: [2, 8, 18, 10, 2], color: COLORS.transition_metal },
  { atomicNumber: 41, symbol: 'Nb', name: 'Niobium', atomicWeight: 92.906, period: 5, group: 5, category: 'transition metal', electronConfiguration: '[Kr] 4d4 5s1', shells: [2, 8, 18, 12, 1], color: COLORS.transition_metal },
  { atomicNumber: 42, symbol: 'Mo', name: 'Molybdenum', atomicWeight: 95.95, period: 5, group: 6, category: 'transition metal', electronConfiguration: '[Kr] 4d5 5s1', shells: [2, 8, 18, 13, 1], color: COLORS.transition_metal },
  { atomicNumber: 43, symbol: 'Tc', name: 'Technetium', atomicWeight: 98, period: 5, group: 7, category: 'transition metal', electronConfiguration: '[Kr] 4d5 5s2', shells: [2, 8, 18, 13, 2], color: COLORS.transition_metal },
  { atomicNumber: 44, symbol: 'Ru', name: 'Ruthenium', atomicWeight: 101.07, period: 5, group: 8, category: 'transition metal', electronConfiguration: '[Kr] 4d7 5s1', shells: [2, 8, 18, 15, 1], color: COLORS.transition_metal },
  { atomicNumber: 45, symbol: 'Rh', name: 'Rhodium', atomicWeight: 102.91, period: 5, group: 9, category: 'transition metal', electronConfiguration: '[Kr] 4d8 5s1', shells: [2, 8, 18, 16, 1], color: COLORS.transition_metal },
  { atomicNumber: 46, symbol: 'Pd', name: 'Palladium', atomicWeight: 106.42, period: 5, group: 10, category: 'transition metal', electronConfiguration: '[Kr] 4d10', shells: [2, 8, 18, 18, 0], color: COLORS.transition_metal },
  { atomicNumber: 47, symbol: 'Ag', name: 'Silver', atomicWeight: 107.87, period: 5, group: 11, category: 'transition metal', electronConfiguration: '[Kr] 4d10 5s1', shells: [2, 8, 18, 18, 1], color: COLORS.transition_metal },
  { atomicNumber: 48, symbol: 'Cd', name: 'Cadmium', atomicWeight: 112.41, period: 5, group: 12, category: 'transition metal', electronConfiguration: '[Kr] 4d10 5s2', shells: [2, 8, 18, 18, 2], color: COLORS.transition_metal },
  { atomicNumber: 49, symbol: 'In', name: 'Indium', atomicWeight: 114.82, period: 5, group: 13, category: 'metal', electronConfiguration: '[Kr] 4d10 5s2 5p1', shells: [2, 8, 18, 18, 3], color: COLORS.post_transition },
  { atomicNumber: 50, symbol: 'Sn', name: 'Tin', atomicWeight: 118.71, period: 5, group: 14, category: 'metal', electronConfiguration: '[Kr] 4d10 5s2 5p2', shells: [2, 8, 18, 18, 4], color: COLORS.post_transition },
  { atomicNumber: 51, symbol: 'Sb', name: 'Antimony', atomicWeight: 121.76, period: 5, group: 15, category: 'metalloid', electronConfiguration: '[Kr] 4d10 5s2 5p3', shells: [2, 8, 18, 18, 5], color: COLORS.metalloid },
  { atomicNumber: 52, symbol: 'Te', name: 'Tellurium', atomicWeight: 127.6, period: 5, group: 16, category: 'metalloid', electronConfiguration: '[Kr] 4d10 5s2 5p4', shells: [2, 8, 18, 18, 6], color: COLORS.metalloid },
  { atomicNumber: 53, symbol: 'I', name: 'Iodine', atomicWeight: 126.9, period: 5, group: 17, category: 'halogen', electronConfiguration: '[Kr] 4d10 5s2 5p5', shells: [2, 8, 18, 18, 7], color: COLORS.halogen },
  { atomicNumber: 54, symbol: 'Xe', name: 'Xenon', atomicWeight: 131.29, period: 5, group: 18, category: 'noble gas', electronConfiguration: '[Kr] 4d10 5s2 5p6', shells: [2, 8, 18, 18, 8], color: COLORS.noble_gas },

  // Period 6
  { atomicNumber: 55, symbol: 'Cs', name: 'Cesium', atomicWeight: 132.91, period: 6, group: 1, category: 'alkali metal', electronConfiguration: '[Xe] 6s1', shells: [2, 8, 18, 18, 8, 1], color: COLORS.alkali_metal },
  { atomicNumber: 56, symbol: 'Ba', name: 'Barium', atomicWeight: 137.33, period: 6, group: 2, category: 'alkaline earth metal', electronConfiguration: '[Xe] 6s2', shells: [2, 8, 18, 18, 8, 2], color: COLORS.alkaline_earth },
  // Lanthanides (Period 6, Group Null)
  { atomicNumber: 57, symbol: 'La', name: 'Lanthanum', atomicWeight: 138.91, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 5d1 6s2', shells: [2, 8, 18, 18, 9, 2], color: COLORS.lanthanide },
  { atomicNumber: 58, symbol: 'Ce', name: 'Cerium', atomicWeight: 140.12, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f1 5d1 6s2', shells: [2, 8, 18, 19, 9, 2], color: COLORS.lanthanide },
  { atomicNumber: 59, symbol: 'Pr', name: 'Praseodymium', atomicWeight: 140.91, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f3 6s2', shells: [2, 8, 18, 21, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 60, symbol: 'Nd', name: 'Neodymium', atomicWeight: 144.24, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f4 6s2', shells: [2, 8, 18, 22, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 61, symbol: 'Pm', name: 'Promethium', atomicWeight: 145, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f5 6s2', shells: [2, 8, 18, 23, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 62, symbol: 'Sm', name: 'Samarium', atomicWeight: 150.36, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f6 6s2', shells: [2, 8, 18, 24, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 63, symbol: 'Eu', name: 'Europium', atomicWeight: 151.96, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f7 6s2', shells: [2, 8, 18, 25, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 64, symbol: 'Gd', name: 'Gadolinium', atomicWeight: 157.25, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f7 5d1 6s2', shells: [2, 8, 18, 25, 9, 2], color: COLORS.lanthanide },
  { atomicNumber: 65, symbol: 'Tb', name: 'Terbium', atomicWeight: 158.93, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f9 6s2', shells: [2, 8, 18, 27, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 66, symbol: 'Dy', name: 'Dysprosium', atomicWeight: 162.5, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f10 6s2', shells: [2, 8, 18, 28, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 67, symbol: 'Ho', name: 'Holmium', atomicWeight: 164.93, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f11 6s2', shells: [2, 8, 18, 29, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 68, symbol: 'Er', name: 'Erbium', atomicWeight: 167.26, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f12 6s2', shells: [2, 8, 18, 30, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 69, symbol: 'Tm', name: 'Thulium', atomicWeight: 168.93, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f13 6s2', shells: [2, 8, 18, 31, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 70, symbol: 'Yb', name: 'Ytterbium', atomicWeight: 173.05, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f14 6s2', shells: [2, 8, 18, 32, 8, 2], color: COLORS.lanthanide },
  { atomicNumber: 71, symbol: 'Lu', name: 'Lutetium', atomicWeight: 174.97, period: 6, group: null, category: 'lanthanide', electronConfiguration: '[Xe] 4f14 5d1 6s2', shells: [2, 8, 18, 32, 9, 2], color: COLORS.lanthanide },
  // End Lanthanides - Resume Period 6
  { atomicNumber: 72, symbol: 'Hf', name: 'Hafnium', atomicWeight: 178.49, period: 6, group: 4, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d2 6s2', shells: [2, 8, 18, 32, 10, 2], color: COLORS.transition_metal },
  { atomicNumber: 73, symbol: 'Ta', name: 'Tantalum', atomicWeight: 180.95, period: 6, group: 5, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d3 6s2', shells: [2, 8, 18, 32, 11, 2], color: COLORS.transition_metal },
  { atomicNumber: 74, symbol: 'W', name: 'Tungsten', atomicWeight: 183.84, period: 6, group: 6, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d4 6s2', shells: [2, 8, 18, 32, 12, 2], color: COLORS.transition_metal },
  { atomicNumber: 75, symbol: 'Re', name: 'Rhenium', atomicWeight: 186.21, period: 6, group: 7, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d5 6s2', shells: [2, 8, 18, 32, 13, 2], color: COLORS.transition_metal },
  { atomicNumber: 76, symbol: 'Os', name: 'Osmium', atomicWeight: 190.23, period: 6, group: 8, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d6 6s2', shells: [2, 8, 18, 32, 14, 2], color: COLORS.transition_metal },
  { atomicNumber: 77, symbol: 'Ir', name: 'Iridium', atomicWeight: 192.22, period: 6, group: 9, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d7 6s2', shells: [2, 8, 18, 32, 15, 2], color: COLORS.transition_metal },
  { atomicNumber: 78, symbol: 'Pt', name: 'Platinum', atomicWeight: 195.08, period: 6, group: 10, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d9 6s1', shells: [2, 8, 18, 32, 17, 1], color: COLORS.transition_metal },
  { atomicNumber: 79, symbol: 'Au', name: 'Gold', atomicWeight: 196.97, period: 6, group: 11, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d10 6s1', shells: [2, 8, 18, 32, 18, 1], color: COLORS.transition_metal },
  { atomicNumber: 80, symbol: 'Hg', name: 'Mercury', atomicWeight: 200.59, period: 6, group: 12, category: 'transition metal', electronConfiguration: '[Xe] 4f14 5d10 6s2', shells: [2, 8, 18, 32, 18, 2], color: COLORS.transition_metal },
  { atomicNumber: 81, symbol: 'Tl', name: 'Thallium', atomicWeight: 204.38, period: 6, group: 13, category: 'metal', electronConfiguration: '[Xe] 4f14 5d10 6s2 6p1', shells: [2, 8, 18, 32, 18, 3], color: COLORS.post_transition },
  { atomicNumber: 82, symbol: 'Pb', name: 'Lead', atomicWeight: 207.2, period: 6, group: 14, category: 'metal', electronConfiguration: '[Xe] 4f14 5d10 6s2 6p2', shells: [2, 8, 18, 32, 18, 4], color: COLORS.post_transition },
  { atomicNumber: 83, symbol: 'Bi', name: 'Bismuth', atomicWeight: 208.98, period: 6, group: 15, category: 'metal', electronConfiguration: '[Xe] 4f14 5d10 6s2 6p3', shells: [2, 8, 18, 32, 18, 5], color: COLORS.post_transition },
  { atomicNumber: 84, symbol: 'Po', name: 'Polonium', atomicWeight: 209, period: 6, group: 16, category: 'metalloid', electronConfiguration: '[Xe] 4f14 5d10 6s2 6p4', shells: [2, 8, 18, 32, 18, 6], color: COLORS.metalloid },
  { atomicNumber: 85, symbol: 'At', name: 'Astatine', atomicWeight: 210, period: 6, group: 17, category: 'halogen', electronConfiguration: '[Xe] 4f14 5d10 6s2 6p5', shells: [2, 8, 18, 32, 18, 7], color: COLORS.halogen },
  { atomicNumber: 86, symbol: 'Rn', name: 'Radon', atomicWeight: 222, period: 6, group: 18, category: 'noble gas', electronConfiguration: '[Xe] 4f14 5d10 6s2 6p6', shells: [2, 8, 18, 32, 18, 8], color: COLORS.noble_gas },

  // Period 7
  { atomicNumber: 87, symbol: 'Fr', name: 'Francium', atomicWeight: 223, period: 7, group: 1, category: 'alkali metal', electronConfiguration: '[Rn] 7s1', shells: [2, 8, 18, 32, 18, 8, 1], color: COLORS.alkali_metal },
  { atomicNumber: 88, symbol: 'Ra', name: 'Radium', atomicWeight: 226, period: 7, group: 2, category: 'alkaline earth metal', electronConfiguration: '[Rn] 7s2', shells: [2, 8, 18, 32, 18, 8, 2], color: COLORS.alkaline_earth },
  // Actinides (Period 7, Group Null)
  { atomicNumber: 89, symbol: 'Ac', name: 'Actinium', atomicWeight: 227, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 6d1 7s2', shells: [2, 8, 18, 32, 18, 9, 2], color: COLORS.actinide },
  { atomicNumber: 90, symbol: 'Th', name: 'Thorium', atomicWeight: 232.04, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 6d2 7s2', shells: [2, 8, 18, 32, 18, 10, 2], color: COLORS.actinide },
  { atomicNumber: 91, symbol: 'Pa', name: 'Protactinium', atomicWeight: 231.04, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f2 6d1 7s2', shells: [2, 8, 18, 32, 20, 9, 2], color: COLORS.actinide },
  { atomicNumber: 92, symbol: 'U', name: 'Uranium', atomicWeight: 238.03, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f3 6d1 7s2', shells: [2, 8, 18, 32, 21, 9, 2], color: COLORS.actinide },
  { atomicNumber: 93, symbol: 'Np', name: 'Neptunium', atomicWeight: 237, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f4 6d1 7s2', shells: [2, 8, 18, 32, 22, 9, 2], color: COLORS.actinide },
  { atomicNumber: 94, symbol: 'Pu', name: 'Plutonium', atomicWeight: 244, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f6 7s2', shells: [2, 8, 18, 32, 24, 8, 2], color: COLORS.actinide },
  { atomicNumber: 95, symbol: 'Am', name: 'Americium', atomicWeight: 243, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f7 7s2', shells: [2, 8, 18, 32, 25, 8, 2], color: COLORS.actinide },
  { atomicNumber: 96, symbol: 'Cm', name: 'Curium', atomicWeight: 247, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f7 6d1 7s2', shells: [2, 8, 18, 32, 25, 9, 2], color: COLORS.actinide },
  { atomicNumber: 97, symbol: 'Bk', name: 'Berkelium', atomicWeight: 247, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f9 7s2', shells: [2, 8, 18, 32, 27, 8, 2], color: COLORS.actinide },
  { atomicNumber: 98, symbol: 'Cf', name: 'Californium', atomicWeight: 251, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f10 7s2', shells: [2, 8, 18, 32, 28, 8, 2], color: COLORS.actinide },
  { atomicNumber: 99, symbol: 'Es', name: 'Einsteinium', atomicWeight: 252, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f11 7s2', shells: [2, 8, 18, 32, 29, 8, 2], color: COLORS.actinide },
  { atomicNumber: 100, symbol: 'Fm', name: 'Fermium', atomicWeight: 257, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f12 7s2', shells: [2, 8, 18, 32, 30, 8, 2], color: COLORS.actinide },
  { atomicNumber: 101, symbol: 'Md', name: 'Mendelevium', atomicWeight: 258, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f13 7s2', shells: [2, 8, 18, 32, 31, 8, 2], color: COLORS.actinide },
  { atomicNumber: 102, symbol: 'No', name: 'Nobelium', atomicWeight: 259, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f14 7s2', shells: [2, 8, 18, 32, 32, 8, 2], color: COLORS.actinide },
  { atomicNumber: 103, symbol: 'Lr', name: 'Lawrencium', atomicWeight: 262, period: 7, group: null, category: 'actinide', electronConfiguration: '[Rn] 5f14 7s2 7p1', shells: [2, 8, 18, 32, 32, 8, 3], color: COLORS.actinide },
  // End Actinides - Resume Period 7
  { atomicNumber: 104, symbol: 'Rf', name: 'Rutherfordium', atomicWeight: 267, period: 7, group: 4, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d2 7s2', shells: [2, 8, 18, 32, 32, 10, 2], color: COLORS.transition_metal },
  { atomicNumber: 105, symbol: 'Db', name: 'Dubnium', atomicWeight: 268, period: 7, group: 5, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d3 7s2', shells: [2, 8, 18, 32, 32, 11, 2], color: COLORS.transition_metal },
  { atomicNumber: 106, symbol: 'Sg', name: 'Seaborgium', atomicWeight: 271, period: 7, group: 6, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d4 7s2', shells: [2, 8, 18, 32, 32, 12, 2], color: COLORS.transition_metal },
  { atomicNumber: 107, symbol: 'Bh', name: 'Bohrium', atomicWeight: 272, period: 7, group: 7, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d5 7s2', shells: [2, 8, 18, 32, 32, 13, 2], color: COLORS.transition_metal },
  { atomicNumber: 108, symbol: 'Hs', name: 'Hassium', atomicWeight: 270, period: 7, group: 8, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d6 7s2', shells: [2, 8, 18, 32, 32, 14, 2], color: COLORS.transition_metal },
  { atomicNumber: 109, symbol: 'Mt', name: 'Meitnerium', atomicWeight: 276, period: 7, group: 9, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d7 7s2', shells: [2, 8, 18, 32, 32, 15, 2], color: COLORS.transition_metal },
  { atomicNumber: 110, symbol: 'Ds', name: 'Darmstadtium', atomicWeight: 281, period: 7, group: 10, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d9 7s1', shells: [2, 8, 18, 32, 32, 17, 1], color: COLORS.transition_metal },
  { atomicNumber: 111, symbol: 'Rg', name: 'Roentgenium', atomicWeight: 280, period: 7, group: 11, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d10 7s1', shells: [2, 8, 18, 32, 32, 18, 1], color: COLORS.transition_metal },
  { atomicNumber: 112, symbol: 'Cn', name: 'Copernicium', atomicWeight: 285, period: 7, group: 12, category: 'transition metal', electronConfiguration: '[Rn] 5f14 6d10 7s2', shells: [2, 8, 18, 32, 32, 18, 2], color: COLORS.transition_metal },
  { atomicNumber: 113, symbol: 'Nh', name: 'Nihonium', atomicWeight: 284, period: 7, group: 13, category: 'metal', electronConfiguration: '[Rn] 5f14 6d10 7s2 7p1', shells: [2, 8, 18, 32, 32, 18, 3], color: COLORS.post_transition },
  { atomicNumber: 114, symbol: 'Fl', name: 'Flerovium', atomicWeight: 289, period: 7, group: 14, category: 'metal', electronConfiguration: '[Rn] 5f14 6d10 7s2 7p2', shells: [2, 8, 18, 32, 32, 18, 4], color: COLORS.post_transition },
  { atomicNumber: 115, symbol: 'Mc', name: 'Moscovium', atomicWeight: 288, period: 7, group: 15, category: 'metal', electronConfiguration: '[Rn] 5f14 6d10 7s2 7p3', shells: [2, 8, 18, 32, 32, 18, 5], color: COLORS.post_transition },
  { atomicNumber: 116, symbol: 'Lv', name: 'Livermorium', atomicWeight: 293, period: 7, group: 16, category: 'metal', electronConfiguration: '[Rn] 5f14 6d10 7s2 7p4', shells: [2, 8, 18, 32, 32, 18, 6], color: COLORS.post_transition },
  { atomicNumber: 117, symbol: 'Ts', name: 'Tennessine', atomicWeight: 294, period: 7, group: 17, category: 'halogen', electronConfiguration: '[Rn] 5f14 6d10 7s2 7p5', shells: [2, 8, 18, 32, 32, 18, 7], color: COLORS.halogen },
  { atomicNumber: 118, symbol: 'Og', name: 'Oganesson', atomicWeight: 294, period: 7, group: 18, category: 'noble gas', electronConfiguration: '[Rn] 5f14 6d10 7s2 7p6', shells: [2, 8, 18, 32, 32, 18, 8], color: COLORS.noble_gas }
];