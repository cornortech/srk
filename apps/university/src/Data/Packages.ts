// interface PackageFeature {
//   name: string;
//   included: boolean;
// }

export interface PackageFeature {
  name: string;
  included: boolean;
  strikethrough?: boolean;
}

export interface IPackage {
  id: string;
  name: string;
  price: number | string;
  buttonText: string;
  features: PackageFeature[];
}
