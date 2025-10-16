export interface rawData {
  results: UserProfile[];
}

export interface UserProfile {
  name: Name;
  picture: Picture;
  email: string;
  phone: string;
  cell: string;
  gender: string;
  dob: Dob;
  location: Location;
}

interface Name {
  title: string;
  first: string;
  last: string;
}

interface Picture {
  large: string;
}

interface Dob {
  date: string;
  age: number;
}

interface Location {
  city: string;
  state: string;
}
