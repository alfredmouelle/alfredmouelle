export type Service = {
  title: string;
  description: string;
  format: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  context: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

/** A string is a paragraph, a string array is a bulleted list. */
export type PolicySection = {
  title: string;
  content: (string | string[])[];
};
