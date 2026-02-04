export interface Branch {
  id: string;
  name: string;
  county: string;
  lat: number;
  lng: number;
}

export interface County {
  name: string;
  branches: Branch[];
}
