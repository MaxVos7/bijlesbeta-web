/** Made-up people. `example.test` can't exist, and 0600000000 is nobody's. */

export const signup = {
  lessonKind: 'weekly',
  weeklyHours: 'standard',
  availability: 'dinsdagavond',
  location: 'at_home',
  schoolYear: '4',
  level: '3',
  subjects: ['Wiskunde B', 'Natuurkunde'],
  studentFirstName: 'Testleerling',
  studentPhone: '06 00 00 00 00',
  contactMethod: 'Bellen',
  contactFirstName: 'Testouder',
  contactLastName: 'Voorbeeld',
  email: 'ouder@example.test',
  postalCode: '9712 VL',
  houseNumber: '1',
  street: 'Teststraat',
  city: 'Groningen',
  heardAbout: 'Google',
  consent: true,
  website: '',
}

export const contact = {
  name: 'Testouder Voorbeeld',
  email: 'ouder@example.test',
  phone: '',
  subject: 'Algemene vraag',
  message: 'Dit is een testbericht uit de formuliertests.',
  website: '',
}

export const lead = {
  name: 'Testouder',
  phone: '06-00000000',
  email: 'ouder@example.test',
  page: '/tarieven/',
  website: '',
}

export const application = {
  firstName: 'Teststudent',
  lastName: 'Voorbeeld',
  phone: '0600000000',
  email: 'student@example.test',
  study: 'Technische wiskunde',
  motivation: 'Ik leg graag dingen uit, en dit is een test.',
  postalCode: '9712VL',
  houseNumber: '1',
  heardFrom: 'Google',
  privacy: 'true',
  subjects: 'Wiskunde B/D',
}

export const cv = {
  name: 'cv-teststudent.pdf',
  mimeType: 'application/pdf',
  buffer: Buffer.from('%PDF-1.4\n% a CV that only exists in the tests\n'),
}
