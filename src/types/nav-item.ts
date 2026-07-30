export interface NavOption {
  id: string;
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  iconName: string;
  badge?: string;
  options?: NavOption[];
}
