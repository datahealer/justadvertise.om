export interface Client {
  name: string;
  /** File in /public/images/clients (white logo on transparent). */
  logo: string;
  sector: 'Food & Hospitality' | 'Beauty & Wellness' | 'Finance & Corporate' | 'Retail & Lifestyle';
}

const logo = (slug: string) => `/images/clients/${slug}.png`;

/**
 * The clientele sheet from the 2026 company profile, plus five brands whose
 * logos are in the agency's own client-logo folder but not on that sheet
 * (Majan Oils, Medilink, Eith'z, Sanatna, Matjaroka).
 */
export const CLIENTS: Client[] = [
  { name: 'OMPAY', logo: logo('ompay'), sector: 'Finance & Corporate' },
  { name: 'Binance', logo: logo('binance'), sector: 'Finance & Corporate' },
  { name: 'Kalabash Restaurant & Lounge', logo: logo('kalabash'), sector: 'Food & Hospitality' },
  { name: 'Akiko Japanese', logo: logo('akiko'), sector: 'Food & Hospitality' },
  { name: 'La Lusail Bakery & Cafe', logo: logo('la-lusail'), sector: 'Food & Hospitality' },
  { name: 'Mama Maria Mediterranean', logo: logo('mama-maria'), sector: 'Food & Hospitality' },
  { name: 'SteakCo.', logo: logo('steakco'), sector: 'Food & Hospitality' },
  { name: 'Cheese Cloud', logo: logo('cheese-cloud'), sector: 'Food & Hospitality' },
  { name: 'Bloom Hospitality', logo: logo('bloom-hospitality'), sector: 'Food & Hospitality' },
  { name: 'Blush Salon', logo: logo('blush-salon'), sector: 'Beauty & Wellness' },
  { name: 'Blush Spa', logo: logo('blush-spa'), sector: 'Beauty & Wellness' },
  { name: 'British Osteopathy Centre', logo: logo('british-osteopathy-centre'), sector: 'Beauty & Wellness' },
  { name: 'Medilink', logo: logo('medilink'), sector: 'Beauty & Wellness' },
  { name: 'Azzan Al Sabari Advocates & Legal Consultants', logo: logo('azzan-al-sabari'), sector: 'Finance & Corporate' },
  { name: 'Petrolink Services', logo: logo('petrolink'), sector: 'Finance & Corporate' },
  { name: 'Majan Oils', logo: logo('majan-oils'), sector: 'Finance & Corporate' },
  { name: 'Enab Beirut', logo: logo('enab-beirut'), sector: 'Food & Hospitality' },
  { name: 'BRNCH', logo: logo('brnch'), sector: 'Food & Hospitality' },
  { name: 'Iraqi Palace', logo: logo('iraqi-palace'), sector: 'Food & Hospitality' },
  { name: 'Hamra', logo: logo('hamra'), sector: 'Food & Hospitality' },
  { name: 'Mais by Hamra', logo: logo('mais-by-hamra'), sector: 'Food & Hospitality' },
  { name: 'Laisn', logo: logo('laisn'), sector: 'Food & Hospitality' },
  { name: 'Top One Beauty Lounge', logo: logo('top-one-beauty-lounge'), sector: 'Beauty & Wellness' },
  { name: 'Fifi Beauty Lounge', logo: logo('fifi-beauty-lounge'), sector: 'Beauty & Wellness' },
  { name: 'Eith’z Spa & Beauty Lounge', logo: logo('eithz'), sector: 'Beauty & Wellness' },
  { name: 'Perfume Boutique and More', logo: logo('perfume-boutique'), sector: 'Retail & Lifestyle' },
  { name: 'Abayat', logo: logo('abayat'), sector: 'Retail & Lifestyle' },
  { name: 'Sanatna', logo: logo('sanatna'), sector: 'Retail & Lifestyle' },
  { name: 'Matjaroka', logo: logo('matjaroka'), sector: 'Retail & Lifestyle' },
  { name: 'AstroTumi', logo: logo('astrotumi'), sector: 'Retail & Lifestyle' },
  { name: 'Go Camp', logo: logo('go-camp'), sector: 'Retail & Lifestyle' },
  { name: 'Hi Speed Delivery', logo: logo('hi-speed-delivery'), sector: 'Retail & Lifestyle' },
];
