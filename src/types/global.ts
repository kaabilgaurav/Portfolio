export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export type OptionalValue<T> = T | null | undefined;
