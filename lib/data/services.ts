import { ROUTES } from '@/lib/routes';

export interface Service {
  number: string;
  icon: string;
  title: string;
}

/** The six services shown in the grid on the home, about and services pages. */
export const SERVICES: Service[] = [
  { number: '01', icon: '/images/icons/service-icon-1-1.png', title: 'UI/UX Design' },
  { number: '02', icon: '/images/icons/service-icon-1-2.png', title: 'Brand Strategy' },
  { number: '03', icon: '/images/icons/service-icon-1-3.png', title: 'Web Development' },
  { number: '04', icon: '/images/icons/service-icon-1-4.png', title: 'App Development' },
  { number: '05', icon: '/images/icons/service-icon-1-5.png', title: 'Search Optimization' },
  { number: '06', icon: '/images/icons/service-icon-1-6.png', title: 'Digital Marketing' },
];

/** Placeholder copy shared by every service card in the original markup. */
export const SERVICE_TEXT =
  'It is a long established fact that a reader will be distracted by the readable ';

export const SERVICE_DETAILS_HREF = ROUTES.serviceDetails;
