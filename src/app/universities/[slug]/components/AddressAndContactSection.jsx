import { Building2, Globe2, Mail, MapPin, Phone, Printer } from 'lucide-react'

const AddressContactCard = ({ university }) => {
  const hasAddress = !!(
    university?.country ||
    university?.state ||
    university?.city ||
    university?.street ||
    university?.postal_code
  )

  const hasContact = !!(
    university?.contact?.phone_number ||
    university?.contact?.email ||
    university?.contact?.faxes ||
    university?.contact?.poboxes ||
    university?.contact?.website_url
  )

  if (!hasAddress && !hasContact) return null

  return (
    <section className='border border-line bg-card p-5 sm:p-7'>
      <p className='eyebrow'>Get in touch</p>
      <h2 className='mt-2 font-display text-xl font-semibold tracking-[-0.025em] text-ink sm:text-2xl'>
        Address &amp; contact
      </h2>

      <div className='mt-5 grid gap-4 lg:grid-cols-2'>
        {hasAddress && (
          <div className='border border-line bg-paper p-4 sm:p-5'>
            <h3 className='flex items-center gap-2 text-sm font-semibold text-ink'>
              <MapPin className='h-4 w-4 text-brand' aria-hidden />
              Address
            </h3>
            <div className='mt-4 space-y-3 text-sm leading-6 text-muted-foreground'>
              {university?.street && (
                <p className='flex items-start gap-2'>
                  <Building2
                    className='mt-1 h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span>{university.street}</span>
                </p>
              )}
              {(university?.city || university?.state) && (
                <p className='flex items-start gap-2'>
                  <MapPin
                    className='mt-1 h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span>
                    {[university.city, university.state]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                </p>
              )}
              {(university?.country || university?.postal_code) && (
                <p className='flex items-start gap-2'>
                  <Globe2
                    className='mt-1 h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span>
                    {[university.country, university.postal_code]
                      .filter(Boolean)
                      .join(' - ')}
                  </span>
                </p>
              )}
            </div>
          </div>
        )}

        {hasContact && (
          <div className='border border-line bg-paper p-4 sm:p-5'>
            <h3 className='flex items-center gap-2 text-sm font-semibold text-ink'>
              <Phone className='h-4 w-4 text-brand' aria-hidden />
              Contact
            </h3>
            <div className='mt-4 space-y-3 text-sm leading-6 text-muted-foreground'>
              {university?.contact?.phone_number && (
                <a
                  href={`tel:${university.contact.phone_number}`}
                  className='flex items-center gap-2 transition-colors hover:text-brand'
                >
                  <Phone className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span>{university.contact.phone_number}</span>
                </a>
              )}
              {university?.contact?.email && (
                <a
                  href={`mailto:${university.contact.email}`}
                  className='flex items-center gap-2 transition-colors hover:text-brand'
                >
                  <Mail className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span className='break-all'>{university.contact.email}</span>
                </a>
              )}
              {university?.contact?.faxes && (
                <p className='flex items-center gap-2'>
                  <Printer
                    className='h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span>Fax: {university.contact.faxes}</span>
                </p>
              )}
              {university?.contact?.poboxes && (
                <p className='flex items-center gap-2'>
                  <Printer
                    className='h-4 w-4 shrink-0 text-brand'
                    aria-hidden
                  />
                  <span>P.O. Box: {university.contact.poboxes}</span>
                </p>
              )}
              {university?.contact?.website_url && (
                <a
                  href={
                    /^https?:\/\//i.test(university.contact.website_url)
                      ? university.contact.website_url
                      : `https://${university.contact.website_url}`
                  }
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 transition-colors hover:text-brand'
                >
                  <Globe2 className='h-4 w-4 shrink-0 text-brand' aria-hidden />
                  <span className='break-all'>
                    {university.contact.website_url.replace(
                      /^https?:\/\/(www\.)?/i,
                      ''
                    )}
                  </span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default AddressContactCard
