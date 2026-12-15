export type PageType = 'home' | 'about' | 'services' | 'projects' | 'contact';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Storage Tanks' | 'Fuel Tankers' | 'Steel Fabrication' | 'Industrial Structures' | 'Vehicle Bodies' | 'Petroleum Infrastructure';
  image: string;
  description: string;
  client?: string;
  completionDate?: string;
  specs?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  features: string[];
  category: string;
}

export interface InquiryFormState {
  fullName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  projectDescription: string;
}
