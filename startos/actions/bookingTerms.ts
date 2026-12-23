import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

const { InputSpec, Value } = sdk

const webAddress = {
  regex: '^https?://[^\\s"\'<>\\\\]+$',
  description: 'A full web address, such as https://example.com/terms.',
}

export const inputSpec = InputSpec.of({
  name: Value.text({
    name: i18n('Business Name'),
    description: i18n('The name guests agree with.'),
    required: true,
    default: null,
    placeholder: 'Example Co.',
    maxLength: 80,
    patterns: [
      {
        regex: '^[^"\'<>{}\\\\$]+$',
        description:
          'No straight quotes, backslashes, dollar signs, or < > { }. Use ’ for an apostrophe.',
      },
    ],
  }),
  termsUrl: Value.text({
    name: i18n('Terms Link'),
    required: true,
    default: null,
    placeholder: 'https://example.com/terms',
    patterns: [webAddress],
  }),
  privacyUrl: Value.text({
    name: i18n('Privacy Policy Link'),
    required: true,
    default: null,
    placeholder: 'https://example.com/privacy',
    patterns: [webAddress],
  }),
})

export const bookingTerms = sdk.Action.withInput(
  'booking-terms',

  async ({ effects }) => ({
    name: i18n('Set Booking Page Terms'),
    description: i18n(
      "Until this is set, the booking page tells guests they agree to Cal.com's terms and privacy policy. Set it to name your business and link to your own pages instead. Saving restarts Cal.diy.",
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async ({ effects }) =>
    (await storeJson.read((s) => s.bookingTerms).once()) ?? null,

  async ({ effects, input }) =>
    storeJson.merge(effects, { bookingTerms: input }),
)
