// src/app/shared/types/navigation.types.ts
export interface NavItem {
  title: string;
  href?: string;
  icon?: string; // sélecteur d'icône Lucide ou SVG inline (on utilisera un template)
  content?: any; // pour les méga-menus (on passera un TemplateRef)
}
