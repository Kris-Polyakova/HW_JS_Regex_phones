import { Validator } from "../classes/Validator";


test.each([
    ['8 (927) 000-00-00', '+79270000000'],
    ['+86 000 000 0000', '+860000000000'],
    ['+7 960 000 00 00', '+79600000000'],
    ['+56 (960) 000 00 00', '+569600000000'],
])((
  'сhecking validatePhones, no valid values'),(phone, validPhone) => {
    const validator = new Validator()
    expect(validator.validatePhones(phone)).toBe(validPhone);
  });