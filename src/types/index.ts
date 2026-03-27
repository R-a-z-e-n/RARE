export interface UploadedFile {
  file: File;
  url: string;
}

export interface FormData {
  destType: string;
  destName: string;
  description: string;
  priceFrom: string;
  priceTo: string;
  yearEst: string;
  capacity: string;
  ownerName: string;
  designation: string;
  phone: string;
  altPhone: string;
  email: string;
  website: string;
  addressLines: string[];
  townCity: string;
  pincode: string;
  state: string;
  locationUrl: string;
  services: string[];
  amenities: string[];
  idDoc: UploadedFile | null;
  photos: UploadedFile[];
  videos: UploadedFile[];
  instaUrl: string;
  youtubeUrl: string;
}

export const initialFormData: FormData = {
  destType: '',
  destName: '',
  description: '',
  priceFrom: '',
  priceTo: '',
  yearEst: '',
  capacity: '',
  ownerName: '',
  designation: '',
  phone: '',
  altPhone: '',
  email: '',
  website: '',
  addressLines: ['', '', ''],
  townCity: '',
  pincode: '',
  state: '',
  locationUrl: '',
  services: [],
  amenities: [],
  idDoc: null,
  photos: [],
  videos: [],
  instaUrl: '',
  youtubeUrl: '',
};
