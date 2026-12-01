import type {
  GroupField,
  ImageField,
  KeyTextField,
  LinkField,
  LinkToMediaField,
  PrismicDocumentWithoutUID,
  PrismicDocumentWithUID,
  RichTextField,
  SelectField,
} from "@prismicio/client";

export type PortfolioCategory =
  | "Branding e Identidad"
  | "Digital y UX/UI"
  | "Packaging y Retail";

export type HomeDocumentData = {
  heading_before: KeyTextField;
  heading_highlight: KeyTextField;
  heading_after: KeyTextField;
  subheading: RichTextField;

  about_eyebrow: KeyTextField;
  photo: ImageField;
  heading: RichTextField;
  paragraph_1: RichTextField;
  paragraph_2: RichTextField;
  paragraph_3: RichTextField;
  facts: GroupField<{ value: KeyTextField; label: KeyTextField }>;

  services_eyebrow: KeyTextField;
  services_heading_before: KeyTextField;
  services_heading_highlight: KeyTextField;
  services: GroupField<{
    number: KeyTextField;
    title: KeyTextField;
    description: RichTextField;
  }>;
  sector_experience: KeyTextField;

  work_eyebrow: KeyTextField;
  work_heading: KeyTextField;
  link_label: KeyTextField;
  featured_projects: GroupField<{ project: LinkField<"portfolio"> }>;

  clients_eyebrow: KeyTextField;
  clients: GroupField<{ name: KeyTextField }>;

  heading_main: KeyTextField;
  heading_secondary: KeyTextField;
  email: KeyTextField;
  phone: KeyTextField;
  linkedin_label: KeyTextField;
  linkedin_url: LinkField;
  location: KeyTextField;

  meta_title: KeyTextField;
  meta_description: KeyTextField;
  meta_image: ImageField;
};

export type PortfolioDocumentData = {
  title: KeyTextField;
  client: KeyTextField;
  category: SelectField<PortfolioCategory>;
  year: KeyTextField;
  discipline: KeyTextField;
  /** Miniatura de la grilla de portfolio: imagen, GIF o video. */
  thumbnail: LinkToMediaField;
  /** Imagen destacada mostrada dentro del post. */
  cover: ImageField;

  summary: RichTextField;
  challenge: RichTextField;
  role: RichTextField;
  process: GroupField<{ step: KeyTextField }>;
  outcome: RichTextField;

  stats: GroupField<{ value: KeyTextField; label: KeyTextField }>;
  gallery: GroupField<{ image: ImageField; caption: KeyTextField }>;

  meta_title: KeyTextField;
  meta_description: KeyTextField;
  meta_image: ImageField;
};

export type NavegacionDocumentData = {
  brand_name: KeyTextField;
  brand_tagline: KeyTextField;
  nav_links: GroupField<{ label: KeyTextField; path: KeyTextField }>;
};

export type PortfolioPageDocumentData = {
  eyebrow: KeyTextField;
  heading: KeyTextField;
  filter_all_label: KeyTextField;

  back_to_all_label: KeyTextField;
  challenge_label: KeyTextField;
  role_label: KeyTextField;
  process_label: KeyTextField;
  result_label: KeyTextField;
  gallery_label: KeyTextField;
  close_label: KeyTextField;
  previous_label: KeyTextField;
  next_label: KeyTextField;
};

export type ContactPageDocumentData = {
  eyebrow: KeyTextField;
  heading: KeyTextField;
  availability: KeyTextField;

  phone_label: KeyTextField;
  based_in_label: KeyTextField;
  response_time_label: KeyTextField;
  response_time_value: KeyTextField;

  form_full_name_label: KeyTextField;
  form_name_placeholder: KeyTextField;
  form_email_label: KeyTextField;
  form_email_placeholder: KeyTextField;
  form_organisation_label: KeyTextField;
  form_organisation_placeholder: KeyTextField;
  form_area_of_interest_label: KeyTextField;
  form_select_service_placeholder: KeyTextField;
  form_general_inquiry_label: KeyTextField;
  form_message_label: KeyTextField;
  form_message_placeholder: KeyTextField;
  form_send_label: KeyTextField;
  form_sending_label: KeyTextField;
  form_success_title: KeyTextField;
  form_success_body: KeyTextField;
  form_error_alert: KeyTextField;
};

export type HomeDocument = PrismicDocumentWithoutUID<HomeDocumentData, "home">;
export type PortfolioDocument = PrismicDocumentWithUID<
  PortfolioDocumentData,
  "portfolio"
>;
export type NavegacionDocument = PrismicDocumentWithoutUID<
  NavegacionDocumentData,
  "navegacion"
>;
export type PortfolioPageDocument = PrismicDocumentWithoutUID<
  PortfolioPageDocumentData,
  "portfolio_page"
>;
export type ContactPageDocument = PrismicDocumentWithoutUID<
  ContactPageDocumentData,
  "contact_page"
>;
