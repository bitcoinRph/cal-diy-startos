import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '6.2.0:16',
  releaseNotes: {
    en_US:
      "Adds the Set Booking Page Terms action: name your business and link your own terms and privacy policy on the booking page, in place of Cal.com's.",
    es_ES:
      'Añade la acción para configurar los términos de la página de reservas: indique su empresa y enlace a sus propios términos y política de privacidad en lugar de los de Cal.com.',
    de_DE:
      'Neue Aktion für die Bedingungen der Buchungsseite: Nennen Sie Ihre Firma und verlinken Sie Ihre eigenen Nutzungsbedingungen und Datenschutzerklärung anstelle derer von Cal.com.',
    pl_PL:
      'Dodaje akcję ustawiania warunków strony rezerwacji: podaj nazwę swojej firmy i linki do własnego regulaminu i polityki prywatności zamiast tych z Cal.com.',
    fr_FR:
      'Ajoute l’action de réglage des conditions de la page de réservation : indiquez votre entreprise et vos propres conditions et politique de confidentialité à la place de celles de Cal.com.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
