import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({
  locales: ["pt", "es", "en", "qu"],
  defaultLocale: "es",
  localePrefix: "always",

  // pathnames: {
  //   '/': '/',

  //   '/livros': {
  //     pt: '/livros',
  //     es: '/libros',
  //     en: '/books',
  //     qu: '/libros'
  //   },

  //   '/livros/[slug]': {
  //     pt: '/livros/[slug]',
  //     es: '/libros/[slug]',
  //     en: '/books/[slug]',
  //     qu: '/libros/[slug]'
  //   },

  //   '/palestras': {
  //     pt: '/palestras',
  //     es: '/conferencias',
  //     en: '/talks',
  //     qu: '/rimanakuy'
  //   },

  //   '/palestras/[slug]': {
  //     pt: '/palestras/[slug]',
  //     es: '/conferencias/[slug]',
  //     en: '/talks/[slug]',
  //     qu: '/rimanakuy/[slug]'
  //   }
  // }
});
