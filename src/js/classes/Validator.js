export class Validator {
    validatePhones(str) {
      const chinaPhones = /\+(?=86)/.test(str)
      const russianPhones = /^(8|\+7)/.test(str)
      if (chinaPhones) {
        return str.replace(/[^+0-9]/g,'');
      }
      if (russianPhones) {
        return str.replace(/^8/,'+7').replace(/[^+0-9]/g,'')
      }
      return str.replace(/[^+0-9]/g, '');
    }
}