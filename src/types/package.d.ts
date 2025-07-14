interface Package {
  title: string;
  description: string;
  mdReason: string;
  payType: string;
  coupon?: string;
  appeal?: string;
  schedule: {
    id: number;
    name: string;
    day: number;
    start: number;
    end: number;
    type: string;
  }[];
  days: {
    day: number;
    label: string;
  }[];
}
