// This script demonstrates a basic example of internationalization.
// You would typically use a library like i18next.

const messages = {
  en: {
    hello: "Hello, World!"
  },
  es: {
    hello: "¡Hola, Mundo!"
  }
};

function translate(key, lang) {
  return messages[lang][key];
}

console.log(translate("hello", "en"));
console.log(translate("hello", "es"));