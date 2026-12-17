import { ServiceDetailData } from '../types';
import { NEW_LOVE_MARRIAGE_SERVICES } from './servicesNewLoveMarriage';
import { NEW_CAREER_BUSINESS_SERVICES } from './servicesNewCareerBusiness';
import { NEW_NUMEROLOGY_VASTU_OTHER_SERVICES } from './servicesNewNumerologyVastuOther';

export const EXPANDED_SERVICE_DETAILS: ServiceDetailData[] = [
  ...NEW_LOVE_MARRIAGE_SERVICES,
  ...NEW_CAREER_BUSINESS_SERVICES,
  ...NEW_NUMEROLOGY_VASTU_OTHER_SERVICES,
];
