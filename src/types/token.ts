import currencyData from "../data/currencies.ts";

export type Token = (typeof currencyData)[number]["currency"];
