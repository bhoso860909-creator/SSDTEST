/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface BreadItem {
  id: string;
  name: string;
  englishName: string;
  price: number;
  badge?: string;
  isBest?: boolean;
  description: string;
  image: string;
  tags: string[];
  history: string;
  pairing: string; // recommended pairing, eg: 우유, 아메리카노
  ingredients: string[];
  launchYear: number;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface HistoryCard {
  id: string;
  title: string;
  subtitle?: string;
  quote?: string;
  description: string;
  iconType: "history" | "quote" | "pride" | "sharing" | "photo";
  image?: string;
}
